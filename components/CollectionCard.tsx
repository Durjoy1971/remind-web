'use client'

import { Collection, Task } from '@/app/generated/prisma'
import React, { useMemo } from 'react'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from './ui/collapsible'
import { Button } from './ui/button'
import { CollectionColor, CollectionColors } from '@/lib/constants'
import { cn } from '@/lib/utils'
import { ChevronDownIcon, PlusIcon, Trash } from 'lucide-react'
import { Progress } from './ui/progress'
import { Separator } from './ui/separator'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger,
} from './ui/alert-dialog'
import { deleteCollection } from '@/actions/collection'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import CreateTaskDialog from './CreateTaskDialog'
import TaskCard from './TaskCard'

interface Props {
  collection: Collection & {
    tasks: Task[]
  }
}

function CollectionCard({ collection }: Props) {
  const [isOpen, setIsOpen] = React.useState(false)
  const router = useRouter()

  const [showCreateModal, setShowCreateModal] = React.useState(false)

  const tasks = collection.tasks ?? []

  const [isLoading, startTransition] = React.useTransition()

  const removeCollection = async () => {
    try {
      await deleteCollection(collection.id)
      toast.success('Collection deleted successfully')
      router.refresh()
    } catch (error) {
      toast.error('Failed to delete collection')
      console.error('Failed to delete collection:', error)
    }
  }

  const tasksDone = useMemo(() => {
    return collection.tasks.filter((task) => task.done).length
  }, [collection.tasks])

  const totalTasks = collection.tasks.length

  const progress = totalTasks === 0 ? 0 : (tasksDone / totalTasks) * 100

  return (
    <>
      <CreateTaskDialog
        open={showCreateModal}
        onOpenChange={setShowCreateModal}
        collection={collection}
      ></CreateTaskDialog>
      <Collapsible open={isOpen} onOpenChange={setIsOpen}>
        <CollapsibleTrigger className="w-full" asChild>
          <Button
            variant={'ghost'}
            className={cn(
              'flex w-full justify-between p-6',
              isOpen && 'rounded-b-none',
              CollectionColors[collection.color as CollectionColor]
            )}
          >
            <span className="text-white font-bold">{collection.name}</span>
            {!isOpen && <ChevronDownIcon className="ml-2 h-4 w-4 text-white" />}
            {isOpen && (
              <ChevronDownIcon className="ml-2 h-4 w-4 rotate-180 text-white" />
            )}
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent className="flex rounded-b-md flex-col dark:bg-neutral-900 shadow-lg">
          {tasks.length === 0 && (
            <Button
              variant={'ghost'}
              className="flex items-center justify-center gap-1 p-8 py-12 rounded-none"
              onClick={() => setShowCreateModal(true)}
            >
              <p>There are no tasks yet:</p>
              <span
                className={cn(
                  'text-sm bg-clip-text text-transparent font-semibold',
                  CollectionColors[collection.color as CollectionColor]
                )}
              >
                Create one
              </span>
            </Button>
          )}
          {tasks.length > 0 && (
            <>
              <Progress className="rounded-none" value={progress} />
              <div className="p-4 gap-3 flex flex-col">
                {tasks.map((task) => (
                  <TaskCard key={task.id} task={task} />
                ))}
              </div>
            </>
          )}
          <Separator />
          <footer className="h-[40px] px-4 p[2px] text-xs text-neutral-500 flex justify-between items-center">
            <p>Created at {collection.createdAt.toDateString()}</p>
            {isLoading && <div>Deleting...</div>}
            {!isLoading && (
              <div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowCreateModal(true)}
                >
                  <PlusIcon />
                </Button>
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <Trash />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogTitle>
                      Are you sure you want to delete this collection?
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                      This action cannot be undone.This will permanently delete
                      your collection and remove all associated tasks.
                    </AlertDialogDescription>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() => {
                          startTransition(removeCollection)
                        }}
                      >
                        Proceed
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            )}
          </footer>
        </CollapsibleContent>
      </Collapsible>
    </>
  )
}

export default CollectionCard
