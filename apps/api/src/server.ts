import { createApp } from "./app.js";
import { env } from "./config/env.js";
import { prisma } from "./config/prisma.js";

async function bootstrap() {
  try {
    await prisma.$queryRaw`SELECT 1`;
  } catch (err) {
    console.error(
      "[startup] Cannot connect to local PostgreSQL. Ensure Postgres service is running and run `pnpm db:init`.",
    );
    console.error(err);
    process.exit(1);
  }

  const app = createApp();
  const server = app.listen(env.PORT, () => {
    console.log(`[api] Listening on http://localhost:${env.PORT}`);
  });

  const shutdown = async () => {
    server.close();
    await prisma.$disconnect();
    process.exit(0);
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

bootstrap();
