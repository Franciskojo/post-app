import prisma from '../services/prisma.js'

export const createPost = async (req, res) => {
  const { title, content } = req.body

  if (!title || !content) {
    return res.status(400).json({ message: 'Title and content required' })
  }

  const post = await prisma.post.create({
    data: {
      title,
      content,
      authorId: req.user.id
    }
  })

  res.status(201).json(post)
}

export const getMyPosts = async (req, res) => {
  const page = parseInt(req.query.page) || 1
  const limit = parseInt(req.query.limit) || 10
  const status = req.query.status

  const where = {
    authorId: req.user.id,
    ...(status && { status })
  }

  const [posts, total] = await Promise.all([
    prisma.post.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: 'desc' }
    }),
    prisma.post.count({ where })
  ])

  res.json({
    data: posts,
    meta: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    }
  })
}