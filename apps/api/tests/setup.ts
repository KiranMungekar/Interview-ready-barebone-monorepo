import dotenv from "dotenv";
import path from "node:path";
import { execSync } from "node:child_process";

dotenv.config({ path: path.resolve(__dirname, "../../../.env") });

if (process.env.DATABASE_URL_TEST) {
  process.env.DATABASE_URL = process.env.DATABASE_URL_TEST;
}

execSync("npx prisma db push --skip-generate", {
  cwd: path.resolve(__dirname, ".."),
  stdio: "ignore",
  env: process.env,
});
