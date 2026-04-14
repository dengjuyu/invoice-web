import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { Currency } from '@/types'

// Tailwind 클래스 병합 유틸리티
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// 통화별 금액 포맷팅 (천 단위 구분자 + 통화 기호)
export function formatCurrency(amount: number, currency: Currency): string {
  const formatOptions: Intl.NumberFormatOptions = {
    style: 'currency',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }

  switch (currency) {
    case 'KRW':
      return new Intl.NumberFormat('ko-KR', { ...formatOptions, currency: 'KRW' }).format(amount)
    case 'USD':
      return new Intl.NumberFormat('en-US', { ...formatOptions, currency: 'USD' }).format(amount)
    case 'EUR':
      return new Intl.NumberFormat('de-DE', { ...formatOptions, currency: 'EUR' }).format(amount)
  }
}

// ISO 날짜 문자열을 YYYY-MM-DD 형식으로 변환
export function formatDate(isoDate: string): string {
  if (!isoDate) return '-'
  return isoDate.slice(0, 10)
}