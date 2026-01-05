import request from 'supertest'
import app from '../app.js'
import prisma from '../services/prisma.js'
import jwt from 'jsonwebtoken'

describe('Posts', () => {
  let token
  let userId

  beforeAll(async () => {
    const user = await prisma.user.create({
      data: {
        email: 'user@test.com',
        password: 'hashed',
        mustSetPassword: false
      }
    })

    userId = user.id
    token = jwt.sign(
      { id: userId, role: 'USER' },
      process.env.JWT_SECRET
    )
  })

  afterAll(async () => {
    await prisma.post.deleteMany()
    await prisma.user.deleteMany()
    await prisma.$disconnect()
  })

  it('creates post', async () => {
    const res = await request(app)
      .post('/api/posts')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Test',
        content: 'This is test content'
      })

    expect(res.status).toBe(201)
    expect(res.body.title).toBe('Test')
  })
})
