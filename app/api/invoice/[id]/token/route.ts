import { NextRequest, NextResponse } from 'next/server'

interface RouteParams {
  params: Promise<{ id: string }>
}

// 견적서에 공유 토큰(UUID v4)을 생성하고 Notion DB에 저장하는 API
// POST /api/invoice/[id]/token
export async function POST(request: NextRequest, { params }: RouteParams) {
  const { id } = await params

  if (!id) {
    return NextResponse.json({ error: '견적서 ID가 필요합니다' }, { status: 400 })
  }

  // TODO: Notion API 연동
  // 1. crypto.randomUUID()로 UUID v4 생성
  // 2. Notion pages.update로 공유_토큰 프로퍼티 업데이트
  // 3. 생성된 토큰 반환

  const token = crypto.randomUUID()

  return NextResponse.json({ token }, { status: 201 })
}