# HANDLING.md — 인수인계 (2026-12-01)

> 다른 PC에서 이어서 작업하기 위한 메모. **CLAUDE.md를 대체하지 않는다.**
> CLAUDE.md §3·§12의 일부가 PW-17 진행을 따라가지 못해 **오래된 상태**다.
> 이 파일은 그 차이를 메우고, CLAUDE.md가 갱신되면 지운다.

읽는 순서: **이 파일 → CLAUDE.md §1 → §3 → §4 → §12**

---

## 1. 새 PC에서 먼저 할 것

CLAUDE.md §12 "넘겨받으면 먼저 할 것"과 같다. 빠뜨리기 쉬운 것만 다시 적는다.

1. `npm install`
2. `npx playwright install chromium` — 브라우저는 레포에 없다. 새 PC마다 받는다
3. **서비스 계정 키를 새로 받는다** — `.gitignore`에 걸려 있어 따라오지 않는다 (정상)
   - Firebase 콘솔 → ⚙️ 프로젝트 설정 → 서비스 계정 → 새 비공개 키 생성
   - `scripts/secrets/`에 **파일명 그대로** 둔다. 폴더 안 JSON은 정확히 1개여야 한다
   - `git check-ignore -v scripts/secrets/<파일명>`으로 차단 확인
   - 키는 PC마다 따로 만들고 따로 폐기할 수 있다. 안 쓰는 PC의 키는 콘솔에서 지운다
4. `npm test` 전에 4173 포트가 비어 있는지 확인 (CLAUDE.md §12 알려진 이슈 10)
5. PowerShell에서 `npm`이 막히면 `npm.cmd` 또는 Git Bash (§12 알려진 이슈 4)
6. 이 PC에서는 `python`이 Windows 스토어 바로가기라 실행되지 않았다. 스크립트는 Node로 돌렸다

> Claude Code 대화 기록·메모리는 PC에 남는다. **새 PC의 세션은 이 파일과 CLAUDE.md만 안다.**
> 새 세션을 시작하면 "HANDLING.md 먼저 읽어"라고 말할 것.

---

## 2. 지금 상태

- `main` = `origin/main` (`25fc701`), 작업 트리 깨끗함
- 린트·빌드 통과, Playwright **51개 통과** (CI `05edef9` 기준 성공)
- **Firestore 5건 = `projects.js`** — 2026-11-12 시드 직후 필드 단위로 비교해 일치 확인
- 사이트는 **이미 Firestore를 읽는다** ← CLAUDE.md §12는 "아직 아니다"라고 적혀 있다 (오래된 정보)

### PW-17 진행 상황 (CLAUDE.md에 아직 반영 안 됨)

| 단계 | 상태 | 커밋 | 내용 |
|---|---|---|---|
| 1 | ✅ | `2b98311` | 시드에 `order` 필드 추가. Firestore가 id 알파벳순으로 돌려주므로 화면 순서 보존용 |
| 2 | ✅ | `98dfd3e` | `useProjects` 훅 + 목록 페이지 교체 |
| 3 | ✅ | `6f41f14` | `useProject` 훅 + 홈·상세 페이지 교체 |
| 4 | ✅ | `a574024` `8ce2d38` | 8초 타임아웃, 실패 시 번들 폴백 + 상단 배너, 1.5초 넘으면 느린 로딩 안내줄 |
| 5 | **다음** | — | 테스트 (아래 3번) |
| 6 | 대기 | — | 번들 크기 기록, 이슈·문서 마감 (아래 3번) |

새로 생긴 파일 — CLAUDE.md §5 구조도에 아직 없다

```
src/data/useProjects.js        전체 목록 훅 (Home, ProjectList)
src/data/useProject.js         단건 훅 (ProjectDetail)
src/components/StatusBanner.jsx  폴백 배너(#fallback-banner) + 느린 로딩 안내줄(#loading-banner)
src/components/CardSkeleton.jsx  로딩 스켈레톤 카드
```

### 구현 중 정한 것 — 결정 기록(§4) 후보, 아직 미등록

- **`getDocsFromServer` / `getDocFromServer`만 쓴다.** 일반 `getDocs`는 서버에 못 닿으면
  에러 대신 빈 캐시(0건)를 돌려줘서 실패가 "프로젝트 없음"으로 보인다 (PW-25, devLog 2026-10-19)
- 시드가 `order` 필드를 붙이고 훅이 `orderBy('order')`로 읽는다
- 데이터 상태 안내는 **화면 맨 위 한 줄**(`StatusBanner`, `z-[45]`)이 전담한다.
  SideNav(`z-40`)보다 위, 테마 토글(`z-50`)보다 아래 — 토글을 가리지 않는다
- 느린 로딩 안내는 1.5초 뒤에만 보인다. 그 전에는 스크린리더용(`sr-only`)으로만 존재

---

## 3. 다음 작업

### ① PW-17 5단계 — 테스트 (PW-24)

CLAUDE.md §8 "Firestore 이관 사양 › 테스트"와 작업 순서 6·7번 그대로다.

- 데이터 주도 spec에 `afterEach`로 `#fallback-banner` 부재 단언 (결정 60)
- `tests/data-source.spec.js` 신설 — 폴백·로딩·실패를 `page.route`로 (결정 61)
- 카드 순서 = `projects.js` 순서 확인 (1단계 `order`의 회귀 방지)
- **변이 확인 필수** — Firebase 설정값을 망가뜨려 afterEach가 실제로 실패하는지 본다.
  확인 후 원복. 망가뜨린 상태를 커밋하지 않는다

> ⚠️ 부재 단언 함정: 로딩 중에는 `toHaveCount(0)`이 즉시 통과한다.
> 데이터 도착(예: h1 제목)을 먼저 기다린 뒤 단언한다. `tests/projects.spec.js`의
> `waitForProject`가 그 예다. 2026-10-19 변이로 실제로 한 건이 빠져나갔었다

### ② PW-17 6단계 — 마감

- **이관 후 번들 크기 기록** (결정 63). 이관 전 gzip JS 99.15 kB → 현재 약 246 kB
  (`npm run build` 출력의 gzip 값을 CLAUDE.md §8 "이관 전 번들 크기" 옆에 적는다)
- 이슈 상태 정리 — `portfolio.md` → `projects.js` → `npm run seed` 순서 (§9)
  - PW-17, PW-24 → Done (5단계 후)
  - **PW-16(데이터 이관), PW-18(로딩·실패 처리)은 실제로 끝났는데 `To Do`로 남아 있다**
  - PW-15(스키마 생성)는 시드로 대체됐는지 PM 판단 필요
- CLAUDE.md §3 · §5 · §12 갱신, 위 "결정 기록 후보" 등록 여부 PM 결정

### ③ 그 뒤 Phase 6 남은 것

- PW-19 / PW-20 — Google 로그인, `authSlice`, `/login`·`/admin`, `RequireAuth`
- PW-23 — `roles/{uid}` 문서 생성 → 쓰기 규칙 → 콘솔에서 쓰기 1회 시험 (§12 알려진 이슈 7)

---

## 4. PM 쪽 대기 항목

- **devLog 귀속 정리 6번** — PM이 직접 확인 중. 1~5번은 `05edef9`에 반영 완료.
  남은 것으로 알려진 두 가지:
  - "AI와 일하는 법" 회고 "검토는 꼼꼼해서가 아니라…"의 **"셋은 내가 찾았다"에서 '나'는 Claude Code**다
  - 같은 프로젝트 성과의 "결정 기록 51건"은 현재 69건 — 숫자가 오래됐다
- **`demo/loading-banner` 브랜치** (원격에도 있음) — 일부러 Firestore를 망가뜨린 데모용.
  **절대 병합 금지.** 데모 확인이 끝났으면 삭제한다
  ```bash
  git push origin --delete demo/loading-banner
  git branch -D demo/loading-banner
  ```
- Wanted · CI/CD 회고 작성 (CLAUDE.md §3, PM이 직접)

---

## 5. 절대 하지 말 것

- `scripts/secrets/`의 키를 커밋하지 않는다 (Firestore 규칙을 전부 우회하는 전권 키)
- `projects.js`를 바꾸고 `npm run seed`를 빠뜨리지 않는다 — 5단계 후에는 CI가 빨개진다
- 테스트 변이·데모용 파손을 `main`에 커밋하지 않는다
- 이 파일을 CLAUDE.md 대신 갱신하지 않는다. **정보의 정본은 CLAUDE.md다**
