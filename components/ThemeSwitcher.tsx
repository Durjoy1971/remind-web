'use client'
import { useTheme } from 'next-themes'
import React, { useEffect } from 'react'
import { Tabs, TabsList, TabsTrigger } from './ui/tabs'
import { Monitor, MoonIcon, SunIcon } from 'lucide-react'

function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }
  return (
    <Tabs
      defaultValue={theme || 'system'}
      onValueChange={(value) => setTheme(value)}
    >
      <TabsList>
        <TabsTrigger value="light">
          <SunIcon className="w-[1.2rem] h-[1.2rem]" />
        </TabsTrigger>
        <TabsTrigger value="dark">
          <MoonIcon className="w-[1.2rem] h-[1.2rem]" />
        </TabsTrigger>
        <TabsTrigger value="system">
          <Monitor className="w-[1.2rem] h-[1.2rem]" />
        </TabsTrigger>
      </TabsList>
    </Tabs>
  )
}

export default ThemeSwitcher
