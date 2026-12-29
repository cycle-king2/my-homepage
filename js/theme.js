const STORAGE_KEY = "portfolio_theme";

function getSystemTheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme, { persist = false } = {}) {
  document.documentElement.setAttribute("data-theme", theme);
  if (persist) {
    localStorage.setItem(STORAGE_KEY, theme);
  }
  const toggleBtn = document.querySelector("#theme-toggle");
  if (toggleBtn) {
    toggleBtn.textContent = theme === "dark" ? "라이트 모드" : "다크 모드";
  }
}

export function initTheme() {
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  const saved = localStorage.getItem(STORAGE_KEY);
  const initialTheme = saved === "dark" || saved === "light" ? saved : getSystemTheme();
  applyTheme(initialTheme);

  const toggleBtn = document.querySelector("#theme-toggle");
  toggleBtn?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next, { persist: true });
  });

  mediaQuery.addEventListener("change", (event) => {
    const manualSaved = localStorage.getItem(STORAGE_KEY);
    if (manualSaved !== "dark" && manualSaved !== "light") {
      applyTheme(event.matches ? "dark" : "light");
    }
  });
}