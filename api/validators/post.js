import { z } from 'zod'

export const createPostSchema = {
  body: z.object({
    title: z.string().min(3).max(100),
    content: z.string().min(10)
  })
}

export const getPostsSchema = {
  query: z.object({
    page: z
      .string()
      .optional()
      .transform(Number)
      .refine(n => n > 0, 'Page must be > 0')
      .optional(),

    limit: z
      .string()
      .optional()
      .transform(Number)
      .refine(n => n > 0 && n <= 50, 'Limit must be 1–50')
      .optional(),

    status: z.enum(['PENDING', 'APPROVED', 'REJECTED']).optional()
  })
}
