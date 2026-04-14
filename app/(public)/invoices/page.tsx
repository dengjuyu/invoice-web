import { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { EmptyState } from '@/components/common/empty-state'
import { FileText } from 'lucide-react'

export const metadata: Metadata = {
  title: '견적서 목록',
}

interface InvoicesPageProps {
  searchParams: Promise<{ email?: string }>
}

// 발행자 이메일 기준으로 Notion DB에서 견적서 목록을 조회하는 페이지
export default async function InvoicesPage({ searchParams }: InvoicesPageProps) {
  const { email } = await searchParams

  // 이메일 파라미터가 없으면 홈으로 리디렉션
  if (!email) {
    redirect('/')
  }

  return (
    <main className="flex-1">
      <div className="container mx-auto px-4 md:px-6 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground">견적서 목록</h1>
          <p className="text-sm text-muted-foreground mt-1">{email}</p>
        </div>

        {/* TODO: Notion API 연동 후 InvoiceList 컴포넌트로 교체 */}
        <EmptyState
          icon={FileText}
          title="견적서가 없습니다"
          description="Notion에 견적서를 등록하면 여기에 표시됩니다."
        />
      </div>
    </main>
  )
}