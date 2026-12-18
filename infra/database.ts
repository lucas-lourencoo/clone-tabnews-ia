import { Client, type QueryConfig, type QueryResultRow } from "pg";

// Opens one connection per query and closes it right after, so no idle
// connection is left behind between requests.
async function query<Row extends QueryResultRow>(
  queryConfig: string | QueryConfig,
) {
  const client = new Client({
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  });

  await client.connect();
  try {
    return await client.query<Row>(queryConfig);
  } finally {
    await client.end();
  }
}

const database = { query };

export default database;
