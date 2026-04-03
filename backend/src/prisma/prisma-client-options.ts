import type { Prisma } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

export function getPrismaClientOptions(): Prisma.PrismaClientOptions {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error('DATABASE_URL must be set');
  }
  return { adapter: new PrismaPg(url) };
}
