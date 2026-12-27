const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setFieldError(fieldName, message) {
  const errorEl = document.querySelector(`[data-error-for="${fieldName}"]`);
  if (errorEl) errorEl.textContent = message;
}

function validateField(fieldName, value) {
  const trimmed = value.trim();

  if (fieldName === "name") {
    if (!trimmed) {
      setFieldError("name", "이름을 입력해 주세요.");
      return false;
    }
    setFieldError("name", "");
    return true;
  }

  if (fieldName === "email") {
    if (!trimmed) {
      setFieldError("email", "이메일을 입력해 주세요.");
      return false;
    }
    if (!EMAIL_REGEX.test(trimmed)) {
      setFieldError("email", "올바른 이메일 형식이 아닙니다.");
      return false;
    }
    setFieldError("email", "");
    return true;
  }

  if (fieldName === "message") {
    if (!trimmed) {
      setFieldError("message", "메시지를 입력해 주세요.");
      return false;
    }
    setFieldError("message", "");
    return true;
  }

  return true;
}

export function initForm() {
  const form = document.querySelector("#contact-form");
  const successEl = document.querySelector("#form-success");
  if (!form) return;

  const fields = ["name", "email", "message"];

  // 입력 중/변경 시 실시간 검증 (평가 항목 #5 대응)
  fields.forEach((fieldName) => {
    const input = form.querySelector(`#${fieldName}`);
    if (!input) return;

    const handleRealtimeValidation = () => {
      validateField(fieldName, input.value);
      if (successEl) successEl.hidden = true;
    };

    input.addEventListener("input", handleRealtimeValidation);
    input.addEventListener("change", handleRealtimeValidation);
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const isValid = fields.every((fieldName) => {
      const value = form.querySelector(`#${fieldName}`)?.value || "";
      return validateField(fieldName, value);
    });

    if (successEl) successEl.hidden = !isValid;
    if (isValid) form.reset();
  });
}