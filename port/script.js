const header = document.querySelector("#header");
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#site-nav");
const toggleLabel = toggle.querySelector(".sr-only");
const navLinks = nav.querySelectorAll("a");
const form = document.querySelector("#contact-form");
const status = document.querySelector("#form-status");

const fields = {
  name: {
    input: document.querySelector("#name"),
    error: document.querySelector("#name-error"),
    check(value) {
      if (value.trim().length < 2) return "이름을 두 글자 이상 입력해 주세요.";
      return "";
    },
  },
  email: {
    input: document.querySelector("#email"),
    error: document.querySelector("#email-error"),
    check(value) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
        return "이메일 형식을 확인해 주세요.";
      }
      return "";
    },
  },
  message: {
    input: document.querySelector("#message"),
    error: document.querySelector("#message-error"),
    check(value) {
      if (value.trim().length < 10) return "메시지를 10자 이상 입력해 주세요.";
      return "";
    },
  },
};

function setMenu(open) {
  nav.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggleLabel.textContent = open ? "메뉴 닫기" : "메뉴 열기";
}

toggle.addEventListener("click", () => {
  setMenu(toggle.getAttribute("aria-expanded") !== "true");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 859) setMenu(false);
});

function onScroll() {
  header.classList.toggle("is-scrolled", window.scrollY > 8);
}

onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

const sections = ["work", "about", "contact"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

function markCurrent() {
  const marker = window.scrollY + header.offsetHeight + 40;
  let current = "";
  sections.forEach((section) => {
    if (section.offsetTop <= marker) current = section.id;
  });
  navLinks.forEach((link) => {
    const active = link.getAttribute("href") === `#${current}`;
    if (active) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
}

markCurrent();
window.addEventListener("scroll", markCurrent, { passive: true });

function showError(field, message) {
  field.error.textContent = message;
  field.input.setAttribute("aria-invalid", message ? "true" : "false");
  if (message) field.input.setAttribute("aria-describedby", field.error.id);
  else field.input.removeAttribute("aria-describedby");
}

Object.values(fields).forEach((field) => {
  field.input.addEventListener("input", () => {
    if (field.input.getAttribute("aria-invalid") === "true") {
      showError(field, field.check(field.input.value));
    }
    status.textContent = "";
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  let firstInvalid = null;

  Object.values(fields).forEach((field) => {
    const message = field.check(field.input.value);
    showError(field, message);
    if (message && !firstInvalid) firstInvalid = field.input;
  });

  if (firstInvalid) {
    status.textContent = "";
    firstInvalid.focus();
    return;
  }

  form.reset();
  Object.values(fields).forEach((field) => showError(field, ""));
  status.textContent = "작성해 주셔서 감사합니다. 입력하신 내용을 확인했습니다.";
});
