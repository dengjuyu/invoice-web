# Task 001: Notion Integration 및 데이터베이스 준비

**상태:** 대기중  
**Phase:** Phase 0 — 프로젝트 초기 설정  
**담당:** 사용자 직접 수행 (Notion 외부 서비스 작업)

---

## 수락 기준

- Notion Integration Token이 발급되어 있다
- 견적서 Notion 데이터베이스가 생성되고 모든 필수 프로퍼티가 정의되어 있다
- `공유_토큰` 프로퍼티 (rich_text 타입)가 DB에 추가되어 있다
- Integration이 해당 DB에 연결되어 있다
- 테스트용 샘플 견적서 3~5건이 등록되어 있다
- `.env.local`에 실제 값 입력 후 `npm run smoke-test` 성공

---

## 구현 단계

### Step 1: Notion Integration 생성

1. [notion.so/my-integrations](https://www.notion.so/my-integrations) 접속
2. **새 Integration 만들기** 클릭
3. 이름 입력 (예: `InvoiceShare`)
4. 연결할 워크스페이스 선택
5. **제출** 클릭
6. 생성된 **Internal Integration Token** (`secret_xxx...`) 복사 → `.env.local`의 `NOTION_API_KEY`에 입력

---

### Step 2: 견적서 Notion 데이터베이스 생성

Notion에서 새 데이터베이스(Full page 또는 Inline) 생성 후 아래 프로퍼티를 추가합니다.

> 상세 스키마는 [README.md — Notion DB 설정](../README.md#notion-db-설정) 참조

| 프로퍼티명 | 타입 | 비고 |
|-----------|------|------|
| 제목 | title | 견적서 번호 (예: INV-2026-001) |
| 거래처명 | rich_text | 클라이언트 회사명 |
| 거래처_이메일 | email | 클라이언트 이메일 |
| 발행일 | date | ISO 8601 |
| 납기일 | date | ISO 8601 |
| 금액 | number | 공급가액 (숫자) |
| 세금 | number | 부가세 (숫자) |
| 합계금액 | number | 공급가액 + 부가세 |
| 상태 | select | 옵션: draft / sent / paid / overdue / cancelled |
| 통화 | select | 옵션: KRW / USD / EUR |
| 메모 | rich_text | 추가 안내 문구 |
| 생성자_이메일 | email | 발행자(사용자) 이메일 |
| 공유_토큰 | rich_text | UUID v4 — 공유 링크 토큰 저장용 |

> **주의:** 프로퍼티명은 한국어 그대로 사용. `lib/notion/parser.ts` 구현 시 이 프로퍼티명을 기준으로 파싱합니다.

---

### Step 3: Integration을 데이터베이스에 연결

1. 생성한 Notion DB 페이지 열기
2. 우상단 `...` (더보기) 클릭
3. **연결 추가(Connections)** → 생성한 Integration 선택
4. 연결 확인

---

### Step 4: 데이터베이스 ID 복사

1. 연결된 DB 페이지 URL 확인
   - 형식: `https://www.notion.so/{workspace}/{DATABASE_ID}?v=...`
   - 32자리 UUID 형태 (하이픈 포함/미포함 모두 가능)
2. Database ID 복사 → `.env.local`의 `NOTION_DATABASE_ID`에 입력

---

### Step 5: 샘플 견적서 3~5건 등록

다양한 상태와 통화를 포함하여 테스트 데이터를 등록합니다:

| 견적서 번호 | 거래처명 | 상태 | 통화 | 합계금액 |
|------------|---------|------|------|---------|
| INV-2026-001 | 주식회사 테스트 | sent | KRW | 1100000 |
| INV-2026-002 | ACME Corp | paid | USD | 500 |
| INV-2026-003 | 홍길동 디자인 | draft | KRW | 330000 |
| INV-2026-004 | Sample GmbH | overdue | EUR | 1200 |
| INV-2026-005 | 프리랜서 김개발 | cancelled | KRW | 550000 |

- `생성자_이메일`은 모두 동일한 이메일로 설정 (smoke test 및 목록 조회 테스트용)
- `공유_토큰`은 비워두기 (API를 통해 생성 예정)

---

### Step 6: .env.local 설정

```bash
# 프로젝트 루트에서 실행
cp .env.local.example .env.local
```

`.env.local` 파일을 열어 실제 값 입력:

```env
NOTION_API_KEY=secret_xxxxxxxxxxxxxxxx
NOTION_DATABASE_ID=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

---

### Step 7: 연결 검증

Task 002 완료 후 아래 명령어로 연결 확인:

```bash
npm run smoke-test
```

성공 시 출력 예시:
```
연결 성공. 견적서 수: 5
페이지 ID: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
...
```

---

## 진행 상황

- [ ] Step 1: Notion Integration 생성 및 Token 발급
- [ ] Step 2: 견적서 DB 생성 및 프로퍼티 정의
- [ ] Step 3: Integration을 DB에 연결
- [ ] Step 4: .env.local에 NOTION_API_KEY, NOTION_DATABASE_ID 입력
- [ ] Step 5: 샘플 견적서 3~5건 등록
- [ ] Step 6: npm run smoke-test 성공 확인