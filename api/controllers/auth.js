import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import prisma from '../services/prisma.js'
import { signAccessToken, signRefreshToken } from '../utils/token.js'

export const login = async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await prisma.user.findUnique({ where: { email } })
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' })
    }

    // Must set password first
    if (user.mustSetPassword) {
      return res.json({
        mustSetPassword: true,
        userId: user.id
      })
    }

    // ✅ Await is required!
    const valid = await bcrypt.compare(password, user.password)
    if (!valid) {
      return res.status(401).json({ message: 'Invalid credentials' })
    }

    const accessToken = signAccessToken(user)
    const refreshToken = signRefreshToken(user)

    res
      .cookie('refreshToken', refreshToken, {
        httpOnly: true,
        sameSite: 'strict',
        secure: process.env.NODE_ENV === 'production'
      })
      .json({
        accessToken,
        user: {
          id: user.id,
          role: user.role
        }
      })

  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Login failed' })
  }
}

export const setPassword = async (req, res) => {
  try {
    const { userId, password } = req.body

    if (!password || password.length < 6) {
      return res.status(400).json({ message: 'Password too short' })
    }

    const user = await prisma.user.findUnique({ where: { id: userId } })
    if (!user || !user.mustSetPassword) {
      return res.status(400).json({ message: 'Invalid password setup request' })
    }

    const hashed = await bcrypt.hash(password, 10)

    await prisma.user.update({
      where: { id: userId },
      data: {
        password: hashed,
        mustSetPassword: false
      }
    })

    res.json({ message: 'Password set successfully' })
  } catch {
    res.status(500).json({ message: 'Password setup failed' })
  }
}

export const refreshToken = async (req, res) => {
  const token = req.cookies?.refreshToken
  if (!token) {
    return res.status(401).json({ message: 'No refresh token' })
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET)

    const user = await prisma.user.findUnique({
      where: { id: decoded.id }
    })
    if (!user) {
      return res.status(401).json({ message: 'User not found' })
    }

    const newAccessToken = signAccessToken(user)
    res.json({ accessToken: newAccessToken })

  } catch {
    return res.status(401).json({ message: 'Invalid refresh token' })
  }
}

export const me = (req, res) => {
  res.json(req.user)
}


