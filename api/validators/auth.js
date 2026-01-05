import { z } from 'zod'

export const loginSchema = {
  body: z.object({
    email: z.string().email(),
    password: z.string().min(6)
  })
}

export const setPasswordSchema = {
  body: z.object({
    userId: z.string().uuid(),
    password: z.string().min(6)
  })
}
