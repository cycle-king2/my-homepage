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

function initTyping(
  phrases = [
    "안녕하세요, 김기동입니다.",
    "웹과 데이터를 잇는 개발자입니다.",
    "Python · JavaScript 프로젝트를 만듭니다.",
  ],
  { typeSpeed = 85, eraseSpeed = 45, holdMs = 1400 } = {}
) {
  const el = document.querySelector("#typing-target");
  if (!el || !phrases.length) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    el.textContent = phrases[0];
    return;
  }

  let phraseIdx = 0;
  let charIdx = 0;
  let deleting = false;

  function tick() {
    const current = phrases[phraseIdx];

    if (!deleting) {
      charIdx += 1;
      el.textContent = current.slice(0, charIdx);
      if (charIdx === current.length) {
        deleting = true;
        setTimeout(tick, holdMs);
        return;
      }
      setTimeout(tick, typeSpeed);
    } else {
      charIdx -= 1;
      el.textContent = current.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        setTimeout(tick, 300);
        return;
      }
      setTimeout(tick, eraseSpeed);
    }
  }

  tick();
}

initTheme();
initNav();
initTyping();
initForm();
initScrollReveal();
loadRepos();