'use client'

import Link from 'next/link'
import { Mail, Phone, Send, Share2 } from 'lucide-react'
import { BrandLogo } from '@/components/BrandLogo'

export function Footer() {
  return (
    <footer className="glass mt-20 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <BrandLogo className="mb-4" iconSize="sm" />
            <p className="text-sm text-muted-foreground">حضانة عصرية تمنح الأطفال بداية مبهجة وآمنة للتعلم والاكتشاف.</p>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">روابط سريعة</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/" className="transition-colors hover:text-primary">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link href="/admission" className="transition-colors hover:text-primary">
                  طلب التحاق
                </Link>
              </li>
              <li>
                <Link href="/activities" className="transition-colors hover:text-primary">
                  الأنشطة
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">التواصل</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary">
                <Phone className="h-4 w-4" />
                <a href="tel:+966501234567">+966 50 123 4567</a>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary">
                <Mail className="h-4 w-4" />
                <a href="mailto:hello@freshchildren.com">hello@freshchildren.com</a>
              </div>
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">تابعنا</h3>
            <div className="flex gap-4">
              <a href="#" className="rounded-lg bg-primary/10 p-2 transition-colors hover:bg-primary/20" aria-label="مشاركة">
                <Share2 className="h-5 w-5 text-primary" />
              </a>
              <a href="#" className="rounded-lg bg-primary/10 p-2 transition-colors hover:bg-primary/20" aria-label="إرسال">
                <Send className="h-5 w-5 text-primary" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2026 fresh children. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  )
}
