const HEADER_THRESHOLD = 60;
const TOP_BTN_THRESHOLD = 300;

export function initNav() {
  const hamburger = document.querySelector("#hamburger-btn");
  const navMenu = document.querySelector("#nav-menu");
  const header = document.querySelector("#site-header");
  const topBtn = document.querySelector("#scroll-top-btn");

  hamburger?.addEventListener("click", () => {
    const isOpen = navMenu?.classList.toggle("active");
    hamburger.setAttribute("aria-expanded", String(Boolean(isOpen)));
  });

  navMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      hamburger?.setAttribute("aria-expanded", "false");
    });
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