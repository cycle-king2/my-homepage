import { initTheme } from "./theme.js";
import { initNav } from "./nav.js";
import { loadRepos } from "./github.js";
import { initForm } from "./form.js";

function initScrollReveal() {
  const targets = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );
  targets.forEach((el) => observer.observe(el));
}

initTheme();
initNav();
initForm();
initScrollReveal();
loadRepos();