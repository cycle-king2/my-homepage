const GITHUB_USERNAME = "cycle-king2";
const state = {
  status: "idle",
  repos: [],
  selectedLang: "ALL",
  errorMessage: "",
};

function renderProjectsState() {
  const statusEl = document.querySelector("#projects-status");
  const gridEl = document.querySelector("#projects-grid");
  const filtersEl = document.querySelector("#language-filters");
  if (!statusEl || !gridEl) return;

  gridEl.innerHTML = "";
  statusEl.innerHTML = "";

  if (state.status === "loading") {
    statusEl.innerHTML = `<p>저장소 목록을 불러오는 중...</p>`;
    return;
  }

  if (state.status === "error") {
    statusEl.innerHTML = `
      <p>${state.errorMessage || "프로젝트를 불러올 수 없습니다"}</p>
      <button type="button" class="btn secondary" id="retry-repos-btn">다시 시도</button>
    `;
    document.querySelector("#retry-repos-btn")?.addEventListener("click", loadRepos);
    return;
  }

  const filtered = state.selectedLang === "ALL"
    ? state.repos
    : state.repos.filter(({ language }) => language === state.selectedLang);

  if (state.status === "empty" || filtered.length === 0) {
    statusEl.innerHTML = `<p>표시할 프로젝트가 없습니다</p>`;
    return;
  }

  if (filtersEl) {
    const langs = ["ALL", ...new Set(state.repos.map(({ language }) => language).filter(Boolean))];
    filtersEl.innerHTML = langs
      .map((lang) => `<button type="button" class="btn secondary filter-btn" data-lang="${lang}">${lang}</button>`)
      .join("");
    filtersEl.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedLang = btn.dataset.lang || "ALL";
        renderProjectsState();
      });
    });
  }

  gridEl.innerHTML = filtered
    .map(({ name, html_url, description, stargazers_count, language }) => `
      <article class="repo-card">
        <h3><a href="${html_url}" target="_blank" rel="noreferrer">${name}</a></h3>
        <p>${description || "설명 없음"}</p>
        <p>언어: ${language || "N/A"} · Stars: ${stargazers_count}</p>
      </article>
    `)
    .join("");
}

export async function loadRepos() {
  state.status = "loading";
  renderProjectsState();

  try {
const res = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=12`);
    if (!res.ok) {
      throw new Error(res.status === 403 ? "API 요청 한도(403)를 초과했습니다" : `HTTP ${res.status}`);
    }
    const data = await res.json();
    state.repos = Array.isArray(data) ? data : [];
    state.status = state.repos.length === 0 ? "empty" : "success";
  } catch (err) {
    state.status = "error";
    state.errorMessage = err instanceof Error ? err.message : "프로젝트를 불러올 수 없습니다";
  }

  renderProjectsState();
}