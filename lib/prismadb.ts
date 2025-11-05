// import { PrismaClient } from "@prisma/client";

// const client = global.prisma || new PrismaClient();
// if (process.env.NODE_ENV === "production") global.prisma = client;

// export default client;

import { PrismaClient } from "@prisma/client";

declare global {
  var prisma: PrismaClient | undefined;
}

export const prisma = globalThis.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") globalThis.prisma = prisma;

export default prisma;
