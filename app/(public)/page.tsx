import { FileText } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { EmailQueryForm } from '@/components/dashboard/email-query-form'

export default function HomePage() {
  return (
    <main className="flex-1 flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md space-y-8">
        {/* 서비스 로고 및 설명 */}
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-2 mb-4">
            <FileText className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold text-foreground">InvoiceShare</span>
          </div>
          <p className="text-muted-foreground text-sm">
            Notion 견적서를 웹 링크로 공유하고 PDF로 전달하세요
          </p>
        </div>

        {/* 이메일 입력 카드 */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">견적서 조회</CardTitle>
            <CardDescription>
              발행자 이메일을 입력하면 해당 이메일로 등록된 견적서 목록을 확인할 수 있습니다.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <EmailQueryForm />
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
