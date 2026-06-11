'use client'

import Link from 'next/link'
import { Sprout } from 'lucide-react'

type BrandLogoProps = {
  className?: string
  iconSize?: 'sm' | 'md'
}

export function BrandLogo({ className = '', iconSize = 'md' }: BrandLogoProps) {
  const sizeClass = iconSize === 'sm' ? 'h-9 w-9' : 'h-11 w-11'

  return (
    <Link href="/" className={`brand-logo ${className}`}>
      <span className={`brand-mark ${sizeClass}`} aria-hidden="true">
        <Sprout className="h-5 w-5" />
      </span>
      <span className="leading-none">
        <span className="block text-xl font-black tracking-normal text-primary">fresh</span>
        <span className="block text-sm font-bold tracking-normal text-secondary-foreground">children</span>
      </span>
    </Link>
  )
}
