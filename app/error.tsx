'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { AlertTriangle } from 'lucide-react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // 에러 로깅 서비스 연동 지점
  }, [error])

  return (
    <div className="flex h-screen items-center justify-center">
      <div className="text-center">
        <AlertTriangle className="w-16 h-16 text-destructive mx-auto mb-4" aria-hidden="true" />
        <h2 className="text-2xl font-bold text-foreground mb-2">오류가 발생했습니다</h2>
        <p className="text-muted-foreground mb-6">
          {error.message || '요청을 처리할 수 없습니다.'}
        </p>
        <Button onClick={() => reset()}>다시 시도</Button>
      </div>
    </div>
  )
}