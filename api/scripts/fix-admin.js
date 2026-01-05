import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  await prisma.user.update({
    where: { email: 'admin@example.com' },
    data: {
      mustSetPassword: true,
      password: null
    }
  })

  console.log('✅ Admin reset to password setup state')
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
