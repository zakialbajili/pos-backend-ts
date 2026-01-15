import "dotenv/config";
// import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '@prisma/client';
// import { PrismaClient } from '../../prisma/generated/prisma/client';

// function getEnv(name: string): string {
//   const value = process.env[name];
//   if (!value) {
//     throw new Error(`Missing environment variable: ${name}`);
//   }
//   return value;
// }

// const adapter = new PrismaMariaDb({
//   host: getEnv("DATABASE_HOST"),
//   user: getEnv("DATABASE_USER"),
//   password: getEnv("DATABASE_PASSWORD"),
//   database: getEnv("DATABASE_NAME"),
//   connectionLimit: 5,
// });

// const prisma = new PrismaClient({ adapter });
export const prisma = new PrismaClient();

// export { prisma }