import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/index.js";

const connectionString = `${process.env.DATABASE_URL}`;

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

export const connectDB = async () => {
  try {
    await prisma.$connect();
    console.log("✅ Database connected successfully");
  } catch (error) {
    console.error("❌ Database connection failed:", error.message);
    process.exit(1);
  }
};
export const disconnectDB = async () => {
  try {
    await prisma.$disconnect();
    console.log("🛑 Database disconnected");
  } catch (error) {
    console.error("❌ Database disconnect error:", error.message);
  }
};

export { prisma };
