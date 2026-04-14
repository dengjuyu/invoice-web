@AGENTS.md

# InvoiceShare 개발 지침

**InvoiceShare**는 Notion 데이터베이스를 단일 진실 공급원으로 사용하여 프리랜서/소규모 사업자가 견적서를 웹 링크로 공유하고 PDF로 전달할 수 있는 Next.js 16 기반 MVP 서비스입니다.

상세 프로젝트 요구사항은 @/docs/PRD.md 참조

## 핵심 기술 스택

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 + shadcn/ui
- React Hook Form + Zod (폼 검증)
- @notionhq/client (서버 사이드 전용)
- @react-pdf/renderer (클라이언트 사이드, dynamic import)
- Zustand (UI 상태)
- Sonner (토스트 알림)

## 라우트 구조

```
app/
  (public)/
    page.tsx              # 홈 (이메일 입력 대시보드)
    layout.tsx            # Header + Footer 레이아웃
    invoices/
      page.tsx            # 견적서 목록 (?email=xxx)
      [id]/
        page.tsx          # 견적서 미리보기 (발행자용)
    view/
      [token]/
        page.tsx          # 견적서 뷰 (클라이언트용, 공개)
        not-found.tsx     # 토큰 오류 페이지
  api/
    invoice/
      [id]/token/
        route.ts          # POST: 공유 토큰 생성
```

## 개발 규칙

- any 타입 사용 금지 — 모든 타입은 types/index.ts 정의 참고
- 컴포넌트 분리 및 재사용 — 견적서 뷰는 웹/PDF에서 동일 데이터 구조 사용
- 반응형 필수 — 모바일 우선(Mobile-First), sm: md: lg: 프리픽스 활용
- Notion API는 반드시 서버 사이드에서만 호출 (Server Component 또는 Route Handler)
- PDF 컴포넌트는 dynamic import + ssr: false 처리
- 금액 포맷팅은 lib/utils.ts의 formatCurrency 사용