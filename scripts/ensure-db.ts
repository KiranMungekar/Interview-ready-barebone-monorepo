import "dotenv/config";
import { Client } from "pg";

function parseDbConfig(connectionString: string) {
  const url = new URL(connectionString);
  const dbName = url.pathname.replace(/^\//, "");
  url.pathname = "/postgres";
  return { adminUrl: url.toString(), dbName };
}

async function ensureDatabase(connectionString: string | undefined, label: string) {
  if (!connectionString) {
    console.warn(`[db:init] Skipping ${label}: connection string not set.`);
    return;
  }

  const { adminUrl, dbName } = parseDbConfig(connectionString);
  const client = new Client({ connectionString: adminUrl });

  try {
    await client.connect();
    const res = await client.query("SELECT 1 FROM pg_database WHERE datname = $1", [dbName]);
    if (res.rowCount === 0) {
      await client.query(`CREATE DATABASE "${dbName}"`);
      console.log(`[db:init] Created database "${dbName}" (${label}).`);
    } else {
      console.log(`[db:init] Database "${dbName}" (${label}) already exists.`);
    }
  } finally {
    await client.end();
  }
}

async function main() {
  const devUrl =
    process.env.DATABASE_URL ??
    "postgresql://postgres:postgres@localhost:5432/interview_starter?schema=public";
  const testUrl =
    process.env.DATABASE_URL_TEST ??
    "postgresql://postgres:postgres@localhost:5432/interview_starter_test?schema=public";

  await ensureDatabase(devUrl, "dev");
  await ensureDatabase(testUrl, "test");
}

main().catch((err) => {
  console.error("[db:init] Failed to ensure local PostgreSQL databases:", err.message);
  process.exit(1);
});
