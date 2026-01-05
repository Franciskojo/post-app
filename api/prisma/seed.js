import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const adminEmail = 'admin@example.com'

  const exists = await prisma.user.findUnique({
    where: { email: adminEmail }
  })

  if (!exists) {
    await prisma.user.create({
      data: {
        email: adminEmail,
        role: 'ADMIN',
        mustSetPassword: true
      }
    })
    console.log('✅ Admin user created')
  } else {
    console.log('ℹ️ Admin already exists')
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
