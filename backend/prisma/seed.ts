import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { getPrismaClientOptions } from '../src/prisma/prisma-client-options';

const prisma = new PrismaClient(getPrismaClientOptions());

async function main() {
  const userPassword = await bcrypt.hash('user123', 10);
  const adminPassword = await bcrypt.hash('admin123', 10);

  await prisma.$executeRaw`
    INSERT INTO "User" (username, password, role)
    VALUES ('user', ${userPassword}, 'user')
    ON CONFLICT (username) DO NOTHING
  `;

  await prisma.$executeRaw`
    INSERT INTO "User" (username, password, role)
    VALUES ('admin', ${adminPassword}, 'admin')
    ON CONFLICT (username) DO NOTHING
  `;

  console.log('Seed completed!');
  console.log('Users created:');
  console.log('  - user / user123 (role: user)');
  console.log('  - admin / admin123 (role: admin)');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
