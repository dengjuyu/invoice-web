# InvoiceShare

Notion에서 관리하는 견적서를 별도 솔루션 없이 클라이언트에게 웹 링크로 공유하고 PDF로 전달할 수 있는 MVP 서비스입니다.

## 프로젝트 개요

**목적**: 프리랜서와 소규모 사업자가 Notion을 단일 진실 공급원(Single Source of Truth)으로 활용하여, 고유한 공유 링크 생성만으로 클라이언트가 브라우저에서 즉시 견적서를 확인하고 PDF로 저장할 수 있게 합니다.

**사용자**:
- 발행자: Notion을 업무 도구로 활용하는 1인 프리랜서 및 소규모 사업자
- 클라이언트: 고객사 담당자 (로그인 불필요)

## 주요 페이지

| 경로 | 설명 | 접근 권한 |
|------|------|---------|
| `/` | 대시보드 — 발행자 이메일 입력 진입점 | 공개 |
| `/invoices?email=xxx` | 견적서 목록 — Notion DB 조회, 공유 링크 관리 | 이메일 파라미터 필요 |
| `/invoices/[id]` | 견적서 미리보기 — 발행자용 클라이언트 뷰 확인 | 이메일 파라미터 필요 |
| `/view/[token]` | 견적서 뷰 — 클라이언트용 공개 페이지, PDF 다운로드 | 토큰 기반 공개 |

## 핵심 기능

- **Notion 견적서 조회** (F001): 발행자 이메일 기준으로 Notion DB 필터링
- **공유 토큰 생성** (F002): UUID v4 기반 고유 공유 링크 생성 후 Notion에 저장
- **견적서 웹 뷰 렌더링** (F003): 공급자/수신자/금액/날짜/상태/메모 표시
- **PDF 다운로드** (F004): `@react-pdf/renderer` 클라이언트 사이드 PDF 생성
- **공유 링크 복사** (F005): 클립보드 복사 + 토스트 알림

## 기술 스택

| 분류 | 기술 |
|------|------|
| 프레임워크 | Next.js 16 (App Router), React 19 |
| 언어 | TypeScript 5.x |
| 스타일링 | Tailwind CSS v4, shadcn/ui |
| 아이콘 | Lucide React |
| 폼 & 검증 | React Hook Form + Zod |
| 상태 관리 | Zustand |
| Notion 연동 | @notionhq/client (서버 사이드 전용) |
| PDF 생성 | @react-pdf/renderer (클라이언트 사이드, dynamic import) |
| 알림 | Sonner (toast) |
| 배포 | Vercel |

## 시작하기

```bash
# 1. 의존성 설치
npm install

# 2. 환경 변수 설정
cp .env.local.example .env.local
# .env.local 파일을 열어 Notion API 키와 데이터베이스 ID 입력

# 3. 개발 서버 실행
npm run dev

# 4. 빌드
npm run build
```

## 환경 변수

`.env.local.example` 파일을 참고하여 `.env.local`을 생성합니다.

| 변수 | 설명 |
|------|------|
| `NOTION_API_KEY` | Notion Integration API 키 |
| `NOTION_DATABASE_ID` | 견적서 Notion 데이터베이스 ID |
| `NEXT_PUBLIC_BASE_URL` | 서비스 배포 URL (공유 링크 생성 시 사용) |

## Notion DB 설정

Notion 데이터베이스에 다음 프로퍼티가 필요합니다:

| 프로퍼티명 | 타입 | 비고 |
|-----------|------|------|
| 제목 | title | 견적서 번호 (INV-2026-001) |
| 거래처명 | rich_text | |
| 거래처_이메일 | email | |
| 발행일 | date | |
| 납기일 | date | |
| 금액 | number | 공급가액 |
| 세금 | number | 부가세 |
| 합계금액 | number | |
| 상태 | select | draft/sent/paid/overdue/cancelled |
| 통화 | select | KRW/USD/EUR |
| 메모 | rich_text | |
| 생성자_이메일 | email | 발행자 이메일 |
| 공유_토큰 | rich_text | UUID v4 (MVP 추가 항목) |

## 개발 상태

- [x] 기본 프로젝트 구조 설정
- [x] 라우트 구조 (홈, 목록, 뷰, API)
- [x] 이메일 입력 폼 (React Hook Form + Zod)
- [ ] Notion API 클라이언트 초기화
- [ ] Notion 응답 데이터 파서 (Invoice 타입 변환)
- [ ] 견적서 목록 페이지 구현
- [ ] 공유 토큰 생성 API 완성
- [ ] 견적서 웹 뷰 컴포넌트
- [ ] PDF 컴포넌트 (한국어 폰트 포함)
- [ ] PDF 다운로드 핸들러

## 문서

- [PRD 문서](./docs/PRD.md) — 상세 요구사항 및 설계
- [개발 가이드](./CLAUDE.md) — 개발 지침