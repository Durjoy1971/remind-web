'use client'

import { Collection } from '@/app/generated/prisma'
import React from 'react'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from './ui/collapsible'
import { Button } from './ui/button'
import { CollectionColor, CollectionColors } from '@/lib/constants'
import { cn } from '@/lib/utils'
import { ChevronDownIcon } from 'lucide-react'
import { Progress } from './ui/progress'

interface Props {
  collection: Collection
}

const tasks: string[] = ['T', 'E', 'S', 'T']

function CollectionCard({ collection }: Props) {
  const [isOpen, setIsOpen] = React.useState(false)
  return (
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
        {tasks.length === 0 && <div>No tasks</div>}
        {tasks.length > 0 && (
          <>
            <Progress className="rounded-none" value={45}/>
            {tasks.map((task) => (
              <div>Mocked Test</div>
            ))}
          </>
        )}
      </CollapsibleContent>
    </Collapsible>
  )
}

export default CollectionCard
