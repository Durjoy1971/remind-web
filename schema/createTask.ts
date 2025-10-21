import { z } from 'zod'

export const createTaskSchema = z.object({
  collectionId: z.number().nonnegative(),
  content: z
    .string()
    .min(8, {
      message: 'Task content must be at least 8 characters',
    })
    .max(500, {
      message: 'Task content must be less than 500 characters',
    }),
  expiresAt: z.date().optional(),
})

export type createTaskSchemaType = z.infer<typeof createTaskSchema>
