import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.ts"],
    globalSetup: ["./tests/global-setup.ts"],
    testTimeout: 15_000,
    // Fails any test that finishes without running an assertion.
    expect: { requireAssertions: true },
  },
});
