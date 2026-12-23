# 김기동 포트폴리오

바닐라 HTML/CSS/JavaScript로 구현한 반응형 포트폴리오 사이트이며, GitHub API를 연동해 저장소 목록과 언어 필터를 표시합니다.

- **배포 URL**: https://cycle-king2.github.io/my-homepage/
- **GitHub 저장소**: https://github.com/cycle-king2/my-homepage

## 주요 기능
- 반응형 레이아웃 및 햄버거 메뉴 토글 (768px / 1024px 기준)
- 다크/라이트 모드 전환 및 `localStorage` 상태 유지
- GitHub API 연동 (`loading`, `success`, `empty`, `error` 상태 및 언어 필터)
- 문의 폼 유효성 검사(빈 값·이메일 형식·성공 메시지)

## 프로젝트 구조
- `index.html`
- `css/style.css`
- `js/` (`main.js`, `theme.js`, `github.js` 등)
- `images/`

## 스크린샷
- 데스크톱: `./images/desktop.png`
- 모바일(반응형): `./images/mobile.png`
- 다크 모드: `./images/dark.png`

## 검증 기준값
- 로컬 서버: `python3 -m http.server 5500` (`http://localhost:5500`)
- API 엔드포인트: `https://api.github.com/users/cycle-king2/repos?sort=updated&per_page=12`