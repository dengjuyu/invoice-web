# InvoiceShare AI Agent 개발 규칙

## 1. 프로젝트 개요

- **서비스**: Notion DB를 Single Source of Truth로 활용하는 견적서 웹 공유 + PDF 다운로드 MVP
- **스택**: Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4 + shadcn/ui
- **핵심 제약**: Notion API는 반드시 서버 사이드에서만 호출, PDF 렌더링은 클라이언트 사이드 전용

---

## 2. 디렉토리 구조 및 역할

```
app/
  (public)/          # 공개 라우트 그룹 (Header+Footer 레이아웃 적용)
    page.tsx         # 홈 — 이메일 입력 대시보드
    invoices/
      page.tsx       # 견적서 목록 (?email=xxx searchParam 기반)
      [id]/
        page.tsx     # 견적서 미리보기 (발행자용)
    view/
      [token]/
        page.tsx     # 공개 견적서 뷰 (클라이언트용, 토큰 검증)
        not-found.tsx
  api/
    invoice/[id]/token/route.ts  # POST: 공유 토큰 생성
components/
  ui/               # shadcn/ui 자동생성 — 직접 수정 금지
  common/           # 재사용 공통 컴포넌트
  layout/           # Header, Footer
  invoice/          # 견적서 전용 컴포넌트 (웹 뷰, PDF 컴포넌트)
lib/
  notion/
    client.ts       # Notion 클라이언트 싱글턴 + DB 쿼리 함수 (서버 전용)
    parser.ts       # Notion page 응답 → Invoice 타입 변환
  utils.ts          # cn, formatCurrency, formatDate
  constants.ts      # SITE_CONFIG, INVOICE_STATUS_*, SUPPORTED_CURRENCIES
  stores/           # Zustand 스토어 (UI 상태 전용)
  context/          # React Context (confirm-dialog 등)
types/
  index.ts          # 프로젝트 전체 타입 단일 소스
docs/
  PRD.md            # 요구사항 상세 — 기능 구현 전 반드시 참조
  ROADMAP.md        # 개발 단계 및 Task 진행 상황
tasks/              # 개별 작업 명세 파일 (없으면 생성)
```

---

## 3. 타입 규칙

- **모든 타입은 `types/index.ts`에만 정의한다** — 다른 파일에 inline 타입 선언 금지
- `any` 타입 사용 금지 — 불명확한 경우 `unknown` 또는 제네릭 사용
- Notion raw 응답 타입과 도메인 타입(`Invoice`)을 혼용하지 않는다 — `lib/notion/parser.ts`에서 변환
- 핵심 타입 목록 (`types/index.ts`):
  - `Invoice` — Notion 페이지 기반 견적서 도메인 타입
  - `InvoiceStatus` — `'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled'`
  - `Currency` — `'KRW' | 'USD' | 'EUR'`
  - `ActionResult<T>` — 서버 액션 반환 타입

---

## 4. Notion API 규칙

- **Notion API 호출 위치**: Server Component 또는 Route Handler 내부에서만 호출
- **절대 금지**: Client Component(`'use client'` 선언 파일)에서 `@notionhq/client` import 금지
- `lib/notion/client.ts` — Notion Client 싱글턴, DB 쿼리 함수 위치
- `lib/notion/parser.ts` — Notion page 객체를 `Invoice` 타입으로 변환하는 파서 위치
- 토큰 기반 견적서 조회: `lib/notion/queryByToken.ts` (Phase 3에서 생성)
- Notion API 환경변수:
  - `NOTION_API_KEY` — 서버 사이드 전용
  - `NOTION_DATABASE_ID` — 서버 사이드 전용
  - `NEXT_PUBLIC_BASE_URL` — 공유 URL 생성에 사용

---

## 5. Next.js 16 특이사항 (Breaking Changes)

- **`params`와 `searchParams`는 Promise 타입이다** — 반드시 `await`로 unwrap 필수
  ```tsx
  // 올바른 방법
  export default async function Page({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
  }
  ```
- **Route Handler params도 동일하게 Promise 처리 필요**
  ```ts
  export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
  }
  ```
- 새 코드 작성 전 `node_modules/next/dist/docs/` 내 관련 가이드를 먼저 확인한다
- `'use client'` 없는 컴포넌트는 기본적으로 Server Component

---

## 6. PDF 컴포넌트 규칙

- `@react-pdf/renderer` 컴포넌트는 반드시 `dynamic import + ssr: false`로 로드
  ```tsx
  const InvoicePdf = dynamic(() => import('@/components/invoice/InvoicePdf'), { ssr: false })
  ```
- PDF 컴포넌트 파일 위치: `components/invoice/InvoicePdf.tsx`
- PDF 다운로드 버튼: `components/invoice/DownloadPdfButton.tsx` (Client Component)
- 웹 뷰와 PDF 뷰는 동일한 `Invoice` 타입 데이터를 공유한다
- 파일명 규칙: `invoice-{clientName}-{YYYY-MM-DD}.pdf`

---

## 7. 유틸리티 사용 규칙

- **금액 포맷팅**: 반드시 `lib/utils.ts`의 `formatCurrency(amount, currency)` 사용 — 직접 `Intl.NumberFormat` 호출 금지
- **날짜 포맷팅**: `lib/utils.ts`의 `formatDate(isoDate)` 사용
- **클래스 병합**: `lib/utils.ts`의 `cn(...classes)` 사용 — `clsx` 또는 `twMerge` 직접 호출 금지
- **상태 스타일**: `lib/constants.ts`의 `INVOICE_STATUS_STYLES` 사용 — 상태별 색상 직접 하드코딩 금지

---

## 8. 컴포넌트 규칙

- `components/ui/` 파일을 직접 수정하지 않는다 — shadcn CLI 재실행 시 덮어씌워짐
- 새 shadcn 컴포넌트 추가: `npx shadcn add [component]` 명령어 사용
- 공통 재사용 컴포넌트는 `components/common/`에 위치
- 컴포넌트 네이밍: PascalCase
- 반응형 필수 — Mobile-First 원칙, `sm:` `md:` `lg:` 프리픽스 활용

---

## 9. 폼 및 상태 관리 규칙

- 폼 검증: React Hook Form + Zod 조합만 사용
- UI 전역 상태: Zustand (`lib/stores/`) — 서버 데이터 캐싱 목적 금지
- 토스트 알림: Sonner (`sonner` 패키지) — `toast.success()`, `toast.error()` 사용
- 클립보드 복사: `navigator.clipboard.writeText()` + 모바일 fallback 처리 필수

---

## 10. 개발 워크플로우 규칙

새 기능 구현 전 다음 순서를 따른다:

1. `docs/ROADMAP.md`에서 해당 Task 번호 확인
2. `tasks/` 디렉토리에 `XXX-description.md` 파일 생성 (없으면 디렉토리 먼저 생성)
3. Task 파일에 명세, 관련 파일, 수락 기준, 구현 단계 기재
4. API/비즈니스 로직 구현 시 Task 파일에 **Playwright MCP 테스트 체크리스트** 포함 필수
5. 구현 완료 후 `ROADMAP.md`에서 해당 Task를 ✅로 표시하고 `See: /tasks/XXX-xxx.md` 링크 추가
6. Phase 내 모든 Task 완료 시 Phase 제목에도 ✅ 표기

---

## 11. 키 파일 동시 수정 규칙

| 작업 | 수정 대상 파일 |
|------|--------------|
| 새 도메인 타입 추가 | `types/index.ts` 전용 |
| 새 상수 추가 | `lib/constants.ts` |
| 새 Notion 쿼리 함수 추가 | `lib/notion/client.ts` + `lib/notion/parser.ts` |
| 새 shadcn 컴포넌트 추가 | `npx shadcn add` 실행 (파일 직접 생성 금지) |
| Task 완료 | `docs/ROADMAP.md` ✅ 표시 필수 |
| 환경변수 추가 | `.env.local.example` 업데이트 필수 |

---

## 12. 금지 사항

- `any` 타입 사용 금지
- Client Component에서 Notion API 직접 호출 금지
- `components/ui/` 파일 직접 편집 금지
- PDF 컴포넌트를 `ssr: true`로 import 금지
- `types/index.ts` 외부에 도메인 타입 정의 금지
- `formatCurrency` 대신 raw `Intl.NumberFormat` 직접 사용 금지
- `lib/utils.ts` 이외 위치에 `cn` 유사 함수 중복 정의 금지
- Task 파일 없이 기능 구현 금지

---

## 13. 환경변수 목록

| 변수명 | 용도 | 사용 위치 |
|--------|------|----------|
| `NOTION_API_KEY` | Notion Integration Token | 서버 사이드 전용 |
| `NOTION_DATABASE_ID` | 견적서 Notion DB ID | 서버 사이드 전용 |
| `NEXT_PUBLIC_BASE_URL` | 공유 URL 생성 기반 URL | 서버/클라이언트 |

---

## 14. E2E 테스트 규칙 (Playwright MCP)

- Notion API 연동 함수 구현 시 Playwright MCP E2E 테스트 수행 필수
- 토큰 생성 → Notion 저장 → 링크 반환 플로우는 반드시 E2E 검증
- Task 파일 내 `## 테스트 체크리스트` 섹션에 시나리오 사전 기재