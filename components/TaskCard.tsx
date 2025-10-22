import { Task } from '@/app/generated/prisma'
import React from 'react'
import { Checkbox } from './ui/checkbox'
import { format } from 'date-fns'
import { cn } from '@/lib/utils'
import { setTaskToDone } from '@/actions/task'
import { useRouter } from 'next/navigation'

function getExpirationColor(expiresAt: Date) {
  const now = new Date()
  const diffInDays = Math.ceil(
    (expiresAt.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
  )

  if (diffInDays < 0) {
    return 'text-red-600 dark:text-red-500' // Expired
  } else if (diffInDays <= 3) {
    return 'text-yellow-600 dark:text-yellow-500' // Expiring soon
  } else {
    return 'text-green-600 dark:text-green-500' // Not expiring soon
  }
}

function TaskCard({ task }: { task: Task }) {
    const [isLoading, startTransition] = React.useTransition();
    const router = useRouter();
  return (
    <div className="flex gap-2 items-start">
      <Checkbox
        className="w-5 h-5"
        checked={task.done}
        disabled={task.done || isLoading}
        id={task.id.toString()}
        onCheckedChange={() => {
            startTransition(async () => {
                await setTaskToDone(task.id);
                router.refresh();
            })
        }}
      />
      <label
        htmlFor={task.id.toString()}
        className={cn(
          'text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 decoration-1 dark:decoration-white',
          task.done && 'line-through text-neutral-500 dark:text-neutral-400'
        )}
      >
        {task.content}
        {task.expiresAt && (
          <p
            className={cn(
              'text-xs text-neutral-500 dark:text-neutral-400',
              getExpirationColor(task.expiresAt)
            )}
          >
            {format(task.expiresAt, 'MMM dd, yyyy')}
          </p>
        )}
      </label>
    </div>
  )
}

export default TaskCard
