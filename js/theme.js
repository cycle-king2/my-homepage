const STORAGE_KEY = "portfolio_theme";

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(STORAGE_KEY, theme);
  const toggleBtn = document.querySelector("#theme-toggle");
  if (toggleBtn) {
    toggleBtn.textContent = theme === "dark" ? "라이트 모드" : "다크 모드";
  }
}

export function initTheme() {
  const saved = localStorage.getItem(STORAGE_KEY);
  const initialTheme = saved === "dark" || saved === "light" ? saved : "light";
  applyTheme(initialTheme);

  const toggleBtn = document.querySelector("#theme-toggle");
  toggleBtn?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });
}