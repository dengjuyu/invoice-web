import Link from 'next/link'
import { AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

// 유효하지 않은 공유 토큰으로 접근 시 표시되는 오류 페이지
export default function TokenNotFound() {
  return (
    <main className="flex-1 flex items-center justify-center px-4 py-16">
      <div className="text-center space-y-4">
        <AlertCircle
          className="w-16 h-16 text-destructive mx-auto"
          aria-hidden="true"
        />
        <h1 className="text-2xl font-bold text-foreground">
          유효하지 않은 링크입니다
        </h1>
        <p className="text-muted-foreground max-w-sm mx-auto">
          이 링크는 존재하지 않거나 만료되었습니다.
          올바른 링크인지 확인하거나 발행자에게 문의해주세요.
        </p>
        <Button asChild variant="outline" className="mt-4">
          <Link href="/">서비스 홈으로 이동</Link>
        </Button>
      </div>
    </main>
  )
}