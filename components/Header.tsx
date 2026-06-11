'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useTheme } from 'next-themes'
import { BrandLogo } from '@/components/BrandLogo'
import { useAuthStore } from '@/stores/authStore'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  const { user, logout } = useAuthStore()

  const navItems =
    user?.role === 'admin'
      ? [{ label: 'لوحة التحكم', href: '/admin/dashboard' }]
      : user?.role === 'parent'
        ? [
            { label: 'لوحة التحكم', href: '/parent/dashboard' },
            { label: 'الكاميرا', href: '/parent/camera-access' },
          ]
        : [
            { label: 'الرئيسية', href: '/' },
            { label: 'طلب التحاق', href: '/admission' },
            { label: 'الأنشطة', href: '/activities' },
            { label: 'البرامج', href: '/programs' },
          ]

  return (
    <header className="glass sticky top-0 z-50 w-full">
      <nav className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <BrandLogo />

          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-primary/10"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="rounded-lg p-2 transition-colors hover:bg-primary/10"
              aria-label="تغيير المظهر"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            {user ? (
              <button
                onClick={() => {
                  logout()
                  window.location.href = '/'
                }}
                className="btn-primary text-sm"
              >
                تسجيل الخروج
              </button>
            ) : (
              <Link href="/admission" className="btn-primary text-sm">
                طلب التحاق
              </Link>
            )}

            <button onClick={() => setIsOpen(!isOpen)} className="rounded-lg p-2 transition-colors hover:bg-primary/10 md:hidden">
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="mt-4 space-y-2 md:hidden">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-primary/10"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  )
}
