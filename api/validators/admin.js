import { z } from 'zod'

export const createUserSchema = {
  body: z.object({
    email: z.string().email(),
    role: z.enum(['ADMIN', 'USER'])
  })
}

export const rejectPostSchema = {
  body: z.object({
    reason: z.string().min(3)
  })
}
