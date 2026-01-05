import request from 'supertest'
import app from '../app.js'
import prisma from '../services/prisma.js'
import bcrypt from 'bcrypt'

describe('Auth', () => {
  beforeAll(async () => {
    await prisma.user.create({
      data: {
        email: 'test@test.com',
        password: await bcrypt.hash('password123', 10),
        mustSetPassword: false
      }
    })
  })

  afterAll(async () => {
    await prisma.user.deleteMany()
    await prisma.$disconnect()
  })

  it('logs in user and returns access token', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'test@test.com',
        password: 'password123'
      })

    expect(res.status).toBe(200)
    expect(res.body.accessToken).toBeDefined()
  })
})
