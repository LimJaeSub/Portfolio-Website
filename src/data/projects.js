/*
 * 프로젝트 데이터. Phase 6에서 Firestore로 이관 예정이므로 스키마를 그대로 유지한다.
 *
 * 작성 규칙 (CLAUDE.md 7. 데이터 작성 규칙)
 * - 실제로 진행한 작업만 기록한다. 없는 이슈/스프린트/일지는 만들지 않는다.
 * - 데이터가 없는 필드는 비워둔다. 상세 페이지가 해당 탭을 렌더링하지 않는다.
 */

export const CATEGORY_LABELS = {
  work: '실무',
  automation: '자동화',
  side: '사이드',
}

export const projects = [
  {
    id: 'wanted-automation',
    title: 'Wanted 자동화 테스트',
    summary: 'Wanted 홈페이지 Selenium 자동화 테스트',
    category: 'automation',
    featured: true,
    status: 'done',
    tags: ['Selenium', 'pytest', 'POM'],
    period: '2026.01',
    github: 'https://github.com/LimJaeSub/QA-Portfolio-Wanted',
    demo: '',

    overview: {
      description:
        'Wanted 홈페이지를 대상으로 Selenium WebDriver와 pytest를 활용한 E2E 자동화 테스트를 구현했습니다. POM 패턴을 적용해 유지보수성을 높였습니다.',
      achievements: [],
    },

    // 기획·설계 / 이슈 보드 산출물 없음 — 해당 탭은 노출되지 않는다
    design: null,
    sprints: [],
    issues: [],
    retrospective: [], // 회고 미작성 (CLAUDE.md 3. 미확정 사항)
  },
  {
    id: 'cicd-pipeline',
    title: 'CI/CD 파이프라인',
    summary: 'automationexercise.com 대상 CI/CD 구축',
    category: 'automation',
    // 2026-09-17 대표작에서 내림 — TeamTodo를 올리기 위해 (3개 제한)
    featured: false,
    status: 'done',
    tags: ['Selenium', 'pytest', 'GitHub Actions', 'Allure'],
    period: '2026.01',
    github: 'https://github.com/LimJaeSub/qa-automation-pipeline',
    demo: '',

    overview: {
      description:
        'GitHub Actions를 통한 CI/CD 파이프라인을 구축하고, Allure Report로 테스트 결과를 시각화했습니다.',
      achievements: [],
    },

    design: null,
    sprints: [],
    issues: [],
    retrospective: [],
  },
  {
    id: 'portfolio-website',
    title: '포트폴리오 사이트',
    summary: '기획 → 개발 → 테스트 → 배포 SDLC 연습',
    category: 'side',
    featured: true,
    status: 'active',
    tags: ['React', 'Tailwind', 'Playwright', 'Jira'],
    period: '2026.03 ~ 진행 중',
    github: 'https://github.com/LimJaeSub/Portfolio-Website',
    demo: 'https://jasubwebsite.vercel.app',
    // CI가 갱신하는 최신 E2E 결과. 이 필드가 있는 프로젝트만 개요 탭에 결과를 그린다
    testResults: '/test-results.json',

    overview: {
      description:
        '기획부터 배포까지 SDLC 전 과정을 직접 밟아보는 프로젝트입니다. Jira/Confluence로 관리하던 산출물을 외부 링크로 거는 대신, 기획 문서·이슈 보드·개발 일지를 이 사이트 안에 직접 구현해 노출합니다.',
      achievements: [
        '안전망이 실제로 동작하는지 확인 — 일부러 실패하는 테스트를 넣어 CI가 실패를 숨기지 않고, 결과 갱신 단계가 건너뛰어지지 않는지 검증',
        '통과하던 테스트가 아무것도 검증하지 않던 문제를 변이로 드러내고, 실패가 섞인 데이터를 주입해 보강',
        '"데이터 없음"과 "읽기 실패"를 같은 화면으로 처리하지 않도록 구분',
        '보안 규칙에서 허용된 읽기뿐 아니라 거부돼야 할 쓰기도 함께 검증',
        'CSS Scroll Snap만으로 라이브러리 없이 풀페이지 스크롤 구현',
        'IntersectionObserver로 현재 섹션을 추적하는 사이드 내비게이션 구현',
        'Tailwind CSS v4의 @theme으로 디자인 시스템 토큰을 정의하고 CSS 변수 교체 방식으로 다크/라이트 구성',
      ],
    },

    design: {
      purpose:
        'QA 엔지니어로서의 경력과 프로젝트를 소개하되, 결과물만 나열하지 않고 그 결과에 이르는 과정 — 기획, 이슈 관리, 트러블슈팅 — 을 함께 보여주는 것이 목표입니다.',
      elements: [
        '메인: 자기소개 / 경력·자격 / 대표 프로젝트 3개 / 기술 스택',
        '프로젝트 목록: 카테고리(실무·자동화·사이드) 필터',
        '프로젝트 상세: 개요 / 기획·설계 / 이슈 보드 / 개발 일지 탭',
      ],
      layout:
        '최대 폭 1180px, 좌측 정렬. 메인은 섹션 단위 스크롤 스냅을 적용하고 우측에 고정 리모콘 내비게이션을 둔다. 상단 헤더는 내비게이션과 기능이 중복되어 두지 않는다. 목록·상세 페이지는 일반 스크롤.',
      acceptanceCriteria: [
        { text: '메인 섹션 4개가 정상 표시된다', done: true },
        { text: '우측 내비게이션으로 섹션 간 이동이 된다', done: true },
        { text: 'Nocturne 디자인 토큰으로 전체 스타일이 통일된다', done: true },
        { text: '프로젝트 카드 클릭 시 상세 페이지로 이동한다', done: true },
        { text: '산출물이 없는 프로젝트는 해당 탭이 노출되지 않는다', done: true },
        { text: '다크/라이트 토글이 동작한다', done: true },
        { text: 'Vercel에 배포되어 외부에서 접속된다', done: true },
        { text: 'Playwright E2E 테스트가 통과한다', done: true },
      ],
    },

    // 스프린트는 CLAUDE.md 14. 로드맵의 Phase를 그대로 사용한다
    sprints: ['Phase 1', 'Phase 2', 'Phase 3', 'Phase 4', 'Phase 5', 'Phase 6'],

    issues: [
      { id: 'PW-1', title: 'Vite + React 프로젝트 초기 셋업', type: 'Task', status: 'Done', sprint: 'Phase 1' },
      { id: 'PW-2', title: 'MyPage(Hero) 섹션 구현', type: 'Story', status: 'Done', sprint: 'Phase 1' },
      { id: 'PW-3', title: 'Experience 섹션 구현', type: 'Story', status: 'Done', sprint: 'Phase 1' },
      { id: 'PW-4', title: 'Projects 섹션 구현', type: 'Story', status: 'Done', sprint: 'Phase 1' },
      { id: 'PW-5', title: 'Skills 섹션 구현', type: 'Story', status: 'Done', sprint: 'Phase 1' },
      { id: 'PW-6', title: 'SideNav 구현 및 섹션 이동 애니메이션', type: 'Story', status: 'Done', sprint: 'Phase 1' },
      { id: 'PW-7', title: 'Nocturne 디자인 시스템으로 리뉴얼', type: 'Story', status: 'Done', sprint: 'Phase 2' },
      { id: 'PW-8', title: 'React Router 도입 및 프로젝트 상세 페이지 구현', type: 'Story', status: 'Done', sprint: 'Phase 2' },
      { id: 'PW-9', title: 'Vercel 배포', type: 'Task', status: 'Done', sprint: 'Phase 3' },
      { id: 'PW-10', title: '다크/라이트 토글 (Redux Toolkit)', type: 'Story', status: 'Done', sprint: 'Phase 4' },
      { id: 'PW-11', title: 'Playwright E2E 테스트 작성', type: 'Story', status: 'Done', sprint: 'Phase 5' },
      { id: 'PW-12', title: '요약 스크립트 집계 불일치 — 상위/파일별이 flaky를 다르게 셈 (커밋 전 발견)', type: 'Bug', status: 'Done', sprint: 'Phase 5' },
      { id: 'PW-13', title: '결과 카드 테스트가 변이를 잡지 못함 — 응답 가로채기로 보강', type: 'Bug', status: 'Done', sprint: 'Phase 5' },
      { id: 'PW-14', title: 'Firebase 프로젝트 연결 및 SDK 초기화', type: 'Task', status: 'Done', sprint: 'Phase 6' },
      { id: 'PW-15', title: 'Firestore 스키마 생성 — projects 컬렉션', type: 'Task', status: 'To Do', sprint: 'Phase 6' },
      { id: 'PW-16', title: 'projects.js 데이터를 Firestore로 이관', type: 'Story', status: 'To Do', sprint: 'Phase 6' },
      { id: 'PW-17', title: '페이지의 데이터 소스를 Firestore로 교체', type: 'Story', status: 'In Progress', sprint: 'Phase 6' },
      { id: 'PW-18', title: 'Firestore 로딩·실패 상태 처리', type: 'Task', status: 'To Do', sprint: 'Phase 6' },
      { id: 'PW-19', title: 'Firebase Auth 관리자 로그인', type: 'Story', status: 'To Do', sprint: 'Phase 6' },
      { id: 'PW-20', title: '로그인 상태 Redux 슬라이스 추가', type: 'Task', status: 'To Do', sprint: 'Phase 6' },
      { id: 'PW-21', title: '서비스 계정 키 차단 패턴 — 키 내려받기 전에 선행', type: 'Task', status: 'Done', sprint: 'Phase 6' },
      { id: 'PW-22', title: '시드 스크립트 작성 (Admin SDK) + 실행 전 백업 덤프', type: 'Task', status: 'Done', sprint: 'Phase 6' },
      { id: 'PW-23', title: 'Firestore 보안 규칙 — roles/{uid} 기반', type: 'Task', status: 'In Progress', sprint: 'Phase 6' },
      { id: 'PW-24', title: '폴백 배너 단언(afterEach) + data-source.spec.js 분리', type: 'Task', status: 'To Do', sprint: 'Phase 6' },
      { id: 'PW-25', title: 'Firestore 연결 실패가 "프로젝트 없음"으로 보임 — getDocs가 캐시로 대답 (배포 후 발견)', type: 'Bug', status: 'Done', sprint: 'Phase 6' },
      { id: 'PW-26', title: '한글이 OS마다 다른 폰트로 보임 — Inter에 한글 글리프가 없어 Pretendard로 교체', type: 'Bug', status: 'Done', sprint: 'Phase 6' },
    ],

    devLog: [
      {
        date: '2026-03-16',
        title: 'Tailwind 설치 중 Vite 버전 충돌',
        content:
          'Vite 8에서 @tailwindcss/vite 설치 시 ERESOLVE 에러 발생. @vitejs/plugin-react@6이 Vite 8을 요구하는 것이 원인이었다. vite@7, @vitejs/plugin-react@4로 다운그레이드하여 해결. 최신 버전을 유지하는 것보다 안정적으로 동작하는 조합을 고르는 편이 낫다고 판단했다.',
      },
      {
        date: '2026-03-26',
        title: '앵커 링크로는 섹션 이동 느낌이 나지 않음',
        content:
          'href="#id" 방식은 화면이 즉시 점프해서 섹션을 넘어가는 감각이 없었다. scrollIntoView({ behavior: "smooth" })로 교체해 부드럽게 이동하도록 변경.',
      },
      {
        date: '2026-09-15',
        title: '그림자 토큰이 다크모드에서 바뀌지 않음',
        content:
          '색상 토큰은 @theme에 정의하고 .dark에서 교체하면 그대로 반영되는데, 그림자만 다크에서 바뀌지 않았다. Tailwind v4가 shadow-* 유틸을 만들 때 @theme의 값을 var() 참조가 아니라 문자열로 인라인하기 때문이었다. 그림자는 @theme 밖의 일반 CSS 변수(--elev-*)로 빼고 shadow-(--elev-md) 형태로 참조해 해결.',
      },
      {
        date: '2026-09-15',
        title: '스크롤 스냅이 상세 페이지까지 따라옴',
        content:
          'scroll-snap-type을 html에 걸어둔 탓에 React Router로 추가한 목록·상세 페이지에서도 스냅이 동작했다. 스냅을 전역이 아니라 메인 페이지 래퍼에만 Tailwind 유틸(snap-y snap-mandatory)로 적용하도록 변경. 모바일에서는 콘텐츠가 잘리지 않도록 스냅을 해제했다.',
      },
      {
        date: '2026-09-16',
        title: '회고와 개발 일지의 필드 모양이 달랐다',
        content:
          'retrospective를 devLog와 같은 모양(date/title/content)으로 가정하고 렌더링해두었는데, 스키마상 회고는 { topic, content }로 날짜가 없다. 당시 회고 데이터가 비어 있어 화면상 문제가 드러나지 않았고, 회고를 채우는 순간 날짜 칸이 비고 제목이 사라졌을 상황이었다. 렌더링을 분기해 해결. 데이터가 비어 있으면 잘못된 렌더링 코드도 멀쩡해 보인다는 걸 배웠다.',
      },
      {
        date: '2026-09-17',
        title: '전역 컨트롤을 화면 전용 위젯 안에 넣었다',
        content:
          '테마 토글을 SideNav 리모콘 하단에 넣었는데(결정 38), SideNav는 홈에만 렌더되기 때문에 목록·상세 페이지에서는 토글할 방법이 없었다. 테마는 전 페이지에 적용되는 전역 상태인데 컨트롤을 홈 전용 위젯 안에 넣은 것이 원인. SideNav를 전 페이지에 넣는 대안은 폐기했다 — 섹션 이동이 getElementById로 동작해서 섹션이 없는 화면에서는 버튼 4개가 조용히 아무 일도 하지 않고, 활성 표시도 mypage에 붙박이로 남는다. 토글을 분리해 App.jsx의 Routes 밖에 두고 우측 하단에 z-50으로 독립 고정했다(결정 41). 전역 컨트롤을 특정 화면 전용 위젯 안에 넣으면 그 위젯의 수명에 묶인다는 걸 배웠다.',
      },
      {
        date: '2026-09-30',
        title: 'CI가 실패를 실제로 잡는지 검증',
        content:
          '테스트가 통과하는 것만으로는 CI가 제 역할을 하는지 알 수 없어서, 일부러 실패하는 테스트를 넣어 파이프라인 전체가 어떻게 반응하는지 확인했다. 잡은 실패로 끝났고(실패를 숨기지 않는다), 그런데도 결과 갱신 단계가 실행됐다(if: always()). 이게 빠졌으면 사이트가 마지막 성공을 계속 보여줬을 것이다. 되커밋이 워크플로를 다시 부르지 않았고(총 실행 수 1), 요약 JSON의 source가 ci로 찍혀 로컬 실행분과 구분됐다. 사이트 카드에는 실패 1이 떴다. 안전망은 작동을 확인하기 전까지 안전망이 아니다. 특히 if: always()가 빠졌다면 실패를 보고하지 못하는 대시보드가 됐을 것이고, 결과를 공개하는 기능에서 가장 위험한 실패 모드다.',
      },
      {
        date: '2026-09-30',
        title: '통과하는 테스트가 아무것도 검증하지 않고 있었다',
        content:
          '발견·코드 추적은 Claude Code가 했다. 나는 "안전망이 실제로 동작하는지 확인하라"고 지시했고, 그 확인 과정에서 이 문제가 드러났다. 2026-11-12에 직접 재현했다(아래 항목). 결과 카드가 숫자를 제대로 보여주는지 확인하려고 통과 {r.passed}개를 통과 {r.total}개로 바꿔봤다. 실패가 있어도 전부 통과한 것처럼 보이게 만드는, 이 카드에서 가장 위험한 변경인데 테스트가 그대로 통과했다. 당시 결과가 44개 중 44개 통과라 두 값이 같았고 화면 문구도 기대 문자열도 글자까지 동일했기 때문이다. 더 근본적으로는 구조적 사각지대였다 — 카드의 존재 이유는 실패를 보고하는 것인데 테스트 스위트의 평소 상태는 전부 통과라, 카드가 반드시 맞혀야 하는 상황을 테스트가 스스로 만들어낼 수 없다. 첫 시도의 실패: 처음 건 변이는 ProjectDetail의 바깥 가드를 지우는 것이었다. 전부 통과했고 "테스트가 약하구나"로 판단될 뻔했다. 틀렸다. TestResults 안에 if (!src) return null이 또 있어 동작이 전혀 바뀌지 않았다. 테스트는 정상이었고 실험이 무효했던 것이다. page.route로 응답을 가로채 10개 중 7개 통과인 데이터를 주입하니 두 값이 구분됐고, 같은 변이를 다시 걸었더니 이번엔 실패했다. 변이가 안 잡히면 테스트가 약하거나 변이가 아무것도 안 바꿨거나 둘 중 하나를 의심해야 한다. 무효한 변이는 테스트가 강한지 약한지 아무것도 말해주지 않는다 — 그 실험으로는 판단할 수 없었다는 뜻이지, 테스트가 충분하다는 증명이 아니다. 초록일 때만 돌아가는 테스트는 빨강을 그리는 코드를 검증하지 못한다.',
      },
      {
        date: '2026-10-14',
        title: '데이터를 고쳤는데 테스트는 옛 빌드를 보고 있었다',
        content:
          '이슈 4건을 추가한 뒤 테스트를 돌렸더니 전체 24개 중 Done 14개라는 문구를 찾지 못해 1건이 실패했다. 데이터는 분명 24건인데 화면에 없어 코드 결함을 의심했지만 아니었다. playwright.config.js의 webServer는 npm run build && npm run preview인데 reuseExistingServer가 CI가 아닐 때 켜져 있어서, 4173에 서버가 이미 떠 있으면 command 자체를 실행하지 않는다 — 빌드까지 건너뛴다. 직전 실행이 띄운 preview 서버가 살아남아 이슈 20건짜리 옛 번들을 계속 서빙하고 있었다. 서빙 중인 번들 해시와 dist의 해시가 같다는 것으로 확인했는데, 그 dist가 애초에 이슈 추가 전에 만들어진 것이었다. 4173을 점유한 프로세스를 끄고 재실행하니 51개가 전부 통과했다. 이번엔 운이 좋아서 옛 빌드가 새 기대값을 못 맞춰 빨갛게 드러났다. 반대 방향이 진짜 위험하다 — 데이터를 되돌리거나 테스트를 느슨하게 고친 경우라면 옛 번들이 그대로 통과시키고 아무도 눈치채지 못한다. CI는 항상 새로 빌드하므로 로컬에서만 생기는 함정이고, 그래서 로컬은 통과하는데 CI가 깨지는 것이 아니라 그 반대로 나타난다. 테스트가 무엇을 상대로 돌았는지는 결과만 보고 알 수 없다.',
      },
      {
        date: '2026-10-16',
        title: '읽기가 됐다는 것만으로는 규칙이 동작하는지 알 수 없다',
        content:
          '보안 규칙을 콘솔에 게시한 뒤 클라이언트 SDK로 projects를 읽어봤더니 성공했다. 0건이었지만 permission-denied가 사라졌으니 규칙이 올라간 것으로 보였다. 그런데 이 결과는 두 가지를 구분하지 못한다 — 내가 쓴 규칙(읽기 공개·쓰기 차단)일 수도 있고, Firestore 테스트 모드의 30일 전체 허용 기본 규칙일 수도 있다. 둘 다 읽기가 성공한다. 후자라면 보안 구멍이 열린 채 정상이라고 보고할 뻔했다. 구분하려면 거부돼야 하는 것이 실제로 거부되는지를 봐야 한다. projects 읽기는 허용, projects 쓰기는 permission-denied, 규칙에 명시하지 않은 roles 읽기도 permission-denied — 뒤의 둘이 막혔으므로 내 규칙이 동작 중인 것이 확인됐다. 테스트 모드였다면 셋 다 허용됐을 것이다. 도중에 걸린 것도 있다. 쓰기 시험용 문서 id를 __probe__로 했더니 INVALID_ARGUMENT, 예약된 리소스 id라는 에러가 났다. Firestore는 앞뒤로 밑줄 두 개인 패턴을 예약어로 막는데, 규칙 평가 전에 id 검증에서 걸리므로 거부된 것이 아니라 규칙까지 가지도 못한 것이다. 기대한 permission-denied가 아닌 다른 코드였기에 알아챘고, 단순히 실패하면 통과로 짰다면 이것도 성공으로 셌을 것이다. 허용 경로만 확인하는 검사는 전부 허용 상태와 구별되지 않는다. 거부 경로를 함께 넣어야 규칙을 검증한 것이 되고, 실패를 기대하는 검사는 실패의 종류까지 봐야 한다.',
      },
      {
        date: '2026-10-19',
        title: '서버에 못 닿았는데 에러가 아니라 "0건"이 왔다',
        content:
          '폴백을 만들고 Firestore 요청을 일부러 끊어봤다. 무응답(요청을 붙잡고 답하지 않음)은 8초 뒤 배너가 떴는데, 거부(연결을 끊음)는 배너 대신 "아직 등록된 프로젝트가 없습니다"가 떴다. 브라우저 콘솔에 값을 찍어보니 "Could not reach Cloud Firestore backend" 직후 결과가 fromCache=true, size=0이었다. Firestore SDK는 서버에 못 닿으면 에러를 내지 않고 브라우저 캐시로 대답한다. 오프라인에서도 앱이 돌게 하려는 설계인데, 첫 방문은 캐시가 비어 있으니 0건이 오고, catch에 걸리지 않으니 폴백도 켜지지 않는다. 실패가 조용히 없음으로 보고된 것이다. 더 나빴던 점은 2·3단계 배포본이 이미 이 상태였다는 것이다. 3단계에서 통신을 끊고 카드 0개를 봤을 때 폴백이 없어서 비는 것으로 해석했는데, 실제로는 실패조차 감지되지 않고 있었다. 같은 관찰을 다른 원인으로 읽었다. getDocs를 getDocsFromServer로, getDoc을 getDocFromServer로 바꾸자 거부 경로도 0.6초 만에 배너가 떴다. 라이브러리가 실패하지 않게 해주는 기능이 실패를 숨기는 기능이 될 수 있고, 실패 경로는 실패의 종류마다 따로 밟아봐야 한다. 무응답만 시험했다면 거부 경로가 막혀 있다는 걸 몰랐을 것이다.',
      },
      {
        date: '2026-11-12',
        title: 'AI가 찾은 결함을 직접 재현했다',
        content:
          '외부 리뷰에서 "개발 일지의 \'나\'가 본인인지 AI인지 구분이 안 된다"는 지적을 받았다. 확인해보니 9월 30일 항목 두 건은 Claude Code가 자기 코드에 변이를 걸고 자기 실수를 찾은 기록이었는데, 내가 한 것처럼 읽히게 쓰여 있었다. 지시는 내가 했지만 추적은 AI가 했고, 일지를 정리할 때 그 경계를 적지 않았다. 설명을 받고 넘어갔을 뿐 직접 확인한 적도 없었다. 그래서 같은 변이를 직접 걸어 재현했다. 전부 통과하면 성적표의 total과 passed가 같다(재현 시점 51 / 51). 카드가 정말 passed 칸을 읽는지 보려고 r.passed를 r.total로 바꿨는데도 테스트가 성공했다 — 카드가 틀려도 테스트가 모르는 구멍이다. 그래서 9월 30일 Claude Code가 두 칸이 다른 가짜 성적표(total 10 / passed 7)를 보내는 테스트를 추가해 두었고, 이제 r.total을 쓰면 통과 자리에 10이 나와 정답 7과 달라 실패한다. 설명을 이해한 것과 직접 해본 것은 다르다. "왜 그런지 알겠다"에서 멈추면 나중에 그 경험을 설명해야 할 때 근거가 없다. AI와 일할 때 기여 경계를 그때그때 적어두지 않으면 나중에 복원할 수 없다는 것도 같이 배웠다.',
      },
    ],
  },
  {
    id: 'ai-workflow',
    title: 'AI와 일하는 법',
    summary: 'AI 3종을 쓰며 겪은 실패와, 그 실패를 막기 위해 만든 규칙들',
    category: 'side',
    featured: true,
    status: 'active',
    tags: ['AI 협업', '프로세스 개선', '회고', 'Claude Code'],
    period: '2026.03 ~ 진행 중',
    // 규칙의 실물인 CLAUDE.md가 이 레포에 공개돼 있다
    github: 'https://github.com/LimJaeSub/Portfolio-Website',
    demo: '',

    overview: {
      description:
        'PM 1명과 AI 3종(기획 세션 · Claude Design · Claude Code)으로 프로젝트를 운영했다. AI끼리는 서로 대화하지 못하고, 세션마다 다른 AI가 투입된다. 그 제약에서 나온 문제들과, 같은 문제가 반복되지 않도록 만든 규칙을 기록한다. 새로 만든 것이 아니라 이 포트폴리오를 만들면서 실제로 쌓인 것이다.',
      achievements: [
        'CLAUDE.md 하나를 유일한 공유 기억으로 두는 문서 체계 — 결정 기록 51건',
        '새 프로젝트가 같은 체계로 시작하도록 템플릿 레포 분리 (LimJaeSub/template)',
        'AI 산출물을 커밋 전 git diff로 검수하는 절차 정착',
      ],
    },

    design: {
      purpose:
        'AI는 자기가 틀렸는지 알지 못한다. 세션마다 다른 AI가 투입되는 전제에서, 결정과 그 이유를 사람의 기억이 아니라 문서가 붙들게 만드는 것이 목적이다.',
      elements: [
        '역할 분담 — PM이 방향과 최종 판단, AI는 각자 맡은 산출물만',
        'CLAUDE.md 단일 창구 — AI끼리 대화하지 못하므로 모든 연결이 이 문서를 거친다',
        '결정 기록 — 이미 내린 결정과 이유. 재논의하지 않기 위한 장치',
        '템플릿 레포 — 새 프로젝트가 빈 양식부터 시작하도록',
        '검수 절차 — 커밋 전 git diff. 위임하지 않는다',
      ],
      layout: '', // 화면이 없는 프로젝트다
      acceptanceCriteria: [
        { text: '세션이 바뀌어도 이전 결정이 유지된다', done: true },
        { text: 'AI가 결정과 충돌하는 작업을 받으면 먼저 알린다', done: true },
        { text: '새 프로젝트가 같은 체계로 시작할 수 있다', done: true },
        { text: '기획 세션이 항상 최신 CLAUDE.md로 작업한다', done: false },
      ],
    },

    sprints: [],
    issues: [],

    retrospective: [
      {
        topic: 'AI는 자기가 틀렸는지 모른다 — 그래서 검수가 최종 방어선이다',
        content:
          '기획 세션이 예전 사본으로 CLAUDE.md를 작성해 결정 번호가 두 번 충돌했다. 한 번은 37·38이, 다음은 다시 37·38이 서로 다른 내용으로 겹쳤다. 둘 다 "이전 결정을 지웠다"는 자각 없이 만들어진 문서였다. 사람이 git diff로 보지 않았다면 결정 기록이 조용히 덮였을 것이다. 그래서 1. AI 협업 규칙 머리말에 "이 섹션은 권고이지 강제가 아니다"와 "최종 방어선은 커밋 전 git diff 확인이다"를 명시했다. 규칙을 지키라고 적어두는 것과, 안 지켜도 걸리게 만드는 것은 다르다.',
      },
      {
        topic: '문서가 가리키는 것이 실제로 있는지 확인한다',
        content:
          '11. 레퍼런스가 "Claude Code가 실제로 열어볼 수 있는 파일 경로를 적는다"고 규정하면서, 정작 docs/nocturne/styles.css · docs/mockup.html 등 네 경로가 레포에 없었다. 나중에 추가된 환경 섹션도 template 레포의 env-home.md를 출처로 적었는데 그 파일 역시 없었다. 문서는 그럴듯하게 읽히지만 따라가면 막힌다. 열어볼 수 있는 경로만 적고, 레포 밖 자료는 문서 안에 요약해 옮기는 것으로 정리했다. 실제로 파일들을 레포로 가져와 규정과 실제를 맞췄다.',
      },
      {
        topic: '없다고 단정하기 전에 — 404는 부재와 비공개를 구분하지 못한다',
        content:
          'CLAUDE.md가 가리키던 LimJaeSub/templates를 조회했더니 404였고, "레포가 없다"고 단정해 보고했다. 틀렸다. 실제 이름은 template(단수)이었고 private이라 익명 조회에서 404가 나온 것이었다. GitHub은 비공개 레포의 존재 자체를 숨기려고 403이 아닌 404를 준다. 인증된 자격증명으로 다시 조회해 확인했다. 비슷한 일이 GitHub Actions에서도 반복됐다 — push 후 10분간 실행 기록이 0이어서 설정 문제를 의심했는데, 이번에는 단정하지 않고 정황을 나열한 뒤 확인을 요청했고 실제로 Actions 권한 설정이 원인이었다. 같은 실수를 두 번째에는 피했다.',
      },
      {
        topic: '검토는 꼼꼼해서가 아니라 보는 자리가 달라서 된다',
        content:
          'Phase 6(Firestore 이관) 사양을 기획 세션이 쓰고 내가 검토하는 왕복을 세 번 했다. 코드를 한 줄도 쓰기 전에 실패 모드 7건이 나왔다. 셋은 내가 찾았다 — 폴백이 드리프트 감지기를 무력화하는 충돌, CI가 외부 서비스에 묶이는 것, 서비스 계정 키를 막는 .gitignore 패턴이 파일명 하나만 지정해 새는 것. 넷은 기획 세션이 찾았다 — 시드 스크립트가 보안 규칙에 막히는 것, 필드를 지울 때 시드와 배포 순서가 뒤집혀야 하는 것, git revert가 Firestore를 되돌리지 않는 것, Phase 7에서 CI가 돌 때마다 라이브 데이터가 덮이는 것. 어느 한쪽도 혼자서는 일곱을 다 찾지 못했다. 가장 값진 것은 안전장치 둘이 서로를 무력화한 경우였다 — 테스트가 로컬 데이터를 읽어 시드가 밀렸는지 감지하게 해뒀는데, 읽기에 실패하면 같은 로컬 데이터로 폴백하게도 해뒀다. 따로 보면 각각 타당한데 같이 두면 Firestore가 완전히 죽어도 테스트 51개가 전부 통과한다. 검토가 일방적이지도 않았다. 기획 세션은 "재시도 1회로 가리지 말라"고 썼는데 실제 설정은 2회였고, 지적하자 "사실 확인을 안 했다"고 정정했다. 반대로 나는 시드 스크립트가 보안 규칙에 막힌다는 것을 전혀 보지 못했다. 다만 같은 문제가 또 나왔다 — 기획 세션이 한 버전 전의 CLAUDE.md로 판단해 "대표작 셋 중 둘이 개요만 있다"고 썼는데 실제로는 하나였다. 결정 번호가 두 번 충돌했던 것과 같은 원인이다. AI끼리 대화하지 못하니 문서가 유일한 통로인데, 그 문서가 최신이 아니면 검토 자체가 틀린 전제 위에 선다. 같은 구조가 한 번 더 작동했다. 2026-10-21, 기획 세션이 "AI가 찾은 것을 내 역량 근거로 쓸 수 있다"고 단정했는데 외부 리뷰어가 그 단정을 깼다. AI는 자기가 틀렸는지 모른다는 전제가 문서(§1)에 있었지만, 그 문서를 쓴 AI도 예외가 아니었다. 배운 점: 검토의 효과는 한쪽이 더 꼼꼼해서가 아니라 보는 자리가 달라서 나온다. 그리고 그 효과는 양쪽이 같은 문서를 보고 있을 때만 나온다.',
      },
      {
        topic: '"통과했다"와 "검증됐다"는 다르다',
        content:
          'AI가 만든 테스트는 그럴듯해 보이지만 아무것도 검증하지 않을 수 있다. 실제로 결과 카드 테스트가 그랬다 — 화면 문구를 일부러 틀리게 바꿔도 통과했다. 당시 데이터가 전부 통과 상태라 두 값이 같았기 때문이다. 응답을 가로채 실패가 섞인 데이터를 주입하고 나서야 잡혔다. 이 경험이 결정 45(AI 테스트 생성은 사람 승인 후 저장)의 근거가 됐다. 잘못된 셀렉터로 만들어진 "항상 통과하는 테스트"는 없느니만 못하다. AI에게 작성을 맡기더라도 검증 책임까지 넘기지는 않는다.',
      },
      {
        topic: 'AI가 틀린 기대값이 코드의 모순을 드러냈다',
        content:
          '2026-09-30, 포트폴리오 사이트에서. 테스트 결과 요약 스크립트에서 상위 집계와 파일별 집계가 서로 다른 기준을 쓰고 있었다. 상위는 flaky를 통과에서 빼는데 파일별은 통과로 셌다. 같은 JSON 안에서 통과가 두 가지 뜻이 되고, 사이트는 헤드라인에 상위 값을 목록에 파일별 값을 쓰므로 두 숫자가 화면에서 어긋난다. flaky가 0이면 두 계산이 같은 답을 내는데 지금까지 실행에서 flaky가 한 번도 나오지 않아 실제 데이터로는 몇 번을 돌려도 정상으로 보였다. 합성 데이터로 실패 경로를 확인하려다 걸렸는데, 그런데 Claude Code의 기대값이 먼저 틀렸다 — flaky를 통과로 세서 passed를 2로 적었다. 그 불일치 때문에 들여다보니 코드가 두 곳에서 다른 기준을 쓰고 있었다. AI의 잘못된 기대와 코드의 내부 모순이 부딪혀서 드러난 셈이고, 둘 다 맞았거나 둘 다 같은 식으로 틀렸으면 안 보였을 것이다. 파일별에도 네 칸을 그대로 두고 파일별 합이 total과 같은지를 검증에 넣어 해결했다. 실제 데이터의 분포가 좁으면 그 범위 밖의 버그는 드러나지 않고, 합성 데이터는 그 범위를 넓히는 수단이다. 이 건은 전적으로 AI가 찾았다. 내가 한 것은 "안전망이 동작하는지 확인하라"는 지시 하나였고, 그 지시가 두 개의 결함을 끌어냈다.',
      },
    ],
  },
  {
    id: 'team-todo',
    title: 'QA Part 팀 To-do 보드',
    summary: '3인 팀이 로그인 없이 공유하는 주간 To-do 웹앱 (준실시간 동기화)',
    category: 'side',
    // 2026-10-13 대표작에서 내림 — 3개 제한, 자리를 비움
    featured: false,
    status: 'on-hold',
    tags: ['Next.js', 'PostgreSQL', 'Docker', 'TypeScript', '자체호스팅'],
    period: '2026.09 ~ (2026.09.17 보류)',
    // 보류 사유는 개발 일지에 있다. 링크가 없으면 버튼을 그리지 않는다 (결정 40)
    github: '',
    demo: '',

    overview: {
      description:
        '팀 관리자(head)가 주간 할 일을 배정하면, 나머지 팀원이 로그인 없이 이름만 선택해 실시간으로 확인·진행하는 웹 기반 To-do 앱. 사람별 리스트 뷰와 요일별 보드 뷰를 함께 제공한다.',
      achievements: [],
    },

    design: {
      purpose:
        '3인 팀의 주간 업무 배정과 진행 상황 공유를 인증 절차 없이 가볍게 처리하기 위함',
      elements: [
        '이름 3개 중 클릭으로 사용자 식별 (로그인 없음)',
        'head 전용 Todo 작성 화면',
        '사람별 리스트 뷰 / 요일별 보드 뷰',
        'Polling 기반 준실시간 반영 (수 초 간격 재조회)',
        '(Phase 2) 주간 완료 항목 집계 및 요약 보고서',
      ],
      layout: '', // 원본이 '(진행하며 채움)' 상태 — 채워지면 기입
      acceptanceCriteria: [
        { text: 'head가 작성한 Todo가 팀원 화면에 새로고침 없이 반영된다', done: false },
        { text: '이름 선택만으로 자신의 할 일을 구분해 볼 수 있다', done: false },
        { text: '리스트 뷰와 보드 뷰를 전환할 수 있다', done: false },
      ],
    },

    sprints: ['Sprint 1', 'Sprint 2'],

    issues: [
      { id: 'A-1', title: '프로젝트 초기 세팅 (Next.js)', type: 'Task', status: 'Done', sprint: 'Sprint 1' },
      { id: 'A-2', title: '이름 선택 화면', type: 'Task', status: 'On Hold', sprint: 'Sprint 1' },
      { id: 'A-3', title: 'Todo 테이블 스키마 설계', type: 'Task', status: 'On Hold', sprint: 'Sprint 1' },
      { id: 'A-4', title: 'head 작성 화면', type: 'Story', status: 'On Hold', sprint: 'Sprint 1' },
      { id: 'A-5', title: '팀원 조회/체크 화면 (리스트+보드)', type: 'Story', status: 'On Hold', sprint: 'Sprint 1' },
      { id: 'A-6', title: 'Polling 기반 갱신 연결', type: 'Task', status: 'On Hold', sprint: 'Sprint 1' },
      { id: 'A-7', title: '주간보고서 API', type: 'Story', status: 'To Do', sprint: 'Sprint 2' },
      { id: 'A-8', title: 'Docker Postgres 컨테이너 구성', type: 'Task', status: 'On Hold', sprint: 'Sprint 1' },
      { id: 'A-9', title: '배포 환경 구축 (pm2 상시 구동, 방화벽 포트 허용)', type: 'Task', status: 'On Hold', sprint: 'Sprint 1' },
      { id: 'A-10', title: 'DB 백업 스크립트', type: 'Task', status: 'On Hold', sprint: 'Sprint 1' },
    ],

    devLog: [
      {
        date: '2026-09-16',
        title: '기획 세션',
        content:
          '기획 세션에서 스택, 화면 구성(이름 선택 / 리스트 / 보드), 계정 분리 원칙을 결정했다.',
      },
      {
        date: '2026-09-17',
        title: '아키텍처 전환 (클라우드 → 자체 호스팅)',
        content:
          'Supabase 기준으로 초기 세팅을 마친 직후, Todo 본문에 실제 업무 내용이 들어간다는 점 때문에 클라우드 저장 자체를 재검토하게 됐다. 초기 스택 선정 시 "실시간 동기화"라는 기능 요구만 보고 데이터가 어디에 저장되는지를 제약 조건으로 넣지 않은 것이 원인. Postgres(Docker) 자체 호스팅으로 전환하고 realtime 구독은 polling으로 대체했다. 부수적으로, 새 기획 문서가 "서버 IP·사내 경로는 공개 불가"라고 규정하면서도 본문에 실제 값을 담고 있어 플레이스홀더로 치환했다. 업무 데이터를 클라우드에 넣는 것 자체가 민감한 사항이고, 업무와 조금이라도 관련되면 클라우드 사용을 먼저 고민해야 한다는 걸 배웠다.',
      },
      {
        date: '2026-09-17',
        title: 'Phase 1 보류 결정',
        content:
          '배포 검증 단계에서 서버 폴더가 네트워크 매핑 드라이브라는 것을 확인했다. 개발 PC에서 그 폴더를 열어 작업해도 Node·Docker·pm2는 전부 개발 PC에서 돌기 때문에 서버 구동 검증이 성립하지 않았다. "서버 폴더에 접근 가능하다"와 "서버에서 실행할 수 있다"를 같은 것으로 전제한 것이 원인 — 매핑 드라이브는 파일 시스템만 공유하고 실행 환경은 공유하지 않는다. 여기서 기술 문제가 아니라 권한 문제로 넘어갔고, PM 단독으로 결정할 수 없는 사안 4가지(사내 도구의 공개 범위, 공용 서버 점유와 방화벽, 설치 권한, 실업무 데이터의 보존·인계 책임)가 드러나 진행을 멈췄다. 레포 공개·서버 구동·데이터 축적처럼 되돌리기 어려운 상태가 먼저 만들어지는 것을 피하기 위함. 큰 환경에 들어가기 전에 작은 환경에서 목업으로 만들어 보고 환경 제약을 먼저 의논하는 편이 낫다는 걸 배웠다.',
      },
    ],
  },
]

export const featuredProjects = projects.filter((project) => project.featured)

export function getProject(id) {
  return projects.find((project) => project.id === id)
}
