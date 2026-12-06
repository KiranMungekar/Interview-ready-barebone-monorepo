import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.item.deleteMany();

  await prisma.item.createMany({
    data: [
      {
        title: "Design REST API endpoints",
        description: "Define CRUD contract and status transitions",
        status: "DONE",
      },
      {
        title: "Implement pagination and filtering",
        description: "Support query params for status and search keyword",
        status: "IN_PROGRESS",
      },
      {
        title: "Write integration tests",
        description: "Verify happy paths and validation edge cases",
        status: "OPEN",
      },
    ],
  });

  console.log("[seed] Seeded 3 starter items.");
}

main()
  .catch((e) => {
    console.error("[seed] Error:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
