'use client'

import React from 'react'
import { Button } from './ui/button'
import CreateCollectionSheet from './CreateCollectionSheet'

function CreateCollectionBtn() {
  const [open, setOpen] = React.useState(false)
  const handleOpenChange = (open: boolean) => {
    setOpen(open)
  }

  return (
    <div className="w-full rounded-md bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 p-[1px]">
      <Button
        variant={'outline'}
        className="dark:text-white hover:bg-white dark:bg-neutral-950 dark:hover:bg-neutral-950 w-full rounded-md"
        onClick={() => setOpen(true)}
      >
        <span className="bg-gradient-to-r from-red-500 to to-orange-500 bg-clip-text text-transparent hover:to-orange-800">
          Create Collection
        </span>
      </Button>
      <CreateCollectionSheet open={open} onOpenChange={handleOpenChange} />
    </div>
  )
}

export default CreateCollectionBtn
