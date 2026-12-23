const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setFieldError(fieldName, message) {
  const errorEl = document.querySelector(`[data-error-for="${fieldName}"]`);
  if (errorEl) errorEl.textContent = message;
}

export function initForm() {
  const form = document.querySelector("#contact-form");
  const successEl = document.querySelector("#form-success");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.querySelector("#name")?.value.trim() || "";
    const email = form.querySelector("#email")?.value.trim() || "";
    const message = form.querySelector("#message")?.value.trim() || "";

    let isValid = true;
    if (!name) { setFieldError("name", "이름을 입력해 주세요."); isValid = false; } else { setFieldError("name", ""); }
    if (!email) {
      setFieldError("email", "이메일을 입력해 주세요.");
      isValid = false;
    } else if (!EMAIL_REGEX.test(email)) {
      setFieldError("email", "올바른 이메일 형식이 아닙니다.");
      isValid = false;
    } else {
      setFieldError("email", "");
    }
    if (!message) { setFieldError("message", "메시지를 입력해 주세요."); isValid = false; } else { setFieldError("message", ""); }

    if (successEl) successEl.hidden = !isValid;
    if (isValid) form.reset();
  });
}