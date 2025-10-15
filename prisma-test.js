import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const now = await prisma.$queryRaw`SELECT NOW()`
  console.log('Database connected ✅:', now)
}

main()
  .catch((e) => {
    console.error('❌ Database connection failed:', e)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
