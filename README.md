# 김기동 포트폴리오

순수 HTML, CSS, JavaScript로 구현한 반응형 개인 포트폴리오 웹사이트입니다. 고정 소개·프로필 영역은 GitHub Pages로 배포하고, 프로젝트 목록은 GitHub API로 불러와 카드 형태로 렌더링합니다.

- **배포 URL:** https://cycle-king2.github.io/my-homepage/
- **GitHub 저장소:** https://github.com/cycle-king2/my-homepage

## 사용 기술
- **Frontend:** HTML5, CSS3 (Custom Properties, Flexbox, Grid, Media Queries), Vanilla JavaScript (ES6+)
- **API & Cache:** GitHub REST API (`fetch`), 브라우저 HTTP 캐시(`304 Not Modified`) / `localStorage`
- **Hosting & Workflow:** GitHub Pages, Git, WSL

## 주요 기능
- 반응형 레이아웃 및 햄버거 메뉴 토글 (`768px` / `1024px` 기준)
- 다크/라이트 모드 전환 및 `localStorage` 테마 상태 유지
- GitHub API 연동 (`loading`, `success`, `empty`, `error` 상태 처리 및 저장소 카드 렌더링)
- 문의 폼 유효성 검사(빈 값·이메일 형식 확인 및 실시간/제출 상태 메시지 표시)

## 프로젝트 구조
```text
my-homepage/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   ├── theme.js
│   ├── nav.js
│   ├── github.js
│   └── form.js
└── images/
    ├── 768Msize.png
    ├── 1024size.png
    ├── answerck.png
    ├── api-200.png
    ├── checkall.png
    ├── dark-modecheck.png
    ├── darkmode2.png
    ├── email-error.png
    ├── gitpush.png
    ├── profile.jpg
    ├── profileadp.png
    └── profilephoto.png
```

### 파일별 역할
| 파일 | 역할 |
| :--- | :--- |
| `index.html` | 시맨틱 마크업(`header`, `main`, `footer`, `nav`) 기반 전체 페이지 구조 정의 |
| `css/style.css` | `:root` 변수(색상·폰트), 모바일 퍼스트 반응형 레이아웃, 다크모드 스타일 |
| `js/main.js` | 앱 진입점, 각 기능 모듈 초기화 호출 |
| `js/theme.js` | 다크/라이트 모드 전환 및 `localStorage` 테마 상태 유지 |
| `js/nav.js` | 햄버거 메뉴 토글, 상위 요소 이벤트 위임, 스크롤 UI 제어 |
| `js/github.js` | GitHub API 연동(`fetch`), `state` 기반 필터링(`filter`/`map`) 및 카드 렌더링 |
| `js/form.js` | 문의 폼 `submit` 및 실시간(`input`/`change`) 유효성 검사 |

## 설계 및 구현 근거

### 마크업 및 시맨틱 태그 선택 기준
- `<header class="site-header" id="site-header">`: 최상단 내비게이션과 브랜드 영역을 묶어 페이지 진입 시 전역 탐색 구조를 명확히 했습니다.
- `<nav>` / 햄버거 버튼(`#hamburger-btn`): 모바일(`768px` / `1024px` 기준)과 데스크톱 간 이동 경로를 일관되게 유지하기 위해 분리했습니다.
- `<main>`: 페이지의 핵심 본문(소개·프로젝트·문의 영역)을 감싸 보조기기 사용자가 반복되는 헤더/내비게이션을 건너뛰고 주요 콘텐츠로 바로 이동할 수 있도록 했습니다.
- `<footer>`: 저작권, 연락처 등 페이지 부가 정보를 본문과 분리해 문서의 시작과 끝 구조를 명확히 했습니다.
- 섹션별 시맨틱 구분: 소개·프로필, 프로젝트 목록, 문의 영역을 역할 단위로 나누어 가독성과 문서 구조를 맞췄습니다.

### 인터랙션 및 이벤트 바인딩 설계 (`js/nav.js`)
- 인라인 핸들러(`onclick`) 대신 `addEventListener`를 사용해 HTML 구조와 JavaScript 동작을 분리했습니다.
- 옵셔널 체이닝(`?.`)을 적용해 페이지 구성이나 DOM 요소 유무와 관계없이 런타임 오류가 발생하지 않도록 방어했습니다.
- 메뉴 토글 시 `active` 클래스와 `aria-expanded` 속성을 함께 갱신해 시각 상태와 접근성 상태를 동기화했습니다.
- **이벤트 위임(Event Delegation)**: 모든 `<a>` 태그마다 리스너를 붙이는 대신 상위 컨테이너(`#nav-menu`)에 단일 `click` 리스너를 등록하고 `event.target.closest("a")`로 클릭 대상을 판별해 메모리 사용을 줄이고 유지보수성을 높였습니다.

### 상태 흐름 및 예외 처리
- **상태 전이 (`loading` → `success` / `empty` / `error`)**: 비동기 API 호출 중 대기 상태와 결과 상태를 분리해 화면 깜빡임과 빈 화면 혼란을 줄였습니다.
- **성공·실패 분기 요약**: `200 OK` 및 데이터 존재 시 카드 렌더링, 빈 배열 시 `empty` 안내, 네트워크/응답 오류 시 `catch` 분기로 `error` 상태를 표시합니다.
- **필터링 및 렌더링**: 원본 배열을 유지한 채 `filter`로 선택 언어(`state.selectedLang`) 조건을 걸러내고 `map`으로 카드 마크업으로 변환해 갱신합니다.

### 레이아웃 선택 기준 (`Grid` / `Flexbox`, `css/style.css`)
- **Flexbox (1차원 정렬)**: 헤더 내비게이션, 버튼 그룹 등 한 방향(가로 또는 세로)으로 요소를 나란히 배치하고 간격·정렬을 맞출 때 사용했습니다.
- **CSS Grid (2차원 배치)**: `.about-grid`와 프로젝트 카드 목록처럼 행과 열을 동시에 제어해야 하는 영역에 적용해 화면 크기에 따른 열 수 전환을 단순화했습니다.

### 상태 중앙화 설계 (`const state`, `js/github.js`)
- `state` 객체에 `status`, 선택된 언어(`selectedLang`), 불러온 저장소 목록 등을 한곳에 모아 관리합니다.
- 이벤트/요청 → `state` 갱신 → `render()` 호출 → DOM 반영 흐름으로 통일해 UI 불일치를 줄이고 디버깅을 쉽게 했습니다.

### 모바일 퍼스트(Mobile-First) 반응형 전략 (`css/style.css`)
- 기본 스타일을 작은 화면(모바일) 기준으로 먼저 작성하고, `@media (min-width: 768px)` / `1024px`처럼 화면이 커질 때만 레이아웃을 확장하는 방식으로 구현했습니다.
- 모바일 환경에서 불필요한 스타일 덮어쓰기를 줄여 초기 로딩과 유지보수에 유리하게 설계했습니다.

## 스크린 샷

- **데스크톱 화면** — 전체 레이아웃 및 히어로·소개 영역 확인
  ![데스크톱 화면](./images/profileadp.png)

- **모바일(반응형) 화면 (768px 기준)** — 내비게이션 및 카드 세로 배치 확인
  ![모바일(반응형) 화면](./images/768Msize.png)

- **태블릿/소형 데스크톱 화면 (1024px 기준)** — 그리드 확장 및 여백 전환 확인
  ![모바일(반응형) 화면2](./images/1024size.png)

- **다크 모드 화면 (1)** — 테마 전환 후 배경·텍스트 대비 확인
  ![다크 모드 화면](./images/dark-modecheck.png)

- **다크 모드 화면 (2)** — 카드 및 버튼 다크 테마 적용 확인
  ![다크 모드 화면2](./images/darkmode2.png)

## 검증 기준값
로컬 서버: `python3 -m http.server 5500` (`http://localhost:5500`)

API 엔드포인트: `https://api.github.com/users/cycle-king2/repos?sort=updated&per_page=12`

- **GitHub API 응답 확인 (200 OK)** — 저장소 목록 정상 수신 및 카드 렌더링
  ![결과화면](./images/api-200.png)

## 브라우저 확인 항목
- DevTools Network 탭에서 정적 리소스(`style.css`, `main.js`, `theme.js`, `nav.js`, `github.js`, `form.js`, `profile.jpg`) 및 API 응답(`200` 또는 `304`) 확인

- **폼 유효성 검사 오류 화면** — 필수값 누락·이메일 형식 오류 메시지 표시
  ![결과화면](./images/email-error.png)

- **전체 점검 완료 화면** — 주요 기능 및 콘솔/네트워크 이상 없음 확인
  ![결과화면](./images/checkall.png)