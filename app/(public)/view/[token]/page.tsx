import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { EmptyState } from '@/components/common/empty-state'
import { FileQuestion } from 'lucide-react'

export const metadata: Metadata = {
  title: '견적서',
}

interface ViewPageProps {
  params: Promise<{ token: string }>
}

// 공유 토큰으로 접근하는 클라이언트용 공개 견적서 뷰 페이지
// 토큰 유효성은 서버에서 검증하며, 유효하지 않으면 not-found로 이동
export default async function ViewPage({ params }: ViewPageProps) {
  const { token } = await params

  // UUID v4 형식 기본 검증
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
  if (!uuidRegex.test(token)) {
    notFound()
  }

  // TODO: Notion API로 토큰에 해당하는 견적서 조회 (cache: 'no-store')
  // const invoice = await getInvoiceByToken(token)
  // if (!invoice) notFound()

  return (
    <main className="flex-1">
      <div className="container mx-auto px-4 max-w-3xl py-8">
        {/* TODO: Notion API 연동 후 InvoiceView 컴포넌트로 교체 */}
        <EmptyState
          icon={FileQuestion}
          title="견적서를 불러오는 중입니다"
          description="Notion API 연동 후 이 페이지에 견적서가 표시됩니다."
        />
      </div>
    </main>
  )
}