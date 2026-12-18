import { connection } from "next/server";
import database from "../../../../infra/database";

export async function GET() {
  // Status must be read on every request, never prerendered at build time.
  await connection();

  const updatedAt = new Date().toISOString();

  const versionResult = await database.query<{ server_version: string }>(
    "SHOW server_version;",
  );
  const maxConnectionsResult = await database.query<{
    max_connections: string;
  }>("SHOW max_connections;");
  const openedConnectionsResult = await database.query<{ count: number }>({
    text: "SELECT count(*)::int AS count FROM pg_stat_activity WHERE datname = $1;",
    values: [process.env.POSTGRES_DB],
  });

  return Response.json({
    updated_at: updatedAt,
    dependencies: {
      database: {
        version: versionResult.rows[0].server_version,
        max_connections: Number(maxConnectionsResult.rows[0].max_connections),
        opened_connections: openedConnectionsResult.rows[0].count,
      },
    },
  });
}
