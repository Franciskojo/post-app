import prisma from '../services/prisma.js'

export const createUser = async (req, res) => {
  const { email, role } = req.body

  const user = await prisma.user.create({
    data: {
      email,
      role,
      password: null,
      mustSetPassword: true
    }
  })

  res.status(201).json(user)
}

export const getAdminPosts = async (req, res) => {
  const page = parseInt(req.query.page) || 1
  const limit = parseInt(req.query.limit) || 10
  const status = req.query.status // optional

  const where = {
    ...(status && { status })
  }

  const [items, total] = await Promise.all([
    prisma.post.findMany({
      where,
      include: {
        author: {
          select: { email: true }
        }
      },
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: 'desc' }
    }),
    prisma.post.count({ where })
  ])

  res.json({
    items,
    totalPages: Math.ceil(total / limit),
    page
  })
}


export const approvePost = async (req, res) => {
  const post = await prisma.post.update({
    where: { id: req.params.id },
    data: { status: 'APPROVED', reason: null }
  })
  res.json(post)
}

export const rejectPost = async (req, res) => {
  const { reason } = req.body
  if (!reason) {
    return res.status(400).json({ message: 'Rejection reason required' })
  }

  const post = await prisma.post.update({
    where: { id: req.params.id },
    data: { status: 'REJECTED', reason }
  })
  res.json(post)
}


export const getAllUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        role: true,
        mustSetPassword: true
      }
    })
    res.json(users)
  } catch (err) {
    console.error('Failed to fetch users', err)
    res.status(500).json({ message: 'Failed to fetch users' })
  }
}
