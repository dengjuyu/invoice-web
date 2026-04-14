import { SITE_CONFIG } from '@/lib/constants'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t bg-muted/50 py-6">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-muted-foreground">
          <p>{SITE_CONFIG.name} &mdash; Notion 견적서 웹 공유 서비스</p>
          <p>&copy; {currentYear} {SITE_CONFIG.name}</p>
        </div>
      </div>
    </footer>
  )
}