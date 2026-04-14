# InvoiceShare 개발 로드맵

Notion 데이터베이스를 단일 진실 공급원으로 활용하여 견적서를 웹 링크와 PDF로 손쉽게 공유할 수 있는 MVP 서비스

> 기준일: 2026-04-14

## 개요

**InvoiceShare**는 Notion을 이미 업무에 사용하고 있는 프리랜서 및 소규모 사업자를 위한 견적서 공유 서비스로 다음 기능을 제공합니다:

- **Notion 기반 견적서 관리**: 별도 DB 구축 없이 Notion 데이터베이스를 그대로 조회하여 견적서 목록 및 상세 정보를 표시
- **웹 링크 공유**: 공유 토큰을 발급해 클라이언트가 로그인 없이 견적서를 열람할 수 있는 공개 뷰 제공
- **PDF 다운로드**: 한국어 폰트가 포함된 PDF를 클라이언트 사이드에서 생성하여 그대로 전달 가능

## 개발 워크플로우

1. **작업 계획**
   - 기존 코드베이스를 학습하고 현재 상태를 파악
   - 새로운 작업을 포함하도록 `ROADMAP.md` 업데이트
   - 우선순위 작업은 마지막 완료된 작업 다음에 삽입

2. **작업 생성**
   - `/tasks` 디렉토리에 새 작업 파일 생성
   - 명명 형식: `XXX-description.md` (예: `001-setup.md`)
   - 고수준 명세서, 관련 파일, 수락 기준, 구현 단계 포함
   - **API/비즈니스 로직 작업 시 "## 테스트 체크리스트" 섹션 필수 포함 (Playwright MCP 테스트 시나리오 작성)**
   - 예시를 위해 `/tasks` 디렉토리의 마지막 완료된 작업 참조. 초기 상태의 샘플로 `000-sample.md` 참조.

3. **작업 구현**
   - 작업 파일의 명세서를 따름
   - **Next.js 16 breaking change에 주의하여 `node_modules/next/dist/docs/` 내 관련 가이드를 먼저 확인**
   - **Notion API 호출 및 토큰 생성 로직 구현 시 Playwright MCP로 E2E 테스트 수행 필수**
   - 각 단계 후 작업 파일 내 단계 진행 상황 업데이트
   - 각 단계 완료 후 중단하고 추가 지시를 기다림

4. **로드맵 업데이트**
   - 로드맵에서 완료된 작업을 ✅로 표시하고 `See: /tasks/XXX-xxx.md` 링크 추가
   - Phase 내 모든 Task가 완료되면 Phase 제목에도 ✅ 표기

## 개발 단계

### Phase 0: 프로젝트 초기 설정 (상태: 대기중)

Notion 연동 및 배포 환경 구성을 위한 사전 준비 작업 단계.

- **Task 001: Notion Integration 및 데이터베이스 준비** - 우선순위
  - Notion Integration 생성 및 Internal Integration Token 발급
  - 견적서용 Notion 데이터베이스 스키마 정의 (발행자 이메일, 클라이언트, 금액, 통화, 상태, 발행일, 만료일 등)
  - `공유_토큰` 프로퍼티 추가 (rich_text 또는 url 타입)
  - Integration을 대상 DB에 연결(공유) 처리
  - 테스트용 샘플 견적서 3~5건 등록

- **Task 002: 환경 변수 및 로컬 개발 환경 구성**
  - `.env.local` 템플릿 작성 (`NOTION_API_KEY`, `NOTION_DATABASE_ID`, `NEXT_PUBLIC_BASE_URL`)
  - `.env.example` 파일 커밋 및 `.gitignore` 점검
  - 로컬에서 Notion API 연결 smoke test 스크립트 작성
  - Node/패키지 버전 고정 및 README에 실행 방법 명시

- **Task 003: 필수 의존성 설치 및 shadcn/ui 초기화**
  - `@notionhq/client`, `@react-pdf/renderer`, `zustand`, `sonner`, `react-hook-form`, `zod` 설치
  - shadcn/ui 초기화 및 기본 컴포넌트(Button, Input, Card, Badge, Table, Toast) 추가
  - Tailwind CSS v4 설정 확인 및 전역 스타일 정리
  - Next.js 16 App Router 관련 설정 점검 (`next.config.ts`)

### Phase 1: 핵심 인프라 구축 (상태: 대기중)

타입 시스템, Notion API 어댑터, 공통 유틸리티 등 서비스 전체가 의존할 공통 레이어를 먼저 완성.

- **Task 004: 타입 정의 및 Zod 스키마 설계**
  - `types/index.ts`에 `Invoice`, `InvoiceStatus`, `Currency`, `ShareTokenPayload` 등 핵심 타입 정의
  - 발행자(Publisher), 클라이언트(Client) 관련 타입 정의
  - Notion raw 응답 타입과 도메인 타입 분리
  - Zod 스키마로 이메일 입력, 토큰 생성 요청 검증 규칙 정의
  - `any` 타입 사용 금지 원칙 준수

- **Task 005: Notion API 클라이언트 래퍼 구현**
  - `lib/notion/client.ts`에 Notion Client 싱글턴 초기화 (서버 사이드 전용)
  - `queryInvoicesByEmail(email)` 함수 구현 (발행자 이메일 기준 필터)
  - `getInvoiceById(id)` 함수 구현
  - `updateInvoiceShareToken(id, token)` 함수 구현
  - 에러 핸들링 및 재시도 정책 정의

- **Task 006: Notion → Invoice 파서 구현**
  - `lib/notion/parser.ts`에 Notion page 응답을 `Invoice` 타입으로 변환하는 함수 작성
  - 프로퍼티 타입별 안전 추출 유틸(getTitle, getRichText, getNumber, getSelect, getDate) 구현
  - 누락/비정상 프로퍼티에 대한 fallback 처리
  - 파서 단위 테스트용 fixture 데이터 준비

- **Task 007: 공통 유틸리티 함수 구현**
  - `lib/utils.ts`에 `formatCurrency(amount, currency)` 구현 (KRW, USD, EUR 등 통화별 포맷)
  - 날짜 포맷 유틸 (`formatDate`, `formatRelativeDate`)
  - 공유 토큰 생성 유틸 (`generateShareToken`) — crypto 기반 URL-safe 랜덤 문자열
  - `cn()` className 머지 헬퍼 정비

### Phase 2: 발행자 UI 구현 (상태: 대기중)

발행자가 자신의 견적서를 조회하고 공유 링크를 생성할 수 있는 플로우 완성.

- **Task 008: 공통 레이아웃 및 라우트 골격**
  - `app/(public)/layout.tsx`에 Header + Footer 레이아웃 구현
  - 모든 주요 라우트(`page.tsx`, `invoices/page.tsx`, `invoices/[id]/page.tsx`, `view/[token]/page.tsx`) 빈 껍데기 생성
  - 전역 `loading.tsx`, `error.tsx`, `not-found.tsx` 기본 구성
  - 메타데이터(title, description, OG) 기본값 설정

- **Task 009: 홈 대시보드 (이메일 입력 폼)**
  - `app/(public)/page.tsx`에 서비스 소개 + 이메일 입력 폼 구성
  - React Hook Form + Zod로 이메일 형식 검증
  - 제출 시 `/invoices?email=...`로 이동
  - 반응형 레이아웃 (Mobile-First)
  - Sonner 토스트로 유효성 오류 안내

- **Task 010: 견적서 목록 페이지**
  - `app/(public)/invoices/page.tsx` Server Component로 구현 (`?email=xxx` searchParams 기반)
  - `queryInvoicesByEmail` 호출 후 파서를 통해 `Invoice[]` 렌더
  - 상태 필터(예: 전체/발행/수락/거절) UI 및 URL 쿼리 연동
  - 빈 상태(empty state) 및 오류 상태 UI
  - 행 클릭 시 견적서 미리보기로 이동

- **Task 011: 견적서 미리보기 페이지 (발행자용)**
  - `app/(public)/invoices/[id]/page.tsx` Server Component에서 `getInvoiceById` 호출
  - 공통 견적서 뷰 컴포넌트 재사용 (웹/PDF 공용 데이터 구조)
  - "공유 링크 생성" 버튼 (Client Component) 추가
  - 기존 토큰이 존재하면 링크 표시, 없으면 생성 플로우 노출

- **Task 012: 공유 토큰 생성 Route Handler**
  - `app/api/invoice/[id]/token/route.ts`에 POST 핸들러 구현
  - Zod로 요청 파라미터 검증
  - `generateShareToken`으로 토큰 생성 후 `updateInvoiceShareToken`로 Notion에 저장
  - 공유 URL(`${BASE_URL}/view/{token}`) 반환
  - 중복 생성 방지 및 에러 핸들링
  - **Playwright MCP로 토큰 생성 → Notion 저장 → 링크 반환 E2E 테스트 작성**

- **Task 013: 공유 링크 복사 UX**
  - 토큰 생성 후 클립보드 복사 버튼 + Sonner 토스트 피드백
  - Zustand로 복사 상태 관리 (선택)
  - 모바일 `navigator.clipboard` 대응 및 fallback 처리

### Phase 3: 클라이언트 공유 뷰 구현 (상태: 대기중)

공유 링크를 받은 클라이언트가 로그인 없이 견적서를 열람할 수 있는 공개 페이지 구성.

- **Task 014: 토큰 유효성 검증 로직**
  - `lib/notion/queryByToken.ts`에 토큰으로 Notion DB를 조회하는 함수 작성
  - 토큰 미존재/만료 시 `notFound()` 호출
  - 서버 사이드 캐싱 전략 정의 (`revalidate` 설정)

- **Task 015: 견적서 공개 뷰 페이지**
  - `app/(public)/view/[token]/page.tsx` Server Component 구현
  - 공통 견적서 뷰 컴포넌트(웹 버전) 사용
  - 발행자 정보, 클라이언트 정보, 금액, 유효기간, 비고 표시
  - PDF 다운로드 버튼 배치 (Phase 4에서 실제 연결)
  - 반응형(모바일 우선) 및 프린트 스타일 최적화

- **Task 016: 토큰 오류/낫파운드 페이지**
  - `app/(public)/view/[token]/not-found.tsx` 친화적 오류 UI
  - 홈으로 돌아가기 CTA 제공
  - 잘못된 토큰 / 삭제된 견적서 / 네트워크 오류 등 케이스 구분 메시지

### Phase 4: PDF 생성 구현 (상태: 대기중)

웹 뷰와 동일한 데이터 구조를 활용하여 클라이언트 사이드에서 PDF를 렌더링.

- **Task 017: 한국어 폰트 포함 PDF 컴포넌트**
  - `components/invoice/InvoicePdf.tsx`를 `@react-pdf/renderer`로 구현
  - Noto Sans KR 등 한국어 폰트 등록(Font.register)
  - 웹 뷰와 공유하는 `InvoiceViewModel` 데이터 구조 사용
  - 페이지 헤더/푸터, 항목 영역, 합계, 결제 정보 레이아웃

- **Task 018: PDF 다운로드 핸들러**
  - `components/invoice/DownloadPdfButton.tsx` 구현 (Client Component)
  - `dynamic(() => import(...), { ssr: false })`로 react-pdf 지연 로딩
  - `PDFDownloadLink` 또는 Blob 기반 다운로드 트리거
  - 다운로드 진행/오류 상태 Sonner 토스트로 표시
  - 파일명 규칙: `invoice-{clientName}-{date}.pdf`

- **Task 019: 견적서 뷰 컴포넌트 공용화**
  - 웹 뷰와 PDF 뷰가 동일한 `Invoice` 데이터를 소비하도록 어댑터 정리
  - 스타일 차이를 분리하기 위한 layout primitive 정비
  - 공용 포맷터(`formatCurrency`, `formatDate`)를 웹/PDF 양쪽에서 일관되게 사용

### Phase 5: UI/UX 완성 및 반응형 처리 (상태: 대기중)

시각적 일관성, 접근성, 반응형 대응을 마무리하여 사용 품질 확보.

- **Task 020: 디자인 시스템 정리**
  - shadcn/ui 토큰 기반 색상/타이포 시스템 정리
  - Badge, Card, Table 등 견적서 관련 컴포넌트 variant 정의
  - 다크모드 지원 여부 결정 및 반영

- **Task 021: 반응형 및 접근성 점검**
  - 모든 페이지 모바일/태블릿/데스크톱 뷰 점검 (sm/md/lg)
  - 키보드 네비게이션 및 포커스 스타일 확인
  - 의미론적 HTML, aria-label 보강
  - Lighthouse 접근성 90+ 목표

- **Task 022: 에러/로딩 상태 고도화**
  - Skeleton 컴포넌트로 목록/상세 로딩 경험 개선
  - 서버 에러 전용 `error.tsx` 구성
  - Notion API rate limit 대응 메시지

### Phase 6: 출시 준비 (상태: 대기중)

Vercel 배포 및 최종 검증 단계.

- **Task 023: Vercel 프로젝트 설정 및 배포 파이프라인**
  - Vercel 프로젝트 생성 및 GitHub 연동
  - Production/Preview 환경변수 등록 (`NOTION_API_KEY`, `NOTION_DATABASE_ID`, `NEXT_PUBLIC_BASE_URL`)
  - 도메인 연결(선택) 및 HTTPS 확인
  - Edge/Node 런타임 확인 (Notion SDK는 Node 런타임 필요)

- **Task 024: 최종 통합 테스트 (Playwright MCP)**
  - 이메일 입력 → 목록 조회 → 상세 → 토큰 생성 → 공유 링크 열람 → PDF 다운로드까지 전체 플로우 E2E 테스트
  - 잘못된 이메일/토큰 등 에러 케이스 검증
  - 모바일 뷰포트 시나리오 검증
  - **Notion API 연동 및 토큰 저장 실제 데이터 기반 테스트 체크리스트 작성**

- **Task 025: 출시 체크리스트 점검 및 문서화**
  - PRD 출시 체크리스트 전체 항목 확인
  - README에 실행/배포/환경변수 가이드 정리
  - 알려진 이슈 및 제한사항 문서화 (`docs/KNOWN_ISSUES.md`)
  - 개인정보 및 공유 정책 문구 추가

### Phase 7: Post-MVP 향후 기능 (상태: 계획)

MVP 출시 이후 확장 예정인 기능 목록. 각 항목은 개별 Task 분해 및 우선순위 재평가 후 착수.

- **Task 101: 이메일 OTP 인증 기반 발행자 로그인**
  - 현재 이메일 입력 기반 조회를 OTP 인증으로 보안 강화
  - 세션/쿠키 전략 결정

- **Task 102: 공유 링크 만료일 설정**
  - 링크 생성 시 만료일 지정 UI
  - 토큰 조회 시 만료 검증 로직

- **Task 103: 발행자 프로필 및 회사 로고 업로드**
  - 로고/회사 정보 저장소 설계
  - 웹/PDF 양쪽에 브랜딩 반영

- **Task 104: 견적서 템플릿 커스터마이징**
  - 색상/폰트/레이아웃 선택 옵션
  - 템플릿 프리셋 제공

- **Task 105: 열람 알림**
  - 공유 링크 열람 시 발행자에게 이메일/웹훅 알림
  - 열람 로그 수집 구조 설계

- **Task 106: 다국어 지원**
  - `next-intl` 등 도입 검토
  - 한국어/영어 초기 지원

- **Task 107: 견적서 항목(line item) 테이블**
  - Notion relation/DB 연동으로 항목별 수량/단가/합계 관리
  - 웹/PDF 뷰에 항목 테이블 렌더링
