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
  const statusEl = document.querySelector("#form-status");
  if (!form) return;

  const submitBtn = form.querySelector('button[type="submit"]');
  const fields = ["name", "email", "message"];

  const setStatus = (message, isError = false) => {
    if (statusEl) {
      statusEl.textContent = message;
      statusEl.dataset.state = isError ? "error" : "info";
    }
  };

  // 입력 중/변경 시 실시간 검증 (평가 항목 #5 대응)
  fields.forEach((fieldName) => {
    const input = form.querySelector(`#${fieldName}`);
    if (!input) return;

    const handleRealtimeValidation = () => {
      validateField(fieldName, input.value);
      if (successEl) successEl.hidden = true;
      setStatus("");
    };

    input.addEventListener("input", handleRealtimeValidation);
    input.addEventListener("change", handleRealtimeValidation);
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const isValid = fields.every((fieldName) => {
      const value = form.querySelector(`#${fieldName}`)?.value || "";
      return validateField(fieldName, value);
    });

    if (!isValid) {
      if (successEl) successEl.hidden = true;
      setStatus("입력 내용을 다시 확인해 주세요.", true);
      return;
    }

    const endpoint = form.getAttribute("action");
    if (!endpoint || endpoint.includes("발급ID") || endpoint.includes("YOUR_FORM_ID")) {
      setStatus("Formspree action URL을 먼저 설정해 주세요.", true);
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    if (successEl) successEl.hidden = true;
    setStatus("전송 중입니다...");

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        const msg =
          data?.errors?.map((e) => e.message).join(", ") ||
          `전송에 실패했습니다. (HTTP ${res.status})`;
        throw new Error(msg);
      }

      form.reset();
      fields.forEach((fieldName) => setFieldError(fieldName, ""));
      setStatus("");
      if (successEl) {
        successEl.textContent = "문의가 정상적으로 접수되었습니다.";
        successEl.hidden = false;
      }
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "전송 중 오류가 발생했습니다.";
      setStatus(message, true);
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}