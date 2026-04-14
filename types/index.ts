// 견적서 상태 타입
export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled'

// 지원 통화 타입
export type Currency = 'KRW' | 'USD' | 'EUR'

// 견적서 데이터 타입 (Notion DB 기반)
export interface Invoice {
  id: string               // Notion 페이지 ID
  title: string            // 견적서 번호 (예: INV-2026-001)
  clientName: string       // 거래처명
  clientEmail: string      // 거래처 이메일
  issueDate: string        // 발행일 (ISO 8601)
  dueDate: string          // 납기일 (ISO 8601)
  subtotal: number         // 공급가액
  tax: number              // 부가세
  total: number            // 합계금액
  status: InvoiceStatus    // 상태
  currency: Currency       // 통화
  memo: string             // 추가 메모
  issuerEmail: string      // 발행자 이메일
  shareToken: string | null // 공유 토큰 (없으면 null)
}

// 서버 액션 반환 타입
export type ActionResult<T = unknown> =
  | { success: true; data: T }
  | { success: false; error: string }