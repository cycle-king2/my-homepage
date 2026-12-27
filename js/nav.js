const HEADER_THRESHOLD = 60;
const TOP_BTN_THRESHOLD = 300;

export function initNav() {
  const hamburger = document.querySelector("#hamburger-btn");
  const navMenu = document.querySelector("#nav-menu");
  const header = document.querySelector("#site-header");
  const topBtn = document.querySelector("#scroll-top-btn");

  // HTML onclick 대신 addEventListener를 사용해 마크업과 동작을 분리하고,
  // ?.로 요소가 없는 페이지에서도 런타임 오류 없이 안전하게 바인딩한다.
  // aria-expanded를 함께 갱신해 보조기기(스크린리더)와 메뉴 열림 상태를 동기화한다
  hamburger?.addEventListener("click", () => {
    const isOpen = navMenu?.classList.toggle("active");
    hamburger.setAttribute("aria-expanded", String(Boolean(isOpen)));
  });

  // 상위 컨테이너(#nav-menu)에 단일 리스너를 두는 이벤트 위임으로 링크 클릭 시 메뉴를 닫는다.
  navMenu?.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link || !navMenu.contains(link)) return;

    navMenu.classList.remove("active");
    hamburger?.setAttribute("aria-expanded", "false");
  });

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    header?.classList.toggle("scrolled", y >= HEADER_THRESHOLD);
    topBtn?.classList.toggle("visible", y >= TOP_BTN_THRESHOLD);
  }, { passive: true });

  topBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}