import "dotenv/config";
import net from "node:net";
import { Client } from "pg";

function checkPortFree(port: number): Promise<boolean> {
  return new Promise((resolve) => {
    const server = net.createServer();
    server.once("error", () => resolve(false));
    server.once("listening", () => {
      server.close(() => resolve(true));
    });
    server.listen(port, "127.0.0.1");
  });
}

async function checkPostgres(connectionString: string): Promise<void> {
  const client = new Client({ connectionString, connectionTimeoutMillis: 3000 });
  await client.connect();
  await client.query("SELECT 1");
  await client.end();
}

async function main() {
  console.log("Running pre-interview environment checks...\n");
  let ok = true;

  const dbUrl =
    process.env.DATABASE_URL ??
    "postgresql://postgres:postgres@localhost:5432/interview_starter?schema=public";

  try {
    await checkPostgres(dbUrl);
    console.log("✓ Local PostgreSQL reachable and accepting queries");
  } catch (err) {
    ok = false;
    console.error("✗ Local PostgreSQL check failed:", (err as Error).message);
  }

  for (const [name, port] of [
    ["API", Number(process.env.PORT ?? 4000)],
    ["Web", 5173],
  ] as const) {
    const free = await checkPortFree(port);
    if (free) {
      console.log(`✓ Port ${port} (${name}) is free`);
    } else {
      ok = false;
      console.error(`✗ Port ${port} (${name}) is currently in use`);
    }
  }

  console.log("");
  if (!ok) {
    console.error("Preflight check failed. Resolve the items above before starting.");
    process.exit(1);
  }
  console.log("All systems ready for interview.");
}

main();
