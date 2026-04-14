import Link from 'next/link'
import { FileText } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/constants'

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex h-16 items-center justify-between">
          {/* 서비스 로고 */}
          <Link
            href="/"
            className="flex items-center gap-2 font-bold text-lg text-foreground hover:text-primary transition-colors"
          >
            <FileText className="w-5 h-5" />
            {SITE_CONFIG.name}
          </Link>
        </div>
      </div>
    </header>
  )
}