import { PrismaClient } from "../generated/prisma/client";

const prisma = new PrismaClient({
  log: process.env.NODE_ENV === "dev" ? ["query", "error", "warn"] : ["error"],
});

const connectDB = async () => {
  try {
    await prisma.$connect();
    console.log("DB connected via prisma");
  } catch (error) {
    console.log("Database connect error", error?.message);
    process.exit(1);
  }
};

const disconnectDB = async () => {
  try {
    await prisma.$disconnect();
    console.log("DB disconnected via prisma");
  } catch (error) {
    console.log("Database disconnect error", error?.message);
    process.exit(1);
  }
};

export { prisma, connectDB, disconnectDB };
