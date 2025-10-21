import CollectionCard from '@/components/CollectionCard'
import CreateCollectionBtn from '@/components/CreateCollectionBtn'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Skeleton } from '@/components/ui/skeleton'
import prisma from '@/lib/prisma'
import { currentUser } from '@clerk/nextjs/server'
import { Suspense } from 'react'

export default async function Home() {
  return (
    <>
      <Suspense fallback={<SkeletonWelcomeMessage />}>
        <WelcomeMessage />
      </Suspense>
      <Suspense fallback={<SkeletonWelcomeMessage />}>
        <CollectionList />
      </Suspense>
    </>
  )
}

async function WelcomeMessage() {
  const user = await currentUser()
  return (
    <div className="flex w-full mb-12">
      <h1 className="text-4xl font-bold">
        Welcome, <br /> {user?.firstName} {user?.lastName} !
      </h1>
    </div>
  )
}

function SkeletonWelcomeMessage() {
  return (
    <div className="flex w-full mb-12">
      <h1 className="text-4xl font-bold space-y-2">
        <Skeleton className="w-[150px] h-[36px]" />
        <Skeleton className="w-[150px] h-[36px]" />
      </h1>
    </div>
  )
}

async function CollectionList() {
  const user = await currentUser()
  const collections = await prisma.collection.findMany({
    include: {
      tasks: true,
    },
    where: {
      userId: user?.id,
    },
  })

  if (collections.length === 0) {
    return (
      <div className="flex flex-col gap-5 mt-4">
        <Alert>
          <AlertTitle>There are no collections yet!</AlertTitle>
          <AlertDescription>
            Create a collection to get started
          </AlertDescription>
        </Alert>
        <CreateCollectionBtn />
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-5 mt-6">
      <CreateCollectionBtn />
      {collections.map((collection) => (
        <CollectionCard collection={collection} key={collection.id} />
      ))}
    </div>
  )
}
