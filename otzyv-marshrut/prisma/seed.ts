import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const existing = await prisma.note.findFirst();
  if (existing) {
    return;
  }

  await prisma.note.create({
    data: {
      title: "Первая заметка",
    },
  });
}

main()
  .catch((error) => {
    console.error("Seed error:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
