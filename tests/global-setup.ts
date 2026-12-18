import { spawn, type ChildProcess } from "node:child_process";
import { createServer } from "node:net";
import type { TestProject } from "vitest/node";

const READY_TIMEOUT_MS = 30_000;

declare module "vitest" {
  export interface ProvidedContext {
    baseUrl: string;
  }
}

// Asks the OS for a free port so the tests never collide with a dev server.
function findFreePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.unref();
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      server.close(() => {
        if (address && typeof address === "object") resolve(address.port);
        else reject(new Error("Could not find a free port"));
      });
    });
  });
}

async function waitUntilReady(url: string, server: ChildProcess) {
  const deadline = Date.now() + READY_TIMEOUT_MS;
  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(`next start exited with code ${server.exitCode}`);
    }
    try {
      await fetch(url, { signal: AbortSignal.timeout(2000) });
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }
  throw new Error(`Server at ${url} not ready after ${READY_TIMEOUT_MS} ms`);
}

function stopServer(server: ChildProcess): Promise<void> {
  if (server.exitCode !== null || server.signalCode !== null) {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    const forceKill = setTimeout(() => killGroup(server, "SIGKILL"), 5000);
    server.once("exit", () => {
      clearTimeout(forceKill);
      resolve();
    });
    killGroup(server, "SIGTERM");
  });
}

// The server runs in its own process group, so killing the group also stops
// any worker process next start may have spawned.
function killGroup(server: ChildProcess, signal: NodeJS.Signals) {
  try {
    process.kill(-server.pid!, signal);
  } catch {
    server.kill(signal);
  }
}

export default async function setup(project: TestProject) {
  const port = await findFreePort();
  const baseUrl = `http://127.0.0.1:${port}`;

  // `next start` only reads .env.production, but the tests run against the
  // local database configured for development.
  process.loadEnvFile(".env.development");

  // Requires a production build in .next; `npm test` runs `next build` first.
  const server = spawn(
    "node_modules/.bin/next",
    ["start", "--port", String(port), "--hostname", "127.0.0.1"],
    { detached: true, stdio: ["ignore", "ignore", "inherit"] },
  );

  try {
    await waitUntilReady(baseUrl, server);
  } catch (error) {
    await stopServer(server);
    throw error;
  }

  project.provide("baseUrl", baseUrl);

  return () => stopServer(server);
}
