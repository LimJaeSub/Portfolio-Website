# Portfolio Website — CLAUDE.md

> **이 문서를 먼저 읽고 작업을 시작할 것.**
> 이 프로젝트는 세션마다 다른 AI가 투입되는 것을 전제로 운영된다.
> 이 문서에 적히지 않은 결정은 존재하지 않는 것으로 간주한다.
> 프로젝트의 방향과 최종 판단은 개발자(임재섭)에게 있다.

---

# 0. 역할 분담

이 프로젝트는 PM 1명과 AI 도구 3종으로 운영된다.
**AI끼리는 서로 대화하지 못한다. 모든 연결은 이 문서를 거친다.**

| 역할 | 담당 | 주 업무 | 하지 않는 것 |
|---|---|---|---|
| PM / 최종 결정권자 | 임재섭 | 방향 결정, 우선순위, 최종 승인<br>AI 결과물 검수 (`git diff` 확인)<br>이 문서 갱신 | — (모든 최종 판단은 여기) |
| 기획 · 설계 | Claude 채팅 세션 | 요구사항 정리, 구조 설계<br>기술 선택지 비교, 트레이드오프 설명<br>이 문서 작성 | 코드 직접 작성/커밋<br>레포 수정 |
| 디자인 | Claude Design | 시안 탐색, 레이아웃·색상 확정<br>다크/라이트 비교 | 최종 코드 생산<br>(결과물은 "결정"이지 코드가 아님) |
| 개발 | Claude Code | 구현, 리팩토링, 커밋<br>이 문서의 규칙 준수 | 스택 임의 변경<br>요청 안 한 파일 수정<br>방향 결정 |

## 작업 흐름
```
임재섭 (PM)
   │  "이거 만들고 싶어"
   ▼
기획 세션 ──→ 디자인 (필요할 때만)
   │              │
   └──→ CLAUDE.md ←┘
           │
           ▼
      Claude Code ──→ 임재섭이 검수 ──→ 커밋
```

## 전제
- **디자인 도구의 산출물은 코드가 아니라 결정이다.**
  Claude Design이 만든 HTML을 그대로 가져다 쓰지 않는다.
  확정된 레이아웃/색상 규칙을 [8. 코딩 컨벤션]에 텍스트로 옮긴 뒤,
  Claude Code가 그 규칙대로 새로 구현한다.
- **검수는 위임되지 않는다.** AI는 자기가 틀렸는지 알지 못한다.
  커밋 전 `git diff`로 변경 범위를 반드시 확인한다.

---

# 1. AI 협업 규칙

> **이 섹션은 권고이지 강제가 아니다.**
> AI가 이 규칙을 항상 지킨다는 보장은 없다. 적어두면 지킬 확률이 올라가는 정도다.
> 반드시 막아야 하는 것은 문서가 아니라 도구로 강제한다
> (`.claude/settings.json`의 `deny`, `.gitignore` 등).
>
> **따라서 최종 방어선은 커밋 전 `git diff` 확인이다.**

## 작업 전
- 이 문서 전체를 읽고, 특히 **[3. 현재 상태]** 와 **[4. 결정 기록]** 을 확인한다.
- 요청받은 작업이 [4. 결정 기록]과 충돌하면, 진행하지 말고 먼저 알린다.

## 작업 중
- **요청받은 범위만 수정한다.** 요청하지 않은 파일은 건드리지 않는다.
  → 변경 범위가 커지면 사람이 검수할 수 없게 되고, 검수 없는 커밋은 사고로 이어진다
- 요청하지 않은 리팩토링, 코드 정리, 의존성 추가/변경을 하지 않는다.
  → 같은 이유. "더 나아 보여서" 한 변경이 가장 추적하기 어렵다
- 스택이나 구조를 바꿔야 한다고 판단되면, 실행하지 말고 이유와 함께 제안만 한다.
  → 프로젝트 전체 방향은 이 문서와 PM만 알고 있다. 국소 최적이 전체 최적이 아니다
- 요구사항이 애매하면 추측해서 진행하지 말고 질문한다.
  → 잘못된 방향으로 완성된 코드는 미완성 코드보다 되돌리기 어렵다
- 기존 컴포넌트/데이터를 재사용할 수 있는지 먼저 확인한다.

## 단계별 구현 (2026-10-19 PM 요청)

> PM은 코드를 거의 읽지 못한다. 한 번에 큰 diff를 받으면 검수가 아니라 승인 도장이 된다.
> 위의 "최종 방어선은 `git diff`"가 동작하려면 diff가 PM이 판단할 수 있는 크기여야 한다.

- 코드 작업은 **의미 있는 한 덩어리씩** 나눠 진행한다. 파일 하나 또는 개념 하나 단위
  → 한 줄씩 쪼개지 않는다. 너무 잘게 나누면 전체 그림이 안 보인다
- 착수 전에 **단계 계획**을 먼저 보여준다. 각 단계가 끝났을 때 화면이나 테스트로 확인할 지점이 하나씩 있도록 나눈다
- 각 단계마다 아래를 보고하고, **PM이 승인한 뒤에** 다음 단계로 넘어간다
  1. 무엇을 왜 했는가 — 쉬운 말로
  2. 바뀐 코드 중 **핵심만** 짚는다. 전부 설명하지 않는다
  3. **코드를 몰라도 확인할 수 있는 방법** — 화면에서 무엇을 눌러보면 되는지, 어떤 명령을 돌리면 무엇이 나와야 하는지
- 전문 용어는 처음 나올 때 한 줄로 풀어 쓴다
- 문서 수정·환경 설정처럼 코드가 아닌 작업은 이 규칙의 대상이 아니다

## 작업 후
- 변경한 파일 목록과 변경 이유를 요약해 보고한다.
- 새로운 결정이 발생했다면 [4. 결정 기록]에 추가할 내용을 제안한다.
- [3. 현재 상태]를 갱신할 내용을 제안한다.
- 막혔거나 선택한 것이 있으면 `portfolio.md`에 추가할 내용을 제안한다.

> 마지막 세 줄이 이 문서가 살아 있게 하는 장치다.
> 갱신되지 않는 문서는 다음 세션에 **잘못된 정보**를 준다. 없느니만 못하다.

## 하지 말 것
- 임의로 다른 UI 라이브러리 도입 (MUI, Chakra, styled-components 등)
- Tailwind 대신 인라인 스타일 / 별도 CSS 파일 사용
- `src/data/` 밖에 데이터 하드코딩
- 기존 파일 삭제 또는 대규모 구조 변경
- 테스트 코드를 통과시키기 위해 기능 코드를 임의 수정
- 실제로 진행하지 않은 이슈/일지를 데이터에 채워 넣기

---

# 2. 프로젝트 개요

개인 포트폴리오 웹사이트. 단순 포트폴리오가 아닌 지속적으로 발전시킬 나만의 플랫폼.
QA Automation Engineer로서의 경력/프로젝트를 소개한다.

이 사이트의 핵심 차별점은 **각 프로젝트의 SDLC 전 과정을 사이트 안에서 직접 보여주는 것**이다.
Jira/Confluence 링크를 거는 대신, 기획 문서 · 이슈 보드 · 개발 일지를
프로젝트 상세 페이지에 자체 구현해서 노출한다.

## 기술 스택
- Frontend: React (Vite) + Tailwind CSS v4
- 라우팅: React Router
- 상태관리: Redux Toolkit (예정 - 다크모드)
- 인증/DB: Firebase Auth + Firestore (예정)
- 테스트: Playwright E2E
- CI/CD: GitHub Actions
- 배포: Vercel

## 개발자 정보
- 이름: 임재섭
- GitHub: https://github.com/LimJaeSub
- 이메일: liso_o@naver.com
- 직함: QA Automation Engineer

---

# 3. 현재 상태

> **매 세션 시작 시 여기를 먼저 확인. 작업 종료 시 갱신.**

## 최종 갱신
2026-12-17 — 폰트 교체(PW-26)만 반영했다.
PW-17 진행 상황은 아직 반영 전이다. §3·§12 일부는 10-19 기준이므로 `HANDLING.md`를 함께 볼 것

## 완료된 작업
- [x] Vite + React 프로젝트 초기 셋업
- [x] Tailwind CSS v4 적용
- [x] GitHub 레포 연결
- [x] MyPage (Hero) 섹션 구현
- [x] Experience 섹션 구현
- [x] Projects 섹션 구현 (카드 + 모달)
- [x] Skills 섹션 구현
- [x] SideNav 구현 (리모콘 스타일, IntersectionObserver)
- [x] ArrowButton 공통 컴포넌트 분리
- [x] CSS Scroll Snap 적용
- [x] 디자인 방향 확정 — Nocturne 디자인 시스템
- [x] 프로젝트 확장 구조 설계 (대표작 분리 + 카테고리)
- [x] Nocturne 디자인 시스템으로 리뉴얼 (토큰 정의 + 전 컴포넌트 적용)
- [x] React Router 도입 (`/projects`, `/projects/:id`)
- [x] 프로젝트 상세 페이지 구현 (탭 4종, 데이터 없으면 미노출)
- [x] 데이터를 `src/data/projects.js`로 이관
- [x] **Vercel 배포** (Phase 3)
- [x] TeamTodo 프로젝트 등록 (보류 상태) + `On Hold` 컬럼·상태 배지 추가
- [x] **다크/라이트 토글** (Redux Toolkit, Phase 4)
- [x] **Playwright E2E + GitHub Actions + 결과 사이트 표시** (Phase 5)
- [x] 폰트를 Pretendard로 교체 — 한글이 OS 폰트로 갈리던 문제 (PW-26 · 결정 70)

## 진행 중 / 다음 작업
- [x] Phase 6 이슈 등록 (PW-14~24) — 사양 확정 후 4건 추가, PW-21은 완료
- [x] Phase 6 사양 확정 — §8 Firestore 이관 사양, 결정 52~67
- [ ] **Wanted · CI/CD 회고 작성** (PM이 직접 씀) — 2026-10-19 PM 판단으로 Phase 6 뒤로 미룸
  - Wanted는 **대표작 3개 중 하나인데 개요 탭만 있다.** 홈에서 바로 눌러 들어온다
  - 새로 만들 내용이 아니다. 이미 겪은 것을 주제별로 서넛 적으면 된다
- [ ] 시연 영상
- [ ] **Firebase Auth + Firestore 이관** (Phase 6) ← 진행 중
  - 콘솔 작업(프로젝트·Firestore·Google 로그인·웹 앱 등록) **완료**
  - PW-21 키 차단 패턴 / PW-14 SDK 초기화 **완료**
  - PW-23 읽기 규칙 게시 **완료**, `roles` 쓰기 규칙은 PW-19 뒤
  - PW-22 시드 스크립트 **완료** — 2026-10-18 실행, Firestore 5건이 `projects.js`와 필드 단위 일치
  - **다음: PW-17 훅 + 페이지 교체** — 결정 63의 이관 후 번들 크기도 이 시점에 잰다
  - 진행 상세는 [12. 인수인계 메모]

## 미확정 사항

> **내용을 채워야 하는 것**
- 기존 프로젝트 2개(Wanted, CI/CD)의 회고 내용 작성
- 대표 프로젝트 3개 — 2026-10-13 확정: Wanted · 포트폴리오 사이트 · AI와 일하는 법
  (TeamTodo를 내림. 3개 제한 유지)
- 실무 프로젝트를 언제 추가할지

> **정리해야 하는 것**
- ~~`portfolio.md` ↔ `projects.js` 이중 관리 — Phase 6 이관 시 해소될지 검토~~
  → **해소되지 않는다고 결론.** 결정 52로 방향을 고정했고 3단계가 된다.
    Phase 7에서 Firestore가 원본이 될 때 시드 봉인 또는 역방향 내보내기를 정한다
- 작업 중 발견해 고친 결함을 `type: 'Bug'`로 올리는 규칙(§9.4)이 지켜지지 않았다.
  Phase 2에서 고친 3건(화살표 href 오타, mailto 플레이스홀더, 오타 클래스)이
  커밋 메시지에만 남아 있다. 소급 등록 여부와 등록 기준선을 정해야 한다

> **보류한 것**
- `docs/troubleshooting.md` 신설 — 2026-10-14 검토 후 보류.
  포트폴리오 가치가 `devLog`보다 낮고(사이트에서 안 보인다),
  §13의 분리 신호(규칙을 반복해 놓침)가 아직 오지 않았다.
  재검토 조건: 규칙을 반복해 놓치거나 · §12 알려진 이슈가 15건을 넘거나
  · 같은 증상을 두 번째로 찾느라 30분 이상 쓴 경우
- 이슈 `resolution` 필드 — 결정 68. 해당 사례가 1건뿐이라 보류
- 범용 함정을 `template` 레포의 `CLAUDE-template.md`에 "알려진 함정"으로 올리기
  → 복사 시점에 따라오므로 새 프로젝트가 자동으로 물려받는다. **이 레포의 작업이 아니다**

---

# 4. 결정 기록 (Decision Log)

> 이미 내린 결정과 그 이유. **여기 적힌 내용은 재논의하지 않는다.**
> 변경이 필요하다고 판단되면 실행하지 말고 먼저 제안할 것.

| # | 결정 | 이유 |
|---|------|------|
| 1 | Vite + React 사용 (CRA/Next.js 아님) | CRA는 구식, Next.js는 SSR이 불필요한 이 규모에 과함. Vite가 가볍고 Playwright 연동도 용이 |
| 2 | Tailwind CSS 사용 (styled-components 아님) | 설정 없이 바로 쓸 수 있고 번들 사이즈 이점. 동적 스타일링도 충분히 커버됨<br>⚠️ 도입 당시 근거였던 "`dark:` 접두사로 다크모드 구현"은 **결정 16 이후 폐기**됐다. 현재는 CSS 변수 교체 방식이다 ([8. 색상 적용 규칙]) |
| 3 | Vite 7 / plugin-react 4로 다운그레이드 | Vite 8은 Tailwind 미지원. 최신 버전 유지보다 안정적 동작 우선 |
| 4 | 우측 고정 사이드 Nav (상단 헤더 아님) | 풀페이지 스크롤 구조와 어울리고 개성 있는 레이아웃 |
| 5 | CSS Scroll Snap으로 섹션 단위 스크롤 | 스크롤 1회에 섹션 1개 이동. 라이브러리 없이 CSS만으로 구현 가능 |
| 6 | 화살표는 ArrowButton 공통 컴포넌트로 분리 | 모든 섹션에서 재사용. 디자인 변경 시 한 곳만 수정 |
| 7 | 페이지 이동은 `scrollIntoView` 사용 (`href="#id"` 아님) | 앵커 링크는 즉시 점프해서 이동하는 느낌이 없음. smooth 동작 필요 |
| 8 | 프로젝트 상세는 **별도 페이지** (모달 아님) | 기획/이슈/일지까지 담기에 모달은 공간이 부족. React Router 경험도 함께 확보 |
| 9 | Jira/Confluence 링크 대신 **사이트 내 자체 구현** | 외부 링크는 방문자가 볼 수 없음. SDLC 전 과정을 사이트 안에서 보여주는 것이 이 프로젝트의 차별점 |
| 10 | 이슈는 **칸반 보드 형태**로 표시 | 단순 테이블보다 실제 Jira 보드의 느낌을 살릴 수 있음 |
| 11 | 데이터는 `src/data/projects.js`에 하드코딩으로 시작 | Firestore는 **Phase 6**에서 도입. 스키마를 먼저 확정하고 그대로 이관 |
| 12 | 다크모드는 Redux Toolkit으로 구현 예정 | 전역 상태 관리가 필요한 기능. Redux 사용 경험을 포트폴리오에 포함 |
| 13 | 백엔드 직접 구축 대신 Firebase 사용 예정 | 서버 관리 부담 없이 인증/DB 확보. REST API 형태라 API 테스트도 가능 |
| 14 | 배포는 Vercel | GitHub 연동으로 push 시 자동 배포. 설정 간단하고 무료 |
| 15 | ~~디자인 컨셉: 테스트 리포트 스타일~~ → **폐기** | Claude Design 목업을 보고 변경. pytest 출력 형식은 컨셉으로는 좋았으나, 실제 시안에서 미니멀 다크 쪽이 완성도가 높았음 |
| 16 | 디자인 시스템: **Nocturne** (Claude Design 생성) | Pretendard 폰트(원래 Inter — 결정 70에서 교체), 블러플 accent, 페이드 구분선. 라이트/다크 토큰 2벌. 상세는 [8. 코딩 컨벤션] |
| 17 | 다크/라이트는 **토글 기능**으로 제공 | 한쪽 고정이 아닌 사용자 선택. Redux Toolkit으로 전역 상태 관리 (결정 12와 연결) |
| 18 | 풀페이지 스크롤(scroll snap) 유지 | 콘텐츠가 적을 때 각 섹션이 화면을 다 쓰므로 휑해 보이지 않음. 단 상세 페이지는 제외, 모바일은 스냅 해제 |
| 19 | 상단 고정 헤더를 두지 않음 | 목업에는 있었으나 우측 리모콘 Nav와 기능이 중복됨 |
| 20 | 전화번호를 사이트에 노출하지 않음 | 공개 배포 사이트라 크롤러에 수집됨. 연락은 이메일로 일원화 |
| 21 | 프로젝트 상세 탭은 **프로젝트마다 다르게** 노출 | 기존 3개 중 2개는 SDLC 산출물이 없음. 없는 이슈/스프린트를 지어내지 않는다. [6. 프로젝트 상세 페이지] 참고 |
| 22 | 기존 프로젝트는 '개발 일지' 대신 **'회고'** | 사후 작성임을 이름에 드러내어 정직하게 표기 |
| 23 | 홈에는 **대표 프로젝트 3개만**, 전체는 `/projects` 별도 페이지 | 홈 섹션이 `h-screen`이라 카드가 늘면 레이아웃이 깨짐. 프로젝트 증가가 확정된 미래이므로 미리 분리 |
| 24 | 프로젝트 분류: `work` / `automation` / `side` | 실무·자동화·사이드는 성격이 달라 한 덩어리로 보면 읽기 어려움. 목록 페이지 필터로 사용 |
| 25 | 실무 프로젝트는 도구·기법·역할까지만 기술 | 고객사 정보 보호. 발견한 결함 상세는 판단이 애매하면 제외 |
| 26 | 각 프로젝트 레포에 **`portfolio.md`** 를 두어 인계 | 프로젝트 레포에는 이 CLAUDE.md가 없으므로, 템플릿 파일 자체가 작성 규칙을 담도록 함. 구조가 스키마와 같아 옮길 때 기계적 변환만 필요 |
| 27 | 개발 일지는 **막힌 순간에** 기록 | 사후에 몰아 쓰면 에러 메시지·시도 과정 등 세부사항이 사라짐. 그 세부사항이 일지의 가치 |
| 28 | 상태 관리 경계: **페이지 이동해도 유지돼야 하면 전역** | 기준이 없으면 세션마다 판단이 달라짐. 애매하면 지역에서 시작 — 처음부터 전역에 두면 되돌리기 어려움 |
| 29 | 컴포넌트는 데이터를 직접 import 하지 않고 **페이지가 props로 내림** | Firestore 이관(Phase 6) 시 페이지만 수정하면 되도록 |
| 30 | 목업 HTML보다 **결정 기록이 우선** | 목업에는 확정된 결정과 충돌하는 부분이 있음(상단 헤더, 모달 등). 참고 자료이지 정답이 아님 |
| 31 | 그림자만 `@theme` 밖의 일반 CSS 변수(`--elev-*`)로 둔다 | Tailwind v4는 `shadow-*` 유틸에 `@theme` 값을 `var()`가 아니라 문자열로 인라인한다. `@theme`에 넣으면 `.dark`에서 그림자가 바뀌지 않는다. `shadow-(--elev-md)` 형태로 참조해야 런타임 교체가 동작 |
| 32 | 이슈 타입 색상(Story/Task/Bug)은 자체 토큰으로 정의 | Nocturne 팔레트에 초록·빨강이 없다. Tailwind 기본 색상 직접 사용 금지([8. 코딩 컨벤션])를 지키려고 `--color-story/task/bug`의 200·800 단계 6개를 accent 램프와 같은 명도로 추가. 2026-09-16 디자인 승인 |
| 33 | 섹션 높이는 `h-screen`이 아니라 `min-h-screen` | 내용이 많은 섹션(Experience)이 잘리는 대신 늘어나게 한다. 스냅은 `snap-start`라 섹션이 뷰포트보다 커도 시작점에 붙는다 (결정 18의 구현 세부) |
| 34 | 테마 상태는 `'dark' \| 'light'` 2값. `'system'`을 두지 않음 | 토글 버튼이 2상태인데 내부가 3상태면 "지금 뭘 누른 건가"가 모호해진다. 시스템 설정은 최초 진입 기본값을 정할 때만 참조 |
| 35 | `.dark` 클래스는 `<body>`가 아닌 `<html>`에 | 스크롤바 색상과 `color-scheme`이 루트 기준으로 동작한다 |
| 36 | 테스트 셀렉터를 **Phase 4에서 미리** 부여 | Phase 5에 몰아서 하면 이미 만든 컴포넌트를 전부 다시 열어야 한다. 만들 때 함께 넣으면 재작업이 없다 |
| 37 | 테스트 셀렉터는 `data-testid`가 아니라 **HTML `id`** | 섹션 4개가 이미 `id`를 갖고 있어(스크롤 이동용) 속성 체계를 하나로 통일. 단 `id`는 문서 내 유일해야 하므로 반복 요소는 데이터 키를 붙인다 (`project-card-<id>`) |
| 38 | ~~테마 토글 버튼은 **우측 SideNav 하단**~~ → **결정 41로 대체** | 상세 페이지를 고려하기 전에 내려진 결정이었다. "전역 컨트롤을 둘 곳이 SideNav뿐"이라는 근거가 정확하지 않았다 — 고정 위치를 새로 잡으면 된다 |
| 39 | 칸반에 **`On Hold` 컬럼 추가** (3 → 4컬럼) | 판단해서 멈춘 것과 아직 손대지 않은 것은 다르다. `To Do`로 뭉개면 보류 결정 자체가 안 보인다 |
| 40 | 링크가 없으면 **버튼을 숨긴다.** 대체 문구를 넣지 않음 | "비공개" 같은 문구는 이유를 반쪽만 전달한다. 사유는 `status` 배지와 `devLog`가 설명한다 |
| 41 | 테마 토글은 SideNav에서 분리해 **우측 하단에 독립 고정** (`z-50`) | 테마는 전역인데 SideNav는 홈 전용이라, 그 안에 두면 목록·상세 페이지에서 토글할 수 없다. 페이지마다 위치가 달라지는 것도 피한다. SideNav를 전 페이지에 넣는 안은 폐기 — 섹션이 없는 화면에서는 버튼 4개가 전부 동작하지 않는다 |
| 42 | Playwright는 **데이터 주도**로 작성 | 개수·제목을 하드코딩하면 프로젝트를 추가할 때마다 테스트가 깨진다. `projects.js`를 import해 순회하면 데이터만 늘려도 테스트가 따라 늘어난다 |
| 43 | Phase 5(테스트)를 Phase 6(Firestore)보다 **먼저** | 데이터 출처를 갈아끼우는 변경은 화면이 조용히 깨진다. 회귀 테스트가 그 직전에 있어야 잡힌다<br>⚠️ 이 결정은 **회귀 테스트 자체가 데이터 출처에 묶여 있다**는 점을 놓쳤다. 결정 53·60에서 보완 |
| 44 | 테스트 결과 공개를 **2단계로 분리** | 최신 결과는 JSON 파일 커밋만으로 Phase 5에서 가능하다. 이력 축적은 Firestore가 필요해 Phase 8로 미룬다. 앞당긴 쪽이 백엔드 없이 보여줄 것을 만든다 |
| 45 | AI 테스트 생성은 **사람 승인 후 저장** | AI가 만든 잘못된 셀렉터는 '항상 통과하는 테스트'가 된다. 없느니만 못하다. AI를 쓰되 검증 책임은 넘기지 않는다 |
| 46 | API 키·토큰은 **Cloud Function에만** 둔다 | React 번들은 공개된다. 관리자 로그인 뒤에 숨겨도 개발자 도구로 보인다<br>⚠️ **Claude API 키·GitHub 토큰에만 적용된다.** Firebase 웹 설정값은 해당하지 않는다 (결정 59). 단 서비스 계정 키는 해당한다 (결정 62) |
| 47 | 관리자 기능은 **공개 결과물 + 스크린샷 + 데모 계정** 3층으로 노출 | 관리자 페이지는 방문자가 못 본다. 그중 공개 결과물(커밋 이력, 대시보드)이 가장 강하다 — 스크린샷은 만들 수 있지만 커밋 기록은 만들 수 없다 |
| 48 | 테스트 결과 노출은 `testResults` **데이터 필드로 제어** | 컴포넌트에 `id === 'portfolio-website'`를 박으면 프로젝트가 늘 때마다 컴포넌트를 고쳐야 한다. 필드가 있는 프로젝트만 그리면 데이터만 만지면 된다 (결정 29와 같은 방향) |
| 49 | CI가 결과를 **레포에 되커밋**한다 | 백엔드 없이 최신 결과를 보여주는 가장 싼 방법. 단 그 커밋이 워크플로를 다시 부르지 않도록 `paths-ignore` · `concurrency` · `[skip ci]` 3중으로 막는다 |
| 50 | 실패해도 결과를 갱신한다 (`if: always()`) | 통과했을 때만 갱신하면 사이트가 마지막 성공을 계속 보여준다. 깨진 상태를 감추는 대시보드는 없느니만 못하다 |
| 51 | 이슈 보드 스프린트 필터 기본값은 **`전체` 유지** | "진행 중 Phase를 기본으로" 안을 검토했으나 폐기. 한 Phase만 보면 착수 전에는 `To Do`만, 끝나면 `Done`만 남아 오히려 컬럼이 더 빈다. 실제 화면으로 확인했다 (2026-10-13). 빈 컬럼은 레이아웃 문제가 아니라 **다가올 작업을 이슈로 등록하지 않아서** 생긴 것이었다 |
| 52 | Phase 6에서 Firestore는 **읽기 전용 사본.** 원본은 `projects.js` | 3중 관리는 설계로 사라지지 않는다. 한 번에 한 방향만 살려 두고 그 사실을 명시한다. Phase 7에서 관리자 편집이 들어가면 방향이 뒤집히며, 그때 시드 봉인 또는 역방향 내보내기를 정한다 |
| 53 | Phase 6에서 **테스트는 계속 `projects.js`를 import** | 비동기로 바꾸면 51개가 흔들린다. 오히려 이 묶임이 유리하다 — 테스트가 "Firestore가 `projects.js`와 일치하는가"를 자동 검증하는 드리프트 감지기가 된다<br>⚠️ **폴백(결정 56)이 이 성질을 무력화한다.** 결정 60의 배너 단언이 함께 있어야 감지기로 동작한다. Phase 7 착수 전 빌드 시 스냅샷 방식으로 전환 |
| 54 | 페이지와 데이터 사이에 **커스텀 훅 한 겹**을 둔다 | 결정 29는 "페이지만 고치면 된다"였는데, 훅을 두면 페이지도 거의 안 고친다. 출처를 또 바꿀 때 훅 하나만 수정하면 된다 |
| 55 | **서브컬렉션을 만들지 않는다.** 이슈·일지는 문서 안 배열 | 전체 25.8KB로 문서 1MB 제한에 한참 못 미친다. 쪼개면 읽기 횟수와 로딩 상태 중첩만 늘어난다. 필요해진 뒤에 넣는다 |
| 56 | 실패 시 번들의 `projects.js`로 **폴백하되 안내를 표시** | 포트폴리오 사이트가 빈 화면이 되면 안 된다. 그러나 조용한 폴백은 결정 50이 경고한 '깨진 상태를 감추는 화면'과 같다<br>⚠️ 배너는 사용자 안내인 동시에 **테스트가 읽는 신호**다. `id="fallback-banner"`를 바꾸면 결정 60의 단언이 깨진다 |
| 57 | 로딩은 **스켈레톤 + 8초 타임아웃** | 스피너는 레이아웃을 흔든다. 타임아웃이 없으면 §5의 '무한 스피너 금지'가 말뿐이 된다 |
| 58 | 보안 규칙은 UID 비교가 아니라 **`roles/{uid}` 문서 기반** | Phase 7에 데모 계정이 온다. 역할 문서를 읽는 형태로 만들어 두면 그때 문서 하나만 추가하면 되고 규칙을 다시 설계하지 않는다 |
| 59 | **Firebase 웹 설정값은 비밀이 아니다** — 결정 46의 범위 밖 | `apiKey`는 인증 토큰이 아니라 프로젝트 식별자이고 공개가 전제다. 보안은 Firestore 규칙이 담당한다. Cloud Function 뒤로 숨기려 하면 복잡도만 늘고 보안은 그대로다 |
| 60 | 폴백 배너에 `id="fallback-banner"`를 주고, 데이터 주도 테스트는 **`afterEach`에서 그 부재를 단언** | 결정 53과 56이 충돌한다 — 폴백이 켜지면 화면이 `projects.js`를 그려 시드가 밀려 있어도 전부 통과한다. `afterEach`인 이유는 타이밍이다: 본문이 끝난 시점에는 fetch 결판이 나 있다. 앞에 두면 '항상 통과하는 검사'가 된다 (결정 45와 같은 함정)<br>⚠️ **대가: CI가 Firestore에 의존한다.** 장애로 빨개질 수 있다. 다만 `afterEach`만 실패하면 '데이터 출처 문제', 본문이 실패하면 '실제 회귀'로 구분된다. 재시도는 현행(CI 2회) 유지 — 드리프트는 결정론적이라 재시도로 가려지지 않는다 |
| 61 | 폴백·로딩·실패 테스트는 **`tests/data-source.spec.js`로 분리** | 결정 60의 `afterEach`가 폴백을 의도적으로 켜는 테스트 자신을 실패시킨다. 폴백이 꺼져 있어야 하는 파일과 켜는 파일을 나눈다 |
| 62 | 시드 스크립트는 **Admin SDK**로 실행. 서비스 계정 키는 **진짜 비밀** | 클라이언트 SDK는 보안 규칙에 막혀 시드를 못 한다. 단 서비스 계정 JSON은 규칙을 전부 우회하는 전권 자격증명이라 결정 59와 성격이 정반대다<br>⚠️ 콘솔 기본 파일명이 `*-firebase-adminsdk-*.json`이라 **지정 경로만으로는 샌다.** 파일명 패턴으로 막는다 |
| 63 | 이관 **전후 번들 크기를 기록**한다 (gzip) | Firebase SDK는 100~150KB를 더한다. 포트폴리오 사이트는 첫인상이 로딩 속도다. Phase 6에서 최적화까지 하지 않되, 판단 근거가 되는 숫자는 남긴다 |
| 64 | Firebase 웹 설정값은 **소스에 하드코딩**한다 (`.env` 아님) | 결정 59에 따라 비밀이 아니므로 숨길 이유가 없고, `.env`를 쓰면 GitHub Actions와 Vercel 양쪽에 등록해야 한다. 한쪽을 빠뜨리면 결정 60의 단언이 CI를 영구 빨강으로 만든다. dev/prod 프로젝트를 나누는 시점에 옮긴다 |
| 65 | 시드와 배포의 **순서는 변경 종류에 따라 다르다** | Firestore는 런타임에 읽히므로 시드 즉시 라이브가 바뀌지만 코드는 1~2분 뒤에 반영된다. 필드 추가·값 수정은 옛 코드가 견디므로 시드 먼저, **필드 삭제·개명은 코드 배포 먼저** |
| 66 | 데이터 변경을 되돌릴 때는 **`git revert` + `npm run seed`** 둘 다 | revert는 `projects.js`만 되돌린다. Firestore는 그대로라 CI는 빨갛고 라이브는 옛 데이터를 계속 보여준다. `scripts/.backup/`의 덤프가 이때 쓰인다 |
| 67 | **Phase 7 착수 전 테스트용 Firestore를 분리한다** (에뮬레이터 권장) | 현재 Firebase 프로젝트가 하나라 CI·로컬·라이브가 같은 DB를 쓴다. Phase 6은 읽기뿐이라 안전하지만, Phase 7의 편집 테스트는 **push마다 라이브 데이터를 덮는다.** 에뮬레이터는 설정값을 바꾸지 않아 결정 64와 충돌하지 않는다 |
| 68 | 이슈에 **`resolution` 필드를 두지 않는다** (2026-10-14 보류) | "닫았지만 안 고친 것"(Won't Fix·Cannot Reproduce)을 표현할 자리가 없다는 지적은 맞다. 다만 이슈 30건 중 해당 사례가 1건(재현되지 않은 상태 누수)뿐이다. §13의 "지금 쓰이지 않는 규칙은 죽은 규칙" 기준으로 보류한다. Firestore는 스키마가 고정돼 있지 않아 **나중에 더해도 재시드가 필요 없다** |
| 69 | 시드는 덮어쓰기가 아니라 **미러링**이다. 문서는 `set()`으로 통째로 교체하고, `projects.js`에 없는 문서는 지운다 | 병합(`merge`)하면 `projects.js`에서 지운 필드가, 삭제를 안 하면 지운 프로젝트가 Firestore에 남는다. 사본이 원본에 없는 데이터를 갖는 순간 결정 52의 "한 방향"이 깨진다. 지우기 전에 항상 백업이 먼저 남으므로 되돌릴 수 있다 (결정 66). 쓰기는 배치 하나라 절반만 반영된 상태가 생기지 않는다<br>⚠️ Phase 7에서 Firestore가 원본이 되면 이 스크립트는 **관리자가 쓴 내용을 지운다.** 시드 봉인(결정 52)이 그래서 필수다 |
| 70 | 폰트를 Inter에서 **Pretendard**(가변 · 동적 서브셋 · jsdelivr CDN)로 교체 (2026-12-17) | Inter에 한글 글리프가 없어 한글이 `system-ui`로 폴백됐다. OS마다 한글이 다르게 보이고 영문과 자간·행간이 어긋났다. Pretendard의 영문은 Inter 기반이라 Nocturne의 인상이 유지된다. 통파일은 2MB라 페이지에 나오는 글자 조각만 받는 동적 서브셋을 쓴다. `font-display`는 CDN 기본값 `swap` — `optional`은 흔들림이 없지만 첫 방문자가 시스템 폰트를 보게 돼 교체 목적과 충돌한다<br>⚠️ 폰트가 외부 CDN에 의존한다. CDN이 막히면 `system-ui`로 폴백된다 — 교체 전과 같은 화면이라 깨지지는 않는다 |

---

# 5. 프로젝트 구조

```
src/
├── components/
│   ├── MyPage.jsx           # Hero 섹션 - 자기소개
│   ├── Experience.jsx       # 경력 & 자격증
│   ├── Projects.jsx         # 프로젝트 카드 그리드
│   ├── Skills.jsx           # 기술 스택 카드 그리드
│   ├── SideNav.jsx          # 우측 고정 네비게이션
│   ├── ArrowButton.jsx      # 재사용 화살표 버튼
│   ├── Section.jsx          # 메인 섹션 공통 골격 (라벨 + 제목 + 위아래 화살표)
│   ├── ProjectCard.jsx      # 프로젝트 카드 (홈 · 목록 페이지 공용)
│   ├── Tag.jsx              # 기술 스택 태그
│   ├── Divider.jsx          # 페이드 구분선 (Nocturne 시그니처)
│   ├── ThemeToggle.jsx      # 테마 토글 (우측 하단 독립 고정)
│   └── TestResults.jsx      # 최신 E2E 결과 카드 (개요 탭)
├── pages/
│   ├── Home.jsx             # 메인 (섹션 4개 스크롤)
│   ├── ProjectList.jsx      # 전체 프로젝트 목록 + 카테고리 필터
│   └── ProjectDetail.jsx    # 프로젝트 상세 (탭)
├── data/
│   ├── projects.js          # 프로젝트 데이터 (저작 원본 + 폴백 — 결정 52·56)
│   └── firestore.js         # Firebase 초기화 + db (Phase 6)
├── store/
│   ├── index.js             # configureStore
│   └── themeSlice.js        # 다크/라이트 상태 + 초기값 판정
├── App.jsx                  # 라우터 설정
├── App.css                  # @import "tailwindcss" + 디자인 토큰
└── main.jsx                 # Provider 래핑 + App.css import
```

```
tests/                       # Playwright E2E (Phase 5)
├── routing.spec.js          # 라우팅 · 직접 접근 · 없는 id
├── home.spec.js             # 섹션 · SideNav · 스크롤 스냅
├── projects.spec.js         # 데이터 주도 순회 · 탭 · 필터
├── theme.spec.js            # 초기값 판정 · 토글 · 유지
└── test-results.spec.js     # 결과 카드 (실패·에러 경로는 응답 가로채기)
scripts/
├── summarize-tests.js       # Playwright JSON 원본 → public/test-results.json
└── seed-firestore.js        # projects.js → Firestore 미러링 (npm run seed · 결정 69)
.github/workflows/
└── e2e.yml                  # push 시 테스트 → 결과 요약 → 레포에 되커밋
playwright.config.js         # chromium, 프로덕션 빌드 대상(4173)
public/test-results.json     # CI가 갱신. 사이트가 fetch해서 읽는다
firestore.rules              # 보안 규칙 원본. CLI를 쓰지 않아 콘솔에 붙여넣는다
```

프로젝트 루트에 `docs/` — 참고 자료 ([11. 레퍼런스] 참고)
```
portfolio.md                 # 이 프로젝트의 기획·이슈·개발 일지
docs/
├── mockup.html              # Claude Design 목업 (참고용)
└── nocturne/
    ├── styles.css           # 다크 토큰 원본
    └── styles-light.css     # 라이트 토큰 원본
```

## 라우팅
```
/                      → Home (메인 페이지)
/projects              → ProjectList (전체 프로젝트 목록)
/projects/:id          → ProjectDetail (프로젝트 상세)
```
- 홈의 Projects 섹션에는 **대표 프로젝트만** 노출 (`featured: true`)
- "전체 보기" 링크로 `/projects` 이동
- `:id`는 projects.js의 `id` 값과 매칭
- **스크롤 스냅은 홈에만 적용.** 목록·상세 페이지는 일반 스크롤

## 메인 페이지 섹션 구성
- MyPage (Hero) - 자기소개
- Experience - 경력 & 자격증
- Projects - **대표 프로젝트 3개** + 전체 보기 링크
- Skills - 기술 스택

---

## 데이터 흐름
```
src/data/projects.js
    ↓ import
pages/Home.jsx  →  featured: true 인 항목만 필터 → components/Projects.jsx
pages/ProjectList.jsx  →  전체 + category 필터
pages/ProjectDetail.jsx  →  useParams()의 id로 단건 조회
```
- 컴포넌트는 데이터를 **직접 import 하지 않는다.** 페이지가 import해서 props로 내린다
- 예외: `SideNav`처럼 데이터가 아닌 상수는 컴포넌트 안에 두어도 된다

**Phase 6 이후** — 페이지와 데이터 사이에 훅 한 겹이 들어간다 (결정 54)

```
Firestore ──→ src/data/useProjects.js · useProject.js
                    ↓
            pages/Home · ProjectList · ProjectDetail
                    ↓ props
                components/
```

- 페이지는 데이터 출처를 모른다. 훅만 안다
- `src/data/projects.js`는 저작 원본이자 **실패 시 폴백**으로 남는다 (결정 52·56)

## 상태 관리 경계

**전역(Redux Toolkit)에 두는 것**
- 여러 페이지에 걸쳐 유지돼야 하는 값
- 현재: 테마(다크/라이트)
- Phase 6: **인증 상태** (`authSlice`)

**지역(`useState`)에 두는 것**
- 한 컴포넌트 안에서만 쓰이고 언마운트되면 사라져도 되는 값
- 탭 선택, 필터 선택, 모달 열림 여부, 스크롤 활성 섹션 등

> **판단 기준: 페이지를 이동해도 유지돼야 하는가.**
> 아니면 지역 상태다. 애매하면 지역에서 시작하고, 필요해지면 그때 올린다.
> 처음부터 전역에 두면 되돌리기 어렵다.

## 컴포넌트 분리 기준
- 같은 UI가 **2곳 이상**에서 쓰이면 분리 (ArrowButton이 이 경우)
- 한 파일이 **200줄**을 넘으면 분리를 검토
- 단, 한 곳에서만 쓰이는 것을 미리 분리하지 않는다

## 에러 / 예외 처리
- **존재하지 않는 프로젝트 id** (`/projects/없는거`)
  → "프로젝트를 찾을 수 없습니다" 안내 + 목록으로 돌아가는 링크. 빈 화면을 띄우지 않는다
- **데이터 필드 누락** (`issues`가 없는 프로젝트 등)
  → 해당 탭 자체를 렌더링하지 않는다. 빈 탭이나 "데이터 없음"을 표시하지 않는다
- **Firestore 도입 후** (Phase 6~)
  → 로딩은 **스켈레톤 + 8초 타임아웃.** 무한 스피너를 만들지 않는다 (결정 57)
  → 실패 시 번들 데이터로 폴백하되 **폴백 사실을 배너로 표시한다** (결정 56)
  → "데이터 없음"과 "읽기 실패"를 같은 화면으로 처리하지 않는다

---

# 6. 프로젝트 상세 페이지 (핵심 기능)

프로젝트 하나당 최대 4개 탭으로 구성. 각 탭이 실무 도구의 역할을 대신한다.

## ⚠️ 탭은 프로젝트마다 다르게 노출한다

기존 프로젝트 2개는 SDLC 산출물이 실제로 존재하지 않는다.
**없는 이슈·스프린트·완료조건을 만들어내지 않는다.** 데이터가 없으면 탭을 렌더링하지 않는다.

| 프로젝트 | 개요 | 기획·설계 | 이슈 보드 | 기록 |
|---|---|---|---|---|
| Wanted 자동화 테스트 | ✅ | — | — | 회고 (미작성) |
| CI/CD 파이프라인 | ✅ | — | — | 회고 (미작성) |
| 포트폴리오 사이트 | ✅ | ✅ | ✅ | 개발 일지 |
| QA Part 팀 To-do 보드 | ✅ | ✅ | ✅ | 개발 일지 |
| AI와 일하는 법 | ✅ | ✅ | — | **회고** |

앞으로 진행하는 프로젝트는 4개 탭을 모두 채우는 것을 기본으로 한다.

> **"AI와 일하는 법"에 이슈 보드가 없는 이유:** 규칙을 만든 작업을
> 작업 단위로 쪼개 추적한 적이 없다. 지금 만들면 지어내는 것이 된다 (결정 21).
> 산출물이 문서와 규칙이라 기록도 `devLog`가 아니라 `retrospective`다 (결정 22).

## 탭 1. 개요 (Overview)
- 프로젝트 제목, 한 줄 설명
- 기술 스택 태그
- 진행 기간
- GitHub / 배포 URL 링크
- 주요 학습 성과

## 탭 2. 기획 · 설계 (Design) — Confluence 역할
- 개요: 무엇을 왜 만드는가
- 포함 요소: 표시할 데이터, UI 구성
- 레이아웃 & UI 설명
- 완료 조건 (Acceptance Criteria) — 체크박스로 표시, 달성 여부 시각화

## 탭 3. 이슈 보드 (Issues) — Jira 역할
- **칸반 보드 형태**: `To Do` / `In Progress` / `On Hold` / `Done` 4개 컬럼
  - `On Hold`는 **판단해서 멈춘 것**이다. 아직 손대지 않은 `To Do`와 구분한다
  - 보류 사유는 `devLog`에 남긴다. 컬럼만으로는 왜 멈췄는지 알 수 없다
- 이슈 카드 표시 정보
  - 이슈 ID (예: JW-7)
  - 제목
  - 타입 배지: Story / Task / Bug
  - 스프린트 명
- 스프린트 필터 또는 스프린트별 그룹핑 제공
- 진행률 요약 (예: 전체 12개 중 Done 9개)

> **빈 컬럼이 많아 보이면 레이아웃부터 의심하지 말 것.**
> 대개는 다가올 작업을 이슈로 등록하지 않아서다 ([9. 2. 이슈 등록]).
> 착수 전에 등록하면 `To Do`가 차서 보드가 보드답게 보인다.
>
> **`Done`이 길어지면** (수십 건) `전체`를 선택했을 때 Phase별로 묶어
> 소제목을 다는 방식으로 간다 — 2026-10-13 합의, 실제로 불편해진 뒤에 착수한다.
> 드롭다운·아코디언으로 바꾸는 안은 폐기했다 (결정 10의 칸반 형태를 잃는다).

### 이슈 타입별 색상
```
Story  → 초록 계열
Task   → 파랑 계열
Bug    → 빨강 계열
```

### 이슈 상태별 색상
```
To Do        → 회색 (neutral)
In Progress  → 파랑 (accent)
On Hold      → 앰버 계열 — 자체 토큰 (결정 32와 같은 방식)
Done         → 초록 (story 토큰 재사용)
```

## 탭 4. 개발 일지 (Dev Log) / 회고 (Retrospective)
- 날짜순 타임라인 형태
- 각 항목: 날짜, 제목, 내용
- 막혔던 부분과 해결 과정, 배운 점 기록
- 트러블슈팅 경험이 드러나도록 작성
- **명칭 구분**
  - `개발 일지` — 작업하며 실시간으로 남긴 기록
  - `회고` — 프로젝트 종료 후 돌아보며 작성한 글
  - 사후 작성분을 '개발 일지'로 표기하지 않는다

---

# 7. 데이터 스키마

`src/data/projects.js`에 배열로 관리한다. (추후 Firestore로 이관 예정)

```js
export const projects = [
  {
    id: 'portfolio-website',          // URL 파라미터로 사용
    title: '포트폴리오 사이트',
    summary: '기획 → 개발 → 테스트 → 배포 SDLC 연습',
    category: 'side',                  // work | automation | side
    featured: true,                    // 홈 Projects 섹션 노출 여부
    status: 'active',                  // active | done | on-hold (생략 시 배지 미노출)
    tags: ['React', 'Tailwind', 'Playwright'],
    period: '2026.03 ~ 진행 중',
    github: 'https://github.com/LimJaeSub/Portfolio-Website',
    demo: '',                          // 배포 URL
    testResults: '',                   // 최신 E2E 결과 JSON 경로 (없으면 미노출)

    overview: {
      description: '...',
      achievements: ['...'],
    },

    design: {
      purpose: '...',                  // 무엇을 왜 만드는가
      elements: ['...'],               // 포함 요소
      layout: '...',                   // 레이아웃 & UI 설명
      acceptanceCriteria: [
        { text: '섹션 4개가 정상 표시된다', done: true },
        { text: '카드 클릭 시 상세 페이지로 이동한다', done: false },
      ],
    },

    sprints: ['Sprint 1', 'Sprint 2'],

    issues: [
      {
        id: 'JW-7',
        title: 'MyPage 컴포넌트 구현',
        type: 'Story',                 // Story | Task | Bug
        status: 'Done',                // To Do | In Progress | Done
        sprint: 'Sprint 1',
      },
    ],

    devLog: [
      {
        date: '2026-03-16',
        title: 'Tailwind 설치 중 Vite 버전 충돌',
        content: 'Vite 8에서 @tailwindcss/vite 설치 시 ERESOLVE 에러 발생. vite@7, @vitejs/plugin-react@4로 다운그레이드하여 해결.',
      },
    ],

    // devLog 대신 쓰는 사후 기록 (날짜 없음, 주제별)
    // 두 필드를 동시에 갖지 않는다 — 실시간 기록이면 devLog, 사후면 retrospective
    retrospective: [
      {
        topic: 'POM 패턴을 택한 이유',
        content: '...',
      },
    ],
  },
]
```

## 카테고리

| 값 | 표시명 | 내용 |
|---|---|---|
| `work` | 실무 | 회사에서 진행한 업무 |
| `automation` | 자동화 | 테스트 자동화 프로젝트 |
| `side` | 사이드 | 개인 학습·토이 프로젝트 |

`/projects` 목록 페이지에서 `전체 / 실무 / 자동화 / 사이드` 필터로 사용한다.

## 대표 프로젝트 (featured)
- 홈 Projects 섹션은 `featured: true`인 항목만 노출한다
- **최대 3개.** 홈 섹션이 `h-screen`이라 그 이상은 레이아웃이 깨진다
- 4개째를 추가하려면 기존 항목 하나를 내려야 한다
- 나머지는 `/projects`에서만 보인다

> 프로젝트가 늘어나도 홈 레이아웃은 고정된다.
> 대표작 선정은 큐레이션이지 전시가 아니다.

## 프로젝트 상태 배지

`status` 필드가 있으면 카드와 상세 페이지 상단에 배지를 그린다.

| 값 | 표시 | 색상 |
|---|---|---|
| `active` | 진행 중 | accent |
| `done` | 완료 | story 토큰(초록) |
| `on-hold` | 보류 | 앰버 — 이슈 `On Hold`와 같은 토큰 |

필드가 없으면 배지를 그리지 않는다. 기존 프로젝트에 소급 적용하지 않는다.

## 링크 버튼 처리

`github` 또는 `demo`가 빈 문자열이면 **해당 버튼을 그리지 않는다.**
"비공개", "준비 중" 같은 대체 문구를 넣지 않는다 — 없는 것은 없는 대로 둔다.

> 링크가 없는 이유는 `status` 배지와 `devLog`가 설명한다.
> 버튼 자리에 사유를 적으면 카드가 지저분해지고, 이유도 반쪽만 전달된다.

## 데이터 작성 규칙
- 이슈는 실제로 진행한 작업만 기록한다 (임의 생성 금지)
- 완료 조건의 `done`은 실제 구현 여부와 일치시킨다
- 개발 일지는 성공담보다 **막힌 지점과 해결 과정** 중심으로 작성
- 새 프로젝트 추가 시 이 스키마를 그대로 따른다
- **실무(`work`) 프로젝트 작성 시 주의**
  - 고객사명·제품명·내부 문서·스크린샷은 포함하지 않는다
  - 사용한 도구·기법·프로세스와 본인 역할까지만 기술한다
  - 판단이 애매하면 "무엇을 했는가"까지만 쓰고 "무엇을 발견했는가"는 뺀다

---

# 8. 코딩 컨벤션

## 디자인 시스템 — Nocturne

Claude Design에서 생성한 디자인 시스템. 라이트/다크 두 벌의 토큰을 가진다.

### 핵심 원칙
**톤 램프(neutral·accent 100~900)는 라이트/다크가 동일하다.**
모드에 따라 바뀌는 것은 아래 4개 + 그림자뿐이다.

| 토큰 | 다크 | 라이트 |
|---|---|---|
| `--color-bg` | `#161826` | `#f7f7fa` |
| `--color-surface` | `#232532` | `#eeeef4` |
| `--color-text` | `#e9e9ed` | `#1e2030` |
| `--color-accent` | `#9184d9` | `#5d5294` |

`--color-divider`는 두 모드 모두 `--color-text`의 16% 투명도.

### 톤 램프 (양 모드 공통)
```
neutral-100 #f3f5fe   accent-100 #f5f4ff
neutral-200 #e4e7f5   accent-200 #e7e5fe
neutral-300 #cfd3e5   accent-300 #d2cefd
neutral-400 #b2b6ca   accent-400 #b5abfc
neutral-500 #9397ab   accent-500 #968ae0
neutral-600 #75798c   accent-600 #796cbf
neutral-700 #595d6c   accent-700 #5d5294
neutral-800 #3f424d   accent-800 #423a6a
neutral-900 #292b31   accent-900 #2b2741
```

### 그림자
`@theme` 밖의 일반 CSS 변수로 정의하고 `shadow-(--elev-sm)` 형태로 참조한다 (결정 31).

```css
:root {
  --elev-sm: 0 0 0 1px #cfd3e5;
  --elev-md: 0 0 0 1px #e4e7f5, 0 6px 18px rgba(30,32,48,.10);
  --elev-lg: 0 0 0 1px #cfd3e5, 0 16px 40px rgba(30,32,48,.16);
}
.dark {
  --elev-sm: 0 0 0 1px #3f424d;
  --elev-md: 0 0 0 1px #595d6c, 0 6px 18px rgba(0,0,0,.55);
  --elev-lg: 0 0 0 1px #9397ab, 0 16px 40px rgba(0,0,0,.65);
}
```

### 타이포그래피
- 폰트: **Pretendard** 가변 (heading·body 공용), weight 400 / 500 — 결정 70
  - `index.html`에서 jsdelivr CDN의 **동적 서브셋**으로 불러온다. 통파일(2MB)로 바꾸지 않는다
  - 토큰은 `--font-sans` — `"Pretendard Variable", Pretendard, system-ui, sans-serif`
- 제목 weight는 항상 500. 600·700은 사용하지 않는다
- `letter-spacing: -0.015em` (제목), `line-height: 1.12`
- 섹션 라벨(h6): 11px, `letter-spacing .1em`, 대문자, accent-300
- 본문 기본 15px / `line-height 1.55`

### 간격 스케일
```
space-1  2.8px    space-4  11.2px
space-2  5.6px    space-6  16.8px
space-3  8.4px    space-8  22.4px
```

### 모서리
```
radius-sm  4px   (작은 버튼)
radius-md  8px   (카드, 입력)
radius-lg  14px  (모달)
```

### 시그니처 — 페이드 구분선
구분선은 양 끝이 투명으로 사라진다. 48px 구간에 걸쳐 페이드.
```css
background: linear-gradient(to right,
  transparent, var(--color-divider) 48px,
  var(--color-divider) calc(100% - 48px), transparent);
```
단, 박스 테두리·컨트롤 내부 구분선·짧은 악센트 마크는 페이드 없이 실선.

---

## 레이아웃 규칙
- 최대 폭 `1180px`, 좌우 패딩 `clamp(20px, 5vw, 72px)`
- 각 섹션은 `min-h-screen`(스크롤 스냅 유지 — [4. 결정 기록] 18·33번)
- 섹션 내부 정렬: 좌측 정렬 (중앙 정렬 아님)
- 카드 그리드: `repeat(auto-fit, minmax(240~300px, 1fr))`, gap `16.8px`
- 우측 고정 리모콘 Nav — 캡슐 컨테이너 + 원형 버튼
- 상단 헤더는 두지 않는다 (우측 Nav와 중복)

> ⚠️ Experience 섹션은 내용이 많아 **세로**가 짧은 화면에서 문제가 되기 쉽다.
> `min-h-screen`이라 잘리는 대신 늘어난다.
> **세로 768px(예: 1366×768) 기준 확인 완료 — 2026-09-16.**
> 이 섹션에 항목을 추가하면 같은 기준으로 다시 확인할 것.
>
> 참고: **가로** 768px은 뜻이 다르다. Tailwind `md` 브레이크포인트이고
> 이 미만에서 스크롤 스냅이 해제된다 ([12. 알려진 이슈] 5번). 같은 숫자지만 별개 기준이다.

## 색상 적용 규칙 — 다크모드 구현 방식

**`dark:` 접두사를 클래스마다 붙이지 않는다.**
CSS 변수를 `.dark` 클래스에서 교체하는 방식을 쓴다.

```css
/* App.css */
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

@theme {
  --color-bg: #f7f7fa;
  --color-surface: #eeeef4;
  --color-text: #1e2030;
  --color-accent: #5d5294;
}

.dark {
  --color-bg: #161826;
  --color-surface: #232532;
  --color-text: #e9e9ed;
  --color-accent: #9184d9;
}
```

**그림자만 예외다.** `@theme` 밖의 일반 변수로 두고 `shadow-(--elev-md)`로 참조한다.
`@theme`에 넣으면 Tailwind가 값을 문자열로 인라인해서 `.dark` 교체가 통하지 않는다.
([4. 결정 기록] 31번)

```jsx
// 이렇게 쓴다 — 모드 전환은 변수가 처리
<div className="bg-surface text-text">

// 이렇게 쓰지 않는다
<div className="bg-white dark:bg-gray-900">
```

예외: 태그 배경처럼 램프 단계 자체가 반전돼야 하는 경우만 `dark:` 사용.
```
tag  라이트 → bg accent-200 / text accent-800
     다크   → bg accent-800 / text accent-100
```

## 다크/라이트 토글 사양 (Phase 4)

> 2026-09-16 확정. 아래 사양대로 구현한다.
> 남은 미정은 **상세 페이지의 토글 위치** 하나뿐이다 (그 화면에는 SideNav가 없다).

### 상태 위치
- Redux Toolkit 슬라이스 `theme`에 둔다 (결정 12·17·28)
- 값은 `'dark' | 'light'` 두 가지. `'system'`은 두지 않는다
  → 토글 버튼이 2상태인데 내부가 3상태면 "지금 뭘 누른 건가"가 모호해진다

### DOM 적용 지점
- `<html>` 엘리먼트에 `class="dark"`를 붙이고 뗀다
- `<body>`가 아니라 `<html>`인 이유: 스크롤바 색상과 `color-scheme`이 루트 기준으로 동작한다
- React 밖의 DOM 조작이므로 `useEffect`에서 처리한다
- **`App.jsx`에 둔다.** SideNav에 두면 상세·목록 페이지에서 테마가 적용되지 않는다
- `localStorage` 저장도 이 effect에서 한다 (try/catch 필수)

### 최초 진입 시 기본값
1. `localStorage`에 저장된 값이 있으면 그것
2. 없으면 `prefers-color-scheme` 시스템 설정
3. 그래도 없으면 **다크**

### FOUC 방지 — 빠뜨리기 쉬움
React가 마운트되기 전에 라이트 화면이 한 번 번쩍인다.
`index.html`의 `<head>`에 **인라인 스크립트**로 클래스를 미리 붙여야 한다.

```html
<script>
  (function () {
    var t = null
    try { t = localStorage.getItem('theme') } catch (e) { /* 시크릿 모드·사이트 데이터 차단 */ }
    if (!t) t = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
    if (t === 'dark') document.documentElement.classList.add('dark')
  })()
</script>
```

> `localStorage` 접근은 **반드시 try/catch로 감싼다.**
> 시크릿 모드나 사이트 데이터 차단 환경에서 `getItem`이 예외를 던지는데,
> `<head>`의 인라인 스크립트라 여기서 멈추면 **이후 렌더가 통째로 중단된다.**
> Redux 슬라이스의 초기값 판정에도 같은 처리가 필요하다.

> 이 스크립트와 Redux 초기값은 **같은 판정 로직**이어야 한다.
> 어긋나면 첫 화면과 토글 상태가 불일치한다.

### 토글 버튼 위치 — 확정 (결정 41)
- **우측 하단에 독립 고정.** SideNav 안에 두지 않는다
- `fixed right-[clamp(10px,2vw,24px)] bottom-[clamp(10px,2vw,24px)] z-50`
- `id="theme-toggle"`, `aria-label`은 전환될 모드를 말한다 ("라이트 모드로 전환")
- `App.jsx`의 `<Routes>` 밖에 렌더 — 모든 페이지에서 같은 자리에 있어야 한다
- **`z-50`이 최상위다.** 이 위에 오는 레이어를 만들지 않는다 (SideNav는 `z-40`)
- 아이콘은 **전환될 모드**를 가리킨다 (다크일 때 해 아이콘)

### 접근성
- 버튼에 `aria-label` 필수 (아이콘만 있으므로)
- `<html>`에 `style="color-scheme: dark"`도 함께 갱신하면 폼 컨트롤·스크롤바가 따라온다

### 파일 배치
```
src/store/
├── index.js          # configureStore
└── themeSlice.js     # theme 슬라이스
```
`main.jsx`에서 `<Provider store={store}>`로 감싼다.

---

## 네이밍

| 대상 | 규칙 | 예시 |
|---|---|---|
| 컴포넌트 | PascalCase | `ArrowButton`, `ProjectDetail` |
| 컴포넌트 파일 | 컴포넌트명과 동일 | `ArrowButton.jsx` |
| 함수·변수 | camelCase | `scrollToSection`, `activeTab` |
| 상수 배열 | camelCase, 파일 상단 | `const sections = [...]` |
| 데이터 파일 | kebab-case 또는 단수형 | `projects.js` |
| 프로젝트 `id` | kebab-case (URL에 노출) | `portfolio-website` |

## 파일
- 한 파일에 컴포넌트 하나. 단, 그 컴포넌트 안에서만 쓰이는 보조 컴포넌트는 같은 파일에 둬도 된다
  (현재 해당 사례 없음 — `Projects.jsx`의 `Modal`은 결정 8에 따라 상세 페이지로 대체되며 삭제됨)
- 컴포넌트는 `export default`로 내보낸다

## import 순서
```jsx
// 1. 외부 라이브러리
import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'

// 2. 내부 컴포넌트
import ArrowButton from '../components/ArrowButton'

// 3. 데이터
import { projects } from '../data/projects'

// 4. 스타일
import './App.css'
```

## 주석
- 무엇을 하는지가 아니라 **왜 그렇게 했는지**를 쓴다
- 자명한 코드에는 주석을 달지 않는다

## 컴포넌트 작성 규칙
- 스타일은 Tailwind CSS 클래스만 사용 (인라인 스타일 금지)
- 자주 쓰는 UI는 별도 컴포넌트로 분리 (ArrowButton 참고)
- 다크모드는 `dark:` 접두사가 아닌 CSS 변수 교체로 처리 (위 [색상 적용 규칙] 참고)
- 데이터는 컴포넌트에 하드코딩하지 않는다.
  단 **컴포넌트가 직접 import 하지도 않는다** — 페이지가 import해서 props로 내린다 (결정 29)
- 색상은 반드시 디자인 토큰 변수를 통해 사용한다 (`bg-surface`, `text-accent` 등)
  Tailwind 기본 색상(`gray-900`, `blue-600` 등)을 직접 쓰지 않는다

## 테스트 셀렉터 전략

> 2026-09-16 확정. `data-testid`가 아니라 **HTML `id`** 를 쓴다 (결정 37).

### 방식 — 역할 기반 우선, 구조에는 `id`

| 대상 | 셀렉터 | 이유 |
|---|---|---|
| 버튼·링크 등 인터랙티브 | `getByRole` + `aria-label` | 접근성 속성과 테스트 훅을 겸한다. 따로 관리할 게 늘지 않는다 |
| 섹션·카드 등 구조 | `id` | 한국어 문구는 자주 바뀐다. 텍스트 기반 셀렉터는 깨진다 |
| 본문 내용 검증 | `getByText` | 내용 자체가 검증 대상일 때만 |

### ⚠️ `id`는 문서 내 유일해야 한다

`data-testid`와 달리 `id`는 중복될 수 없다.
그래서 **반복 요소는 데이터 키를 붙여 유일하게 만든다.**

```
project-card-portfolio-website    반복 카드 — 프로젝트 id를 붙임
issue-pw-7                        반복 이슈 — 이슈 id를 붙임
```

인덱스(`project-card-1`)를 쓰지 않는다. 순서가 바뀌면 깨진다.
데이터 키를 쓰면 순서와 무관하게 같은 요소를 가리킨다.

### 명명 규칙
```
mypage / experience / projects / skills   섹션 (이미 존재 — 스크롤 이동에도 쓰임)
project-card-<프로젝트 id>                 프로젝트 카드
tab-<탭 id>                                상세 페이지 탭
filter-<카테고리>                          목록 페이지 카테고리 필터
sprint-<스프린트>                          이슈 보드 스프린트 필터
column-<상태>                              칸반 컬럼
nav-<섹션 id>                              SideNav 버튼
theme-toggle                              테마 토글 (Phase 4)
```
- kebab-case, 영문 소문자
- **컴포넌트명이 아니라 역할**로 짓는다 (`ProjectCard` → `project-card`)
- 표시용 문자열을 id로 쓸 때는 공백을 하이픈으로 바꾼다
  (`'In Progress'` → `column-in-progress`). `ProjectDetail.jsx`의 `toId()` 사용

### 붙이는 위치
- 각 섹션 최상위 엘리먼트
- 프로젝트 카드 최상위
- 탭 버튼, 필터 버튼, 칸반 컬럼, SideNav 버튼, 테마 토글
- **본문 텍스트 하나하나에는 붙이지 않는다.** 과하면 마크업이 지저분해진다

### 섹션 id는 기능도 겸한다
`mypage` `experience` `projects` `skills`는 `scrollIntoView`와
IntersectionObserver가 참조한다. **이름을 바꾸면 내비게이션이 깨진다.**
바꿔야 한다면 `SideNav.jsx`의 `sections` 배열과
각 섹션의 `prev`/`next` prop을 함께 고쳐야 한다.
**그리고 테스트도 같이 깨진다** — id를 바꿀 때는 `tests/`도 확인할 것.

---
## 테스트 전략 (Phase 5)

### 데이터 주도 — 콘텐츠가 늘어도 테스트를 고치지 않는다

"프로젝트 카드가 3개다"처럼 개수를 박아두면 항목을 추가할 때마다 테스트가 깨진다.
**`projects.js`를 import해서 테스트를 생성한다.**

```js
import { projects } from '../src/data/projects'

for (const p of projects) {
  test(`${p.title} 상세 페이지가 열린다`, async ({ page }) => {
    await page.goto(`/projects/${p.id}`)
    await expect(page.locator('h1')).toContainText(p.title)
  })
}
```

- 데이터에 항목을 추가하면 **테스트도 자동으로 늘어난다.** 테스트 코드는 건드리지 않는다
- 탭도 같은 방식 — `p.issues`가 있을 때만 이슈 탭을 검증한다
- 개수·제목을 테스트 파일에 하드코딩하지 않는다

### Phase 5에서 다룰 범위

구조는 Firestore로 바꿔도 변하지 않는다. 지금 짠 테스트 대부분이 Phase 6 이후에도 살아남는다.

| 대상 | 내용 |
|---|---|
| 라우팅 | `/`, `/projects`, `/projects/:id`, 없는 id |
| 섹션 | 4개 존재, SideNav 이동, 스크롤 스냅 |
| 상세 | 탭 전환, 데이터 없는 탭 미노출 |
| 프로젝트 | 데이터 주도 — 전 항목 순회 |
| 테마 | 다크/라이트 토글, 새로고침 후 유지 |
| 필터 | 카테고리 필터 동작 |

> 스크롤 스냅 테스트는 `md` 이상 뷰포트에서만 유효하다 ([12. 알려진 이슈] 5번).

### 결과 공개 (Phase 5 후반)

```
GitHub Actions에서 테스트 실행
  → JSON 리포터 출력
  → public/test-results.json 으로 커밋
  → 사이트가 fetch해서 최신 결과 표시
```

- 백엔드·DB 없이 동작한다. Firebase 도입 전에 보여줄 것이 생긴다
- `public/`에 두면 빌드 시 `dist/`로 복사돼 그대로 서빙된다
  (결과 커밋도 push이므로 Vercel은 어차피 재빌드한다 — 설정을 건드릴 필요가 없다는 뜻)
- 최신 1회만 표시한다. **이력은 Phase 8** (Firestore 필요)
- 하드코딩한 가짜 결과를 넣지 않는다. 실제 실행 결과만 표시한다
- **JSON 리포터 원본을 그대로 공개하지 않는다.** 러너의 절대 경로·에러 스택이 들어 있고
  46개 기준 50KB다. `scripts/summarize-tests.js`가 700바이트 요약으로 줄인다
- 요약에 `source: 'local' | 'ci'`를 넣는다 — 로컬 실행이 CI 결과처럼 보이면 안 된다
- **실패해도 갱신한다** (결정 50). 통과했을 때만 갱신하면 마지막 성공이 계속 남는다

---

## Firestore 이관 사양 (Phase 6)

> 2026-10-14 확정. 기획 세션이 작성하고 Claude Code 검토를 3회 반영했다.
> 설계 단계에서 실패 모드 7건을 잡았고, 그 결과가 결정 52~67이다.

### 경계

**하는 것** — Firebase 연결, Firestore 읽기 경로, 시드 스크립트, 로그인/로그아웃,
인증 상태 슬라이스, 보호 라우트 골격, 보안 규칙

**하지 않는 것** — 편집 UI(Phase 7), 데모 계정(Phase 7), Cloud Function(Phase 8)

> Phase 6이 끝나도 **겉보기는 거의 그대로다.** 화면은 같고 데이터 출처만 바뀐다.
> 그래서 회귀 테스트가 유일한 판단 근거다.

### 원본은 어디인가 (결정 52)

```
Phase 6   portfolio.md ──→ projects.js ──→ Firestore
          (사람이 씀)      (저작 원본)      (읽기 전용 사본, npm run seed로만)

Phase 7~  관리자 편집이 들어가면 Firestore가 원본이 된다 ← 방향이 뒤집힌다
```

**한 번에 한 방향만 살아 있어야 한다.** Phase 7 착수 시 시드 봉인 또는
역방향 내보내기를 정한다.

### 시드 스크립트

```
scripts/seed-firestore.js     Admin SDK (결정 62) — 클라이언트 SDK는 규칙에 막힌다
npm run seed                  CI에서 자동 실행하지 않는다. 사람이 의도적으로 돌린다
npm run seed -- --dry-run     백업만 하고 생성·교체·삭제 대상을 출력한다. Firestore에 쓰지 않는다
scripts/.backup/<timestamp>.json   실행 전 현재 내용을 덤프 (결정 66에서 쓰인다)
```

- **미러링이다** (결정 69) — 문서를 통째로 교체하고 `projects.js`에 없는 문서는 지운다
- 키 파일명을 고정하지 않는다. `scripts/secrets/`의 JSON이 **정확히 1개**여야 실행된다
- `projects.js`에 중복 id가 있거나, 실행 후 문서 수가 다르면 오류로 끝난다

**서비스 계정 키는 진짜 비밀이다.** `.gitignore` 패턴을 **먼저 커밋한 뒤** 키를 내려받는다.

```gitignore
scripts/secrets/
*serviceAccount*.json
*service-account*.json
*firebase-adminsdk*.json
scripts/.backup/
```

경로가 아니라 **파일명 패턴**으로 막는다 — 콘솔 기본 이름이 `*-firebase-adminsdk-*.json`이다.
`git check-ignore -v <파일명>`으로 확인한다. **이미 추적 중이면 `.gitignore`가 안 먹는다.**

### 읽기 경로 — 훅 2종 (결정 54)

```
src/data/
├── projects.js        저작 원본 + 폴백 데이터 (유지)
├── firestore.js       초기화 + 쿼리
├── useProjects.js     전체 목록 → Home, ProjectList
└── useProject.js      단건     → ProjectDetail
```

```jsx
const { projects, loading, error } = useProjects()
```

- 페이지는 **데이터가 어디서 오는지 모른다.** 훅만 안다
- 컴포넌트는 여전히 props만 받는다 (결정 29 유지)
- `CATEGORY_LABELS`는 데이터가 아니라 UI 라벨 맵이다. Firestore로 보내지 않고
  `projects.js`에서 그대로 import한다
- 인증 상태는 훅이 아니라 Redux 슬라이스다 (`useSelector`로 직접 읽는다)

### 컬렉션 구조 (결정 55)

§7 스키마를 **그대로** 문서로 옮긴다. 이슈·일지는 문서 안 배열로 둔다.
서브컬렉션·페이지네이션·캐싱은 두지 않는다.

> 서브컬렉션이 필요해지는 신호: 문서 하나가 500KB를 넘거나,
> 이슈만 따로 쿼리할 일이 생기거나, 동시 편집 충돌이 문제가 될 때.

SDK는 **모듈식 import만** 쓴다. 전체 SDK를 가져오면 번들이 크게 늘어난다.

### 로딩 · 실패 UI (결정 56·57)

| 상태 | 처리 |
|---|---|
| 로딩 | 스켈레톤(`bg-surface` + `animate-pulse`). **8초 타임아웃** 후 실패 처리 |
| 실패 | `projects.js`로 폴백 + **배너 표시** + 재시도 버튼 |
| 없음 | "아직 등록된 프로젝트가 없습니다" — 실패와 구분한다 |

```jsx
<div id="fallback-banner" role="status">
  최신 데이터를 불러오지 못했습니다. 저장된 내용을 표시합니다. [다시 시도]
</div>
```

> **이 `id`는 테스트가 읽는다** (결정 60). 바꾸면 51개가 침묵한다.

### 테스트 (결정 53·60·61)

테스트는 계속 `projects.js`를 import한다 — **드리프트 감지기** 역할을 한다.
단 폴백이 그 성질을 무력화하므로 배너 부재를 단언해야 한다.

```js
// 데이터 주도 테스트 4개 파일에 추가
test.afterEach(async ({ page }) => {
  await expect(page.locator('#fallback-banner')).toHaveCount(0)
})
```

- **`afterEach`인 이유는 타이밍이다.** 앞에 두면 fetch 전에 단언해 '항상 통과하는 검사'가 된다
- 폴백·로딩·실패 경로는 `tests/data-source.spec.js`로 **분리**한다 (afterEach 없음)
- **단언이 실제로 동작하는지 변이로 확인한다** — 설정값을 망가뜨려 4개 파일이 실패하는지 본다

### 인증 범위 (Phase 6)

```
src/store/authSlice.js            user | null, loading
src/pages/Login.jsx               /login
src/pages/Admin.jsx               /admin — "로그인됨 · <email>" + 로그아웃만
src/components/RequireAuth.jsx    보호 라우트 래퍼
```

- 로그인 수단은 **Google 1종.** 이메일·비밀번호는 데모 계정이 필요한 Phase 7에서 연다
- `onAuthStateChanged`를 `App.jsx`에서 구독
- **판정 전에는 리다이렉트하지 않는다** — 초기 로딩 상태를 반드시 둔다.
  이게 없으면 새로고침 때 `/admin`이 깜빡이며 튕긴다
- `/login`·`/admin`은 SideNav·홈에서 링크하지 않는다. URL로만 접근

### 보안 규칙 (결정 58)

`roles/{uid}` 문서를 읽는 형태로 만든다. UID를 직접 비교하지 않는다.

```js
function role() { return get(/databases/$(database)/documents/roles/$(request.auth.uid)).data }
function isAdmin() { return request.auth != null && role().admin == true }
function isDemo()  { return request.auth != null && role().demo == true }

match /projects/{id} {
  allow read:  if true;
  allow write: if isAdmin() && !isDemo();
}
match /roles/{uid} {
  allow read:  if request.auth != null && request.auth.uid == uid;
  allow write: if false;        // 콘솔에서만
}
```

Phase 7에서 데모 계정을 추가할 때 **규칙을 고치지 않는다** — 문서 하나만 만들면 된다.
배포 전 **Rules Playground**에서 확인한다.

### 설정값은 소스에 하드코딩 (결정 59·64)

| 값 | 성격 | 둘 곳 |
|---|---|---|
| Firebase 웹 설정 (`apiKey` 등) | **공개 전제.** 프로젝트 식별자 | `src/data/firestore.js`에 직접 |
| **서비스 계정 JSON** | **진짜 비밀.** 규칙을 전부 우회 | 로컬만. `.gitignore` 필수 |
| Claude API 키 · GitHub PAT | 비밀 | Cloud Function (Phase 8) |

`.env`를 쓰면 GitHub Actions와 Vercel **양쪽** 등록이 필요하고, 한쪽을 빠뜨리면
폴백이 켜져 **결정 60의 단언이 CI를 영구 빨강으로** 만든다.
dev/prod를 나누는 시점에 옮긴다.

### 이관 전 번들 크기 (결정 63)

착수 시점 기준. Firebase SDK 추가 후 같은 방식으로 재측정해 비교한다.

```
2026-10-14 · npm run build · 이슈 24건 기준
  JS    301.80 kB  →  gzip  99.15 kB
  CSS    21.68 kB  →  gzip   4.96 kB
```

> 지금 재지 않으면 나중에 `git stash`로 되돌려 재야 한다.

> 요금제는 **Spark(무료)로 충분하다.** 일 5만 읽기까지 무료이고,
> CI 1회가 약 250회다. Blaze가 필요해지는 시점은 Phase 8(Cloud Functions)이다.

### 작업 순서

```
0. (PM) 콘솔 — 프로젝트 / Firestore / Google 로그인 / 웹 앱 등록
1. firebase SDK 설치, src/data/firestore.js 초기화
2. 보안 규칙 배포 (읽기 공개 / 쓰기 차단 상태로 먼저)
3. .gitignore 패턴 커밋 → git check-ignore 확인 → 서비스 계정 키 배치
   → 시드 스크립트(Admin SDK) 작성 → 실행 → 콘솔에서 데이터 확인
4. useProjects / useProject 훅 작성
5. 페이지 3개를 훅으로 교체 → 로딩·실패·폴백 UI
6. afterEach 폴백 단언 추가 → tests/data-source.spec.js 작성
   → 설정값을 망가뜨려 단언이 실제로 실패하는지 확인
7. 기존 테스트 실행 → 통과하면 시드가 projects.js와 일치한다는 뜻
8. Auth — 슬라이스 / 로그인 / 보호 라우트
9. roles 문서 생성 → 쓰기 규칙 적용 → 콘솔에서 쓰기 1회 시험
10. 시드·배포 순서 확인 — 필드를 지우거나 개명했다면 코드 배포를 먼저 (결정 65)
```

> **6번이 7번보다 먼저다.** 배너 단언이 없는 상태의 통과는 아무것도 증명하지 못한다.

---

## AI 테스트 생성 (Phase 8)

> 목적: "AI를 활용한 테스트 자동화" 경험 확보.
> 실용적 가치보다 **과정을 보여주는 것**이 목적임을 분명히 한다.
> (테스트는 어차피 push마다 CI에서 돈다. 버튼으로 다시 돌려 새로 알게 되는 것은 없다)

### 흐름

```
관리자 페이지 입력창
  "프로젝트 카드를 클릭하면 상세 페이지로 이동하는지 확인"
       ↓ Cloud Function 경유 → Claude API
  Playwright 코드 생성
       ↓
  화면에 코드 표시 → 사람이 검토
       ↓ 승인
  저장 (실행은 기존 CI에 맡긴다)
```

### 반드시 지킬 것

- **사람 승인 단계를 건너뛰지 않는다.**
  AI가 만든 잘못된 셀렉터는 *항상 통과하는 테스트*를 만든다. 없느니만 못하다
- 생성 → 자동 저장 금지. 생성 → 표시 → 승인 → 저장
- 잘 안 된 사례도 `portfolio.md`에 기록한다
  → "생성된 것 중 몇 개는 셀렉터가 틀려 못 썼다"가 오히려 신뢰를 준다

### API 키 취급 — **프론트에 두지 않는다**

React 번들은 공개된다. 관리자 로그인 뒤에 숨겨도 개발자 도구로 문자열이 보인다.

```
관리자 페이지 → Firebase Cloud Function → Claude API / GitHub API
                 (키·토큰은 여기에만 존재)
```

- GitHub 토큰은 fine-grained PAT로, 이 레포 하나에 `Actions: write`만 부여
- Claude API는 **토큰 사용량만큼 과금된다.** 데모 계정은 생성 버튼을 막는다
- Cloud Functions는 Blaze 요금제가 필요할 수 있다 — 착수 전 확인

### 미확인 사항
- public 레포의 Actions 상태 조회 API가 **인증 없이 읽히는지 확인 필요.**
  불가하면 상태 폴링도 Cloud Function을 거쳐야 한다

---

## 관리자 기능을 어떻게 보여줄 것인가

> 관리자 페이지는 방문자가 못 본다. 만들어놓고 아무도 모르는 상태가 되기 쉽다.
> **관심의 깊이에 따라 세 층으로 노출한다.**

| 층 | 방법 | 비고 |
|---|---|---|
| 1 | **공개 결과물** | 생성된 테스트 코드는 GitHub에 커밋되고, 실행 결과는 대시보드에 뜬다 |
| 2 | 스크린샷 · 짧은 녹화 | 프로젝트 상세 개요 탭에 배치 |
| 3 | 읽기 전용 데모 계정 | 아이디·비밀번호를 공개. 직접 눌러볼 수 있다 |

**1층이 가장 강하다.** 스크린샷은 만들 수 있지만 커밋 히스토리는 만들 수 없다.
결과물 옆에 "관리자 페이지에서 생성됨"을 표시한다.

### 데모 계정 규칙

```
데모 계정으로 로그인 시
├─ 관리자 UI 전부 노출
├─ 편집 화면도 열림
├─ 저장 버튼 차단 → "데모 계정은 저장할 수 없습니다"
└─ AI 생성 버튼 차단 → 미리 준비한 예시 결과 표시 (과금 방지)
```

- **프론트에서 버튼만 비활성화하면 우회된다.** Firestore 보안 규칙에서 거부한다
- Google 로그인만으로는 데모 계정을 줄 수 없다 → 이메일·비밀번호 방식을 함께 연다

---

## 커밋 메시지 컨벤션
```
feat:     새 기능 추가
fix:      버그 수정
refactor: 리팩토링
style:    스타일/디자인 변경
docs:     문서 수정
test:     테스트 코드 추가/수정
chore:    빌드, 설정 등 기타
```
예) `feat: Skills 섹션 구현`

---

# 9. 개발 워크플로우

실무 SDLC를 그대로 따라가되, 산출물을 사이트 안에 남기는 것을 목표로 한다.

## 1. 기획
- 무엇을 왜 만드는지, 완료 조건은 무엇인지 먼저 정리
- 정리한 내용을 `projects.js`의 `design` 필드에 작성

## 2. 이슈 등록
- 작업 단위로 이슈를 쪼개서 `issues` 배열에 등록
- 타입 구분
  - Story: 기능 단위 (예: Skills 섹션 구현)
  - Task: Story를 잘게 쪼갠 작업
  - Bug: 테스트 중 발견된 결함
- 작업 시작 시 `status`를 `In Progress`로 변경

## 3. 개발
- 기능 단위로 커밋 (컨벤션은 [8. 코딩 컨벤션] 참고)

## 4. 테스트
- 기능 구현 후 Playwright E2E 테스트 작성
- 발견된 결함은 `issues`에 `type: 'Bug'`로 등록

## 5. 배포
- `main` 브랜치 push 시 Vercel 자동 배포
- 배포 후 실제 URL에서 동작 확인

## 6. 마무리

### 완료 기준 (Definition of Done)
아래를 모두 통과해야 "끝났다"고 보고한다.

```bash
npm run lint     # 통과
npm run build    # 통과
```

- [ ] 린트·빌드 통과
- [ ] 다크·라이트 **양쪽**에서 화면 확인 (한쪽만 보고 끝내지 않는다)
- [ ] 세로 768px 화면에서 잘림 없음 ([8. 레이아웃 규칙])
- [ ] 새로 만든 인터랙티브 요소에 `aria-label` / `id` 부여 ([8. 테스트 셀렉터 전략])
- [ ] 작업 중 **발견해서 고친 결함**을 `type: 'Bug'`로 등록했다 (§9.4)
      → 커밋 메시지에만 남기지 않는다. 이슈 보드가 "무엇을 잡았나"의 증거다
- [ ] 변경한 파일 목록과 이유를 보고

**Phase 6 이후 추가**

- [ ] 데이터(`projects.js`)를 바꿨으면 **`npm run seed`를 돌렸다**
      → 안 돌리면 CI가 폴백을 감지해 빨개진다 (결정 53·60).
        CI는 서비스 계정 키가 없어 대신 돌려줄 수 없다
- [ ] 기존 Playwright가 **코드 수정 없이** 통과한다 (시드 정합성 — 결정 53)
- [ ] 로딩·실패·폴백 경로를 `page.route`로 확인했다
- [ ] 이관 전후 **번들 크기를 기록**했다 (gzip, 결정 63)

### 문서 갱신
- 이슈 `status`를 `Done`으로 변경
- 완료 조건 `done: true`로 갱신
- 막혔던 부분 / 해결 과정을 `devLog`에 기록
- **[3. 현재 상태] 갱신**
- **새 결정이 있었다면 [4. 결정 기록]에 추가**

> ⚠️ **같은 내용이 여러 곳에 있다. 순서대로 반영한다.**
>
> ```
> portfolio.md  →  src/data/projects.js  →  Firestore
>  (사람이 씀)       (저작 원본)          (npm run seed · Phase 6~)
> ```
>
> - 한 단계라도 건너뛰면 어긋난다
> - **마지막 단계를 빠뜨리면 CI가 잡는다** (결정 53·60) — 조용히 틀어지지는 않는다
> - 되돌릴 때도 세 단계다 — `git revert` 후 `npm run seed` (결정 66)

---

# 10. 새 프로젝트 추가 절차

> 다른 레포에서 진행한 프로젝트를 이 사이트에 넣을 때의 절차.

## 원칙
각 프로젝트 레포는 루트에 **`portfolio.md`** 를 둔다.
이 파일이 프로젝트 쪽과 포트폴리오 사이트 사이의 **유일한 인계 문서**다.

템플릿은 별도 레포에 보관한다 → **`LimJaeSub/template`** (단수, **private**)
- `CLAUDE-template.md` — 새 프로젝트용 작업 지시서 골격
- `portfolio-template.md` — 포트폴리오 이관용 기록 양식

> ⚠️ private 레포다. **인증 없이 조회하면 GitHub가 404를 반환한다** —
> 존재 여부를 숨기기 위한 동작이라 "없는 레포"와 구분되지 않는다.
> 접근이 안 되면 레포가 없는 것이 아니라 자격증명 문제일 수 있다.

프로젝트 레포에는 이 CLAUDE.md가 없다.
그래서 `portfolio.md` 템플릿 자체가 작성 규칙을 포함하도록 되어 있다.

## 프로젝트를 시작할 때 (다른 레포에서)
1. `template` 레포에서 두 템플릿을 가져온다
2. `CLAUDE-template.md` → 새 레포 루트에 `CLAUDE.md`로 두고 프로젝트에 맞게 채운다
3. `portfolio-template.md` → 새 레포 루트에 `portfolio.md`로 둔다
4. 메타·기획 섹션을 먼저 채운다
5. 작업하면서 이슈 상태와 개발 일지를 그때그때 갱신한다

## 사이트에 추가할 때 (이 레포에서)
1. 해당 프로젝트의 `portfolio.md`를 `docs/incoming/<id>.md`에 둔다
2. [7. 데이터 스키마] 형식에 맞춰 `src/data/projects.js`에 항목 추가
3. `featured` 여부 결정 — **대표작은 3개 제한.** 넣으려면 기존 하나를 내린다
4. `category` 지정 (`work` / `automation` / `side`)
5. `status` 지정 (`active` / `done` / `on-hold`) — 해당 없으면 생략
6. 비어 있는 섹션은 해당 탭을 렌더링하지 않는다 ([6. 프로젝트 상세 페이지] 참고)
7. **변환 확인 후 `docs/incoming/<id>.md`는 삭제한다**
   → 영구 보관하면 프로젝트마다 이중 관리 지점이 하나씩 늘어난다.
     원본은 그 프로젝트 레포에 남아 있다

## 변환 시 지켜야 할 것
- **`portfolio.md`에 없는 내용을 채워 넣지 않는다.**
  이슈가 비어 있으면 이슈 탭이 없는 프로젝트로 처리한다
- 날짜가 없는 기록을 `devLog`(날짜 필수)로 넣지 않는다.
  주제별 기록이면 `retrospective`로 넣는다
- 실무(`work`) 프로젝트는 고객사 정보가 섞이지 않았는지 확인한다

---

# 11. 레퍼런스

> **Claude Code가 실제로 열어볼 수 있는 파일 경로를 적는다.**
> 레포 밖에 있는 자료는 요약해서 이 문서 안에 옮긴다.

## 레포 내 문서
| 경로 | 내용 |
|---|---|
| `CLAUDE.md` | 이 문서. 프로젝트의 유일한 공유 기억 |
| `portfolio.md` | 이 프로젝트의 기획·이슈·개발 일지 기록 |
| `docs/nocturne/styles.css` | Nocturne 다크 토큰 원본 |
| `docs/nocturne/styles-light.css` | Nocturne 라이트 토큰 원본 |
| `docs/mockup.html` | Claude Design 생성 목업 (참고용) |

## 다른 레포
| 레포 | 내용 |
|---|---|
| `LimJaeSub/template` | 새 프로젝트용 CLAUDE.md · portfolio.md 템플릿 (private) |

> ⚠️ **목업 HTML은 참고 자료이지 정답이 아니다.**
> 목업에는 이 문서의 결정과 충돌하는 부분이 있다 (상단 헤더, 모달 방식 등).
> 충돌 시 항상 [4. 결정 기록]이 우선한다.

> ⚠️ Nocturne CSS를 그대로 import 하지 않는다.
> 토큰값만 가져와 Tailwind `@theme`으로 정의한다 ([8. 코딩 컨벤션] 참고).

## 디자인 시스템 출처
- Claude Design에서 생성 (디자인 시스템명: Nocturne)
- 핵심 토큰은 [8. 코딩 컨벤션]에 전사되어 있으므로, 원본 파일이 없어도 작업 가능

## 외부 링크
- GitHub: https://github.com/LimJaeSub/Portfolio-Website
- 배포 URL: https://jasubwebsite.vercel.app
- Tailwind v4 문서: https://tailwindcss.com/docs
- React Router 문서: https://reactrouter.com

---

# 12. 환경 셋업 / 인수인계

> 다른 PC나 환경에서 이어서 작업할 때 참고

## 환경 — 개인 PC (집)

> 프리셋 출처: `LimJaeSub/template`의 `env-home.md`
> ⚠️ 2026-09-17 확인 시점에 그 레포에는 `CLAUDE-template.md` · `portfolio-template.md` ·
> `README.md`만 있다. `env-home.md`는 아직 없으므로 이 섹션이 사실상 원본이다.
> 템플릿화할 때 이 내용을 그 레포로 올릴 것.

- 위치: 개인 PC (집)
- 네트워크: 일반 인터넷 연결
- 저장소: GitHub **public** (`LimJaeSub/Portfolio-Website`)
- 작업자: 임재섭 단독
- 배포: Vercel

### 이 환경에서 자유로운 것
- 공개 레포에 push
- npm 패키지 자유 설치
- 클라우드 서비스 사용 (Vercel, 예정된 Firebase 등)
- 외부 API 호출

### 그래도 지킬 것
- **회사에서 얻은 정보를 반입하지 않는다** — 고객사명, 제품명, 사내 경로, 서버 IP
  → 실무(`work`) 프로젝트를 등록할 때 특히 주의 ([7. 데이터 작성 규칙])
- 개인 연락처는 이메일까지만 (전화번호 노출 금지 — [4] 20번)
- API 키·토큰은 `.env`에 두고 `.gitignore`에 포함
  → `.gitignore` 69~71행에 `.env` / `.env.*` / `!.env.example`이 이미 있다 (2026-09-17 확인)
  → Phase 6 Firebase 도입 시점에 실제로 필요해진다
- 커밋 전 `git diff`로 민감 정보가 섞이지 않았는지 확인

## 인수인계 메모

> 갱신 2026-10-19 — **Phase 6 진행 중.** 집 데스크톱에서 환경 복구 후 PW-22까지 진행했다

### ⚠️ 대화 세션은 따라오지 않는다

Claude Code의 대화 기록과 메모리는 레포가 아니라 **그 PC**에 있다
(`~/.claude/projects/<경로로 만든 폴더명>/`). 폴더명이 프로젝트 경로에서
만들어지므로 clone 위치가 다르면 빈 세션으로 시작한다.

**그래서 이 문서가 유일한 인계 수단이다.** 새 세션은 여기 적힌 것만 안다.

### 지금 상태
- `main` 브랜치, `origin/main`과 동기화. 린트·빌드 통과, **Playwright 51개 통과**
- Vercel 배포 중 (URL은 [11. 레퍼런스] 참고)
- CI 동작 확인 완료 — 일부러 실패를 넣어 파이프라인 전체를 검증했다
  (잡 실패 / 그래도 결과 갱신 / 되커밋이 연쇄를 안 부름 / `source: ci` 구분)
- 이슈 24건 (Done 16 / In Progress 1 / To Do 7). Bug 2건은 PW-12·PW-13

**Phase 6은 여기까지 됐다**

| 이슈 | 상태 | 내용 |
|---|---|---|
| PW-21 | Done | 서비스 계정 키 차단 패턴 — `git check-ignore`로 7건 차단·0건 오탐 확인 |
| PW-14 | Done | `firebase@13` 설치, `src/data/firestore.js`에 초기화 + `db` export |
| PW-23 | **In Progress** | 읽기 규칙만 게시. `roles/{uid}` 쓰기 규칙은 PW-19 이후 |
| PW-22 | Done | 시드 스크립트 — `npm run seed`. 5건 기록 후 클라이언트 SDK(비로그인)로 읽어 필드 단위 일치 확인 |
| PW-17 | 다음 | 훅 2종 + 페이지 교체. 이관 후 번들 크기 측정 (결정 63) |

**Firebase 현황** (콘솔 작업은 PM이 완료)

```
프로젝트   portfolio-website-215e3   ·   Spark(무료) — Phase 8까지 충분
Firestore  projects 컬렉션 5건 (2026-10-18 시드). 사이트는 아직 읽지 않는다 (PW-17 전)
규칙       projects 읽기 공개 / 쓰기 차단.  firestore.rules 가 원본
인증       Google 로그인 활성화됨 (아직 코드 없음 — PW-19)
```

규칙은 **검증까지 마쳤다.** 읽기 성공만으로는 테스트 모드와 구분되지 않아
거부 경로도 함께 확인했다 — `projects` 쓰기와 규칙에 없는 `roles` 읽기가
둘 다 `permission-denied`다. 자세한 것은 `devLog` 2026-10-16.

**번들 크기** — 이관 전 `gzip JS 99.15 kB`([8] 참고). 현재 `99.88 kB`인데
Firebase 때문이 아니라 `projects.js`에 일지가 늘어서다. `firestore.js`를
아직 아무도 import하지 않아 **트리셰이킹된다.** 결정 63의 이관 후 수치는
훅을 붙이는 **PW-17 시점**에 재야 의미가 있다.

### 넘겨받으면 먼저 할 것

> 2026-10-18 작업 PC를 옮겼다. 2번과 6번이 빠뜨리기 쉽다.

1. `npm install`
2. **`npx playwright install chromium`** — 필수.
   브라우저 바이너리는 레포에도 `node_modules`에도 없다.
   OS 사용자 폴더(`~/AppData/Local/ms-playwright`)에 따로 깔린다.
   **새 PC에서는 반드시 다시 받아야 한다**
3. `npm test` — 프로덕션 빌드 후 4173 포트에서 검증한다.
   개발 서버를 따로 띄울 필요 없다 (`playwright.config.js`의 `webServer`가 처리)
4. `npm run dev` — **5173이 다른 프로젝트에 점유돼 있으면 Vite가 5174 등으로 자동 이동한다.** 터미널에 찍힌 주소를 확인할 것
5. [3. 현재 상태]와 [4. 결정 기록]을 읽을 것
6. **서비스 계정 키를 새로 내려받을 것** (Phase 6 시드에 필요)
   - `.gitignore`에 걸려 있어 **따라오지 않는다.** 이게 정상 동작이다
   - 콘솔 → ⚙️ 프로젝트 설정 → 서비스 계정 → 새 비공개 키 생성
   - `scripts/secrets/`에 두고 **파일명을 바꾸지 말 것** — 콘솔 기본 이름이
     패턴에 걸린다. 둔 뒤 `git check-ignore -v <파일명>`으로 확인한다
   - Firebase 웹 설정값은 반대다. 비밀이 아니라 `firestore.js`에 그대로 있다 (결정 59·64)

### 확인이 끝나지 않은 항목

| 항목 | 상태 |
|---|---|
| `firestore.rules` ↔ 콘솔 일치 | **자동으로 확인할 수단이 없다.** CLI를 쓰지 않아 콘솔에 직접 붙여넣는다. 콘솔에서 먼저 고치면 파일이 거짓말을 한다 — 규칙을 바꿀 때는 파일을 먼저 고칠 것 |
| 사이트가 Firestore를 읽는 것 | 아직 아니다. 훅이 없어 화면은 여전히 `projects.js`를 그린다 (PW-17) |
| 이관 후 번들 크기 | PW-17 시점에 측정 (결정 63) |

> 2026-10-13 아래는 전부 해소.
> - 칸반 4컬럼(1280~390px), `On Hold`·배지 색상 — 다크·라이트 스크린샷 확인
> - 회고(`retrospective`) 렌더링 — "AI와 일하는 법"에 회고 4건이 들어가면서
>   처음으로 화면에 그려졌다. 탭 이름이 '회고'로 뜨고 날짜 없이 주제별로 나온다.
>   2026-09-16에 고친 분기가 실제로 동작하는 것을 확인했다

### 알아둘 것
- **PowerShell에서 `npm`이 막히면** 실행 정책 문제다. `npm.ps1`을 로드할 수 없다는 에러가 나면
  `npm.cmd` / `npx.cmd`로 쓰거나, `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`로 푼다.
  Git Bash나 cmd에서는 그냥 된다 ([12. 알려진 이슈] 4번과 같은 계열)
- **git identity가 이 레포에만 설정돼 있다** (`재섭 <wotjw734843@gmail.com>`).
  전역 설정이 비어 있어 커밋이 막혔던 이력이 있다.
  새 환경에서 같은 증상이 나면 `git config user.email`부터 확인할 것
- Wanted·CI/CD의 `period: '2026.01'`은 다른 레포에서 진행돼
  이 레포 이력으로는 확인할 수 없는 값이다. 임재섭이 직접 지정했다
- `portfolio.md`와 `src/data/projects.js`는 **같은 내용을 두 곳에 둔 상태**다.
  한쪽만 고치면 어긋난다. `portfolio.md`를 먼저 고치고 `projects.js`에 반영하는 순서를 지킬 것
- 테스트는 **데이터 주도**라 `projects.js`에 프로젝트를 추가하면 테스트가 자동으로 늘어난다.
  테스트 파일을 고칠 일이 없다 (결정 42)
- **"전부 통과"를 그대로 믿지 말 것.** 2026-09-29에 셀렉터와 탭 조건을 일부러 깨뜨려
  7개가 실패하는 것을 확인했다. 새 테스트를 추가할 때도 같은 확인을 한 번 거칠 것 (결정 45)
- 테스트가 쓰는 `id`는 화면 기능도 겸한다. `id`를 바꾸면 `tests/`도 같이 고쳐야 한다
- **전부 통과하는 데이터로는 실패 표시 경로를 검증할 수 없다.**
  `test-results.spec.js`는 응답을 가로채(`page.route`) 실패·에러 화면을 따로 확인한다.
  2026-09-30에 이 경로가 없을 때 변이가 안 잡히는 것을 확인하고 추가했다

## 필수 요구사항
- Node.js LTS (기존 개발 환경 기준 v24.14.0)
- npm (v11.9.0)
- Git
- VSCode (권장)

## 최초 셋업
```bash
git clone https://github.com/LimJaeSub/Portfolio-Website.git
cd Portfolio-Website
npm install
npm run dev
# → http://localhost:5173 (점유 중이면 5174 등으로 자동 이동)
```

## 주요 명령어
```bash
npm run dev      # 개발 서버 실행
npm run build    # 프로덕션 빌드
npm run preview  # 빌드 결과 미리보기
```

## 알려진 이슈 / 주의사항

### 1. Vite 버전 충돌 (Tailwind 설치 시)
Vite 8은 Tailwind가 지원하지 않는다.
`npm install -D tailwindcss @tailwindcss/vite` 실행 시 `ERESOLVE` 에러 발생.

```bash
npm install -D vite@7 --legacy-peer-deps
npm install -D @vitejs/plugin-react@4 --legacy-peer-deps
npm install -D tailwindcss @tailwindcss/vite
```
- `@vitejs/plugin-react@6`은 Vite 8을 요구하므로 반드시 v4로 다운그레이드
- 새 환경에서는 `npm install`만 하면 package.json 고정 버전이 설치되므로 문제없음

### 2. Tailwind v4 설정 방식
v3와 v4는 설정 방식이 다르다.
- **v4에서는 `tailwind.config.js`가 필요 없다.**
- `postcss.config.js`가 있으면 충돌 → 삭제할 것
- `src/App.css`에는 아래 한 줄만 있으면 된다
  ```css
  @import "tailwindcss";
  ```
- `vite.config.js`에 플러그인 등록 필수
  ```js
  import { defineConfig } from 'vite'
  import react from '@vitejs/plugin-react'
  import tailwindcss from '@tailwindcss/vite'

  export default defineConfig({
    plugins: [react(), tailwindcss()],
  })
  ```

### 3. App.css import 누락 주의
`src/main.jsx`에 아래 줄이 없으면 Tailwind 스타일이 전혀 적용되지 않는다.
```js
import './App.css'
```

### 4. Windows PowerShell 사용 시
- `rm` 미동작 → `Remove-Item` 사용
- Git 기본 브랜치가 `master`일 수 있음 → `git branch -M main`
- **`npm` 실행이 막힘** — `npm.ps1 파일을 로드할 수 없습니다` 에러.
  실행 정책이 `Restricted`(기본값)면 npm의 `.ps1` 래퍼를 못 읽는다. 위치 문제가 아니다.

  ```powershell
  Get-ExecutionPolicy -List          # CurrentUser가 Undefined면 이 증상
  npm.cmd test                       # 설정을 안 바꾸고 우회
  Set-ExecutionPolicy -Scope CurrentUser RemoteSigned   # 영구 해결 (보안 설정 변경)
  ```
  Git Bash·cmd에서는 그대로 동작한다

### 5. 스크롤 스냅
**`App.css`에 있지 않다.** `src/pages/Home.jsx`의 래퍼 `<main>`에 Tailwind 유틸로 걸려 있다.

```jsx
<main className="h-screen snap-none overflow-y-auto md:snap-y md:snap-mandatory">
```

각 섹션은 `min-h-screen` + `md:snap-start md:snap-always`가 전제다.

- 전역(`html`)에 걸면 목록·상세 페이지까지 스냅이 따라온다. 그래서 Home 래퍼로 옮겼다
- 모바일(`md` 미만)은 스냅을 해제한다 — 콘텐츠가 뷰포트보다 길 때 잘리지 않도록 ([4. 결정 기록] 18번)
- 섹션 높이 규칙을 바꾸면 스냅 동작이 깨진다

### 6. Vercel 배포 시 라우팅
React Router 사용 시 `/projects/xxx`로 직접 접근하면 404가 발생한다.
프로젝트 루트에 `vercel.json` 추가 필요.
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

### 7. `roles/{uid}` 문서가 없으면 쓰기가 조용히 실패한다 (Phase 6~)

보안 규칙이 `roles/{uid}`를 읽어 `admin == true`를 확인한다 (결정 58).
**문서 자체가 없으면 `get()`이 실패하고 규칙이 거부로 평가된다.**

- 로그인은 정상이고 `/admin`도 열린다. **쓰기만** `permission-denied`로 막힌다
- 콘솔을 열지 않으면 "저장했는데 안 된다"로만 보인다

```
확인  Firebase 콘솔 → Firestore → roles 컬렉션에 내 UID 문서가 있는지
      (UID는 Authentication 탭에서 본다)
해결  roles/{내 UID} → { admin: true, demo: false }  — 콘솔에서 직접 만든다
```

Phase 6에는 쓰기 UI가 없어 드러나지 않는다. **Phase 7 첫 저장에서 터진다.**
그래서 작업 순서 9번에서 문서를 미리 만들고 쓰기를 한 번 시험한다.

### 8. CI가 Firestore에 의존한다 (Phase 6~)

결정 60의 폴백 배너 단언 때문에 **CI가 실제로 Firestore에 도달해야 한다.**
Phase 5까지는 외부 의존이 없었다.

| 실패 지점 | 원인 |
|---|---|
| `afterEach`의 `#fallback-banner`만 | 시드 드리프트 또는 Firestore 연결 실패. **코드는 정상** |
| 테스트 본문 | 실제 회귀 |

```
1. 배포된 사이트를 열어 폴백 배너가 보이는지 — 보이면 Firestore 쪽 문제
2. 콘솔에서 Firestore 상태 확인
3. npm run seed를 마지막으로 돌린 시점 확인
```

재시도로 가리지 않는다. 폴백이 켜졌다는 것은 실제로 알아야 할 사실이다.

### 9. 시드를 안 돌린 채 push하면 CI가 빨개진다 (Phase 6~)

`projects.js`를 바꾸고 `npm run seed`를 빠뜨린 경우다. **가장 흔한 Phase 6 실패다.**
증상은 위 8번의 첫 행과 같다.

```bash
npm run seed
# 빈 커밋으로 CI 재실행하거나 다음 push를 기다린다
```

되돌릴 때도 마찬가지다 — `git revert` 후 `npm run seed` (결정 66).
`scripts/.backup/`에 직전 덤프가 있다.

### 10. 로컬 테스트가 **옛 빌드**를 상대로 돌 수 있다

`playwright.config.js`의 `webServer`는 `npm run build && npm run preview`지만
`reuseExistingServer: !process.env.CI`가 함께 걸려 있다.
**4173에 서버가 이미 떠 있으면 command를 실행하지 않는다 — 빌드까지 건너뛴다.**

```bash
netstat -ano | grep ":4173.*LISTEN"        # 남은 서버 확인
# PowerShell: Stop-Process -Id <PID> -Force
```

- `projects.js`를 바꾼 뒤 테스트가 **옛 데이터 기준으로** 통과하거나 실패한다
- CI는 `process.env.CI`가 있어 항상 새로 빌드한다 → **로컬에서만 생긴다**
- 그래서 "로컬은 통과, CI는 실패"가 아니라 **그 반대**로 나타난다

> ⚠️ **빨갛게 드러나면 운이 좋은 경우다.**
> 데이터를 되돌리거나 테스트를 느슨하게 고쳤다면 옛 번들이 **조용히 통과시킨다.**
> 데이터를 만진 뒤 결과가 이상하면 코드보다 **빌드 산출물의 나이**를 먼저 의심한다.

## 배포 환경
- 플랫폼: Vercel
- GitHub 연동으로 `main` 브랜치 push 시 자동 배포
- 빌드 명령어: `npm run build`
- 출력 디렉토리: `dist`

## 관련 링크
- GitHub: https://github.com/LimJaeSub/Portfolio-Website
- 배포 URL: https://jasubwebsite.vercel.app

---

# 13. 이 문서의 유지보수

> **CLAUDE.md도 코드다.** 방치하면 썩고, 틀린 문서는 없는 문서보다 해롭다.

## 갱신 시점
| 언제 | 무엇을 |
|---|---|
| 작업 끝날 때마다 | [3. 현재 상태] |
| 방향을 정했을 때 | [4. 결정 기록] — 이유까지 |
| 새 패턴이 자리잡았을 때 | [8. 코딩 컨벤션] |
| 막혔다 풀었을 때 | [12. 환경 셋업] 알려진 이슈 |

## 정리 신호
아래에 해당하면 문서를 손볼 때다.

- **빈 섹션이 있다** → 삭제한다. 제목만 남은 섹션은 AI를 혼란스럽게 한다
- **문서와 실제 코드가 다르다** → 문서를 고친다. 실제가 정답이다
- **AI가 같은 실수를 반복한다** → 규칙이 없거나, 있어도 묻혀 있다
- **길어서 안 읽힌다** → 별도 파일로 뺀다

## 넣지 말아야 할 것
- **AI가 읽어도 할 수 있는 게 없는 내용** — 개인 할 일, 학습 메모
  → 별도 파일로 분리하고, 여기엔 "그 파일에 쓴다"는 규칙만 남긴다
- **지금 쓰이지 않는 규칙** — 미리 정해둔 컨벤션은 대부분 죽은 규칙이 된다
  → 실제 코드가 나온 뒤 그 패턴을 보고 적는다

## 현재 알려진 부채
- [8. 코딩 컨벤션]의 네이밍·import 규칙을 2026-09-16 리뉴얼 후 코드와 대조 완료.
  2026-09-16 `docs/portfolio-template.md` 삭제 — `LimJaeSub/template` 레포의 사본과
  내용이 동일해 중복이었다. 빈 양식의 정본은 그 레포다

---

# 14. 로드맵 (Phase)

- **Phase 1** ✅ React 골격 완성 (섹션 4개 + SideNav)
- **Phase 2** ✅ 디자인 리뉴얼 + React Router + 프로젝트 상세 페이지
- **Phase 3** ✅ Vercel 배포
- **Phase 4** ✅ Redux Toolkit (다크모드 토글)
- **Phase 5** ✅ Playwright E2E 테스트 + CI + **최신 결과 사이트 표시**
  - 데이터 주도 테스트 ([8. 테스트 전략])
  - GitHub Actions에서 실행 → JSON 리포터 결과를 `public/test-results.json`에 커밋
  - 사이트가 그 파일을 fetch해 최신 통과/실패를 표시
  - **백엔드 없이 여기까지 된다.** Firebase 도입 전에 보여줄 것이 생긴다
- **Phase 6** 🔲 Firebase Auth (관리자 로그인) + Firestore 이관
- **Phase 7** 🔲 관리자 페이지 — 사이트에서 직접 이슈/일지/완료조건 편집
  - **착수 전 필수:** 테스트를 빌드 시 스냅샷 방식으로 전환 (결정 53)
  - **착수 전 필수:** 시드 봉인 또는 역방향 내보내기 결정 (결정 52)
  - **착수 전 필수:** 테스트용 Firestore 분리 — 에뮬레이터 권장 (결정 67)
    → 안 하면 CI가 돌 때마다 라이브 데이터가 테스트 픽스처로 덮인다
  - 데모 계정은 `roles/{uid}`에 문서 추가로 처리 (결정 58)
  - 저장 실패를 **화면에 표시한다.** `permission-denied`는 네트워크 오류와 구분해 안내
- **Phase 8** 🔲 AI 테스트 생성 + 실행 버튼 + 결과 이력
  - 관리자 페이지 입력 → Claude API → Playwright 코드 생성 → **사람 승인 후** 저장
  - GitHub Actions `workflow_dispatch` 호출로 실행 버튼
  - Firestore에 실행 이력 축적 → 통과율 추이 표시
  - 상세는 [8. AI 테스트 생성] 참고
- **Phase 9** 🔲 Firebase REST API 자동화 테스트
- **Phase 10** 🔲 `portfolio.md` 업로드 → 프로젝트 자동 등록
  - 관리자 페이지에서 마크다운을 올리면 파싱해 Firestore에 저장
  - 지금은 Claude Code가 수동 변환하는 단계를 대체
  - Phase 7(관리자 페이지)과 Phase 6(Firestore)이 선행되어야 함
  - 파싱 실패·필드 누락 시 어떻게 알릴지가 설계 포인트

> Phase 6에서 `projects.js` 하드코딩 데이터를 Firestore로 이관한다.
> [7. 데이터 스키마]는 그대로 컬렉션 구조로 옮기는 것을 전제로 설계되었다.

> **Phase 5를 Phase 6보다 먼저 하는 이유:** 데이터 출처를 갈아끼우는 변경은
> 화면이 조용히 깨질 수 있다. 그 직전에 회귀 테스트가 있어야 잡힌다.
