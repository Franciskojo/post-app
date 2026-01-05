import jwt from 'jsonwebtoken'
import prisma from '../services/prisma.js'
import { signAccessToken } from '../utils/token.js'

export default async function auth(req, res, next) {
  const header = req.headers.authorization
  if (!header?.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized' })
  }

  const token = header.split(' ')[1]

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    const user = await prisma.user.findUnique({
      where: { id: decoded.id }
    })
    if (!user) {
      return res.status(401).json({ message: 'User not found' })
    }

    req.user = user

    // SLIDING EXPIRATION: issue new token on every request
    const newAccessToken = signAccessToken(user)
    res.setHeader('x-access-token', newAccessToken)

    next()
  } catch {
    return res.status(401).json({ message: 'Invalid token' })
  }
}

