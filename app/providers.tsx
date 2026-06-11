'use client'

import { ThemeProvider } from 'next-themes'
import { NotificationProvider } from '@/components/NotificationProvider'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      {children}
      <NotificationProvider />
    </ThemeProvider>
  )
}
