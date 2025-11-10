const modal = document.getElementById("registerModal");
const openBtn = document.getElementById("openModalBtn");
const closeBtn = document.getElementById("closeModalBtn");
const toggleBtn = document.getElementById("togglePassword");
const passwordInput = document.getElementById("password");
const form = document.getElementById("registerForm");

openBtn.addEventListener("click", () => modal.showModal());
closeBtn.addEventListener("click", () => modal.close());

modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.close();
});

toggleBtn.addEventListener("pointerdown", () => {
  passwordInput.type = "text";
});
toggleBtn.addEventListener("pointerup", () => {
  passwordInput.type = "password";
});

form.querySelectorAll("input").forEach((input) => {
  const errorEl = document.getElementById(
    input.getAttribute("aria-describedby")
  );

  input.addEventListener("blur", () => {
    if (!input.validity.valid) {
      input.setAttribute("aria-invalid", "true");
      errorEl.hidden = false;
      if (input.validity.valueMissing) {
        errorEl.textContent = "Это поле обязательно к заполнению";
      } else if (input.validity.typeMismatch) {
        errorEl.textContent = "Введите корректный адрес почты";
      } else if (input.validity.tooShort) {
        errorEl.textContent = `Пароль должен содержать минимум ${input.minLength} символов`;
      }
    } else {
      input.removeAttribute("aria-invalid");
      errorEl.hidden = true;
      errorEl.textContent = "";
    }
  });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (form.checkValidity()) {
    const data = new FormData(form);
    for (let [key, value] of data.entries()) {
      console.log(`${key}: ${value}`);
    }
    form.reset();
    modal.close();
  } else {
    const firstInvalid = form.querySelector(":invalid");
    firstInvalid.focus();
  }
});
