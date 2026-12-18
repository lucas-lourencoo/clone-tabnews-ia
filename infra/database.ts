import {
  Client,
  type ClientConfig,
  type QueryConfig,
  type QueryResultRow,
} from "pg";

// A DATABASE_URL (set on Vercel, pointing to Neon) takes precedence over the
// separate POSTGRES_* variables used by the local database. Remote connections
// always use SSL with certificate verification; an sslmode in the URL, if
// present, is applied by pg on top of this.
function getClientConfig(): ClientConfig {
  if (process.env.DATABASE_URL) {
    return {
      connectionString: process.env.DATABASE_URL,
      ssl: true,
    };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  };
}

// Opens one connection per query and closes it right after, so no idle
// connection is left behind between requests.
async function query<Row extends QueryResultRow>(
  queryConfig: string | QueryConfig,
) {
  const client = new Client(getClientConfig());

  await client.connect();
  try {
    return await client.query<Row>(queryConfig);
  } finally {
    await client.end();
  }
}

const database = { query };

export default database;
