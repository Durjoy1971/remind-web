import { Skeleton } from '@/components/ui/skeleton'
import { currentUser } from '@clerk/nextjs/server'
import { Suspense } from 'react'

export default async function Home() {
  return (
    <>
      <Suspense fallback={<SkeletonWelcomeMessage />}>
        <WelcomeMessage />
      </Suspense>
    </>
  )
}

async function WelcomeMessage() {
  const user = await currentUser()
  return (
    <div className="flex w-full">
      <h1 className="text-4xl font-bold ">
        Welcome, <br /> {user?.firstName} {user?.lastName} !
      </h1>
    </div>
  )
}

function SkeletonWelcomeMessage() {
  return (
    <div className="flex w-full">
      <h1 className="text-4xl font-bold space-y-2">
        <Skeleton className="w-[150px] h-[36px]" />
        <Skeleton className="w-[150px] h-[36px]" />
      </h1>
    </div>
  )
}
