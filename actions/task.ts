'use server'

import prisma from '@/lib/prisma'
import { createTaskSchemaType } from '@/schema/createTask'
import { currentUser } from '@clerk/nextjs/server'

export async function createTask(data: createTaskSchemaType) {
  const user = await currentUser()
  if (!user) {
    throw new Error('User not found')
  }

  return await prisma.task.create({
    data: {
      content: data.content,
      expiresAt: data.expiresAt,
      userId: user.id,
      Collection: {
        connect: {
          id: data.collectionId,
        },
      },
    },
  })
}

export async function setTaskToDone(id: number) {
  const user = await currentUser()
  if (!user) {
    throw new Error('User not found')
  }

  return await prisma.task.update({
    where: { id, userId: user.id },
    data: { done: true },
  })
}