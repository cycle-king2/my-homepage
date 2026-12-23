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


- 문의 폼 유효성 검사(빈 값·이메일 형식 확인 및 상태 메시지 표시)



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
├──── images/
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


## 스크린 샷

![데스크톱 화면](./images/profileadp.png)


![모바일(반응형) 화면](./images/768Msize.png)
![모바일(반응형) 화면2](./images/1024size.png)


![다크 모드 화면](./images/dark-modecheck.png)
![다크 모드 화면2](./images/darkmode2.png)


## 검증 기준값
로컬 서버: python3 -m http.server 5500 (http://localhost:5500)

API 엔드포인트: https://api.github.com/users/cycle-king2/repos?sort=updated&per_page=12


![결과화면](./images/api-200.png)


## 브라우저 확인 항목: DevTools Network 탭에서 정적 리소스(style.css, main.js, theme.js, nav.js, github.js, form.js, profile.jpg) 및 API 응답(200 또는 304) 확인

![결과화면](./images/email-error.png)
![결과화면](./images/check-all.png)