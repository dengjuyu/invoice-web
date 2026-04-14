export const SITE_CONFIG = {
  name: 'InvoiceShare',
  description: 'Notion 견적서를 웹 링크로 공유하고 PDF로 전달하는 서비스',
  url: process.env.NEXT_PUBLIC_BASE_URL ?? 'http://localhost:3000',
} as const

// 견적서 상태 목록
export const INVOICE_STATUS_LIST = ['전체', 'draft', 'sent', 'paid', 'overdue', 'cancelled'] as const

// 견적서 상태별 배지 스타일
export const INVOICE_STATUS_STYLES = {
  draft: 'bg-gray-100 text-gray-600',
  sent: 'bg-blue-100 text-blue-700',
  paid: 'bg-green-100 text-green-700',
  overdue: 'bg-red-100 text-red-700',
  cancelled: 'bg-gray-100 text-gray-400',
} as const satisfies Record<string, string>

// 지원 통화 목록
export const SUPPORTED_CURRENCIES = ['KRW', 'USD', 'EUR'] as const