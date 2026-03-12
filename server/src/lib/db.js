import { PrismaClient } from "@prisma/client";
const globalPrismaClient = global
const prisma = new PrismaClient();

if(process.env.NODE_ENV!=='production') globalPrismaClient.prisma = prisma;

export default prisma;