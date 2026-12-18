(() => {
  // Theme Toggle (Light / Shades-of-Gray Dark Mode)
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");

  function applyTheme(theme) {
    const isDark = theme === "dark";
    root.setAttribute("data-theme", isDark ? "dark" : "light");
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(isDark));
    }
  }

  const savedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("theme", next);
  });

  // Resume Timeline Modal
  const modal = document.getElementById("resumeModal");
  const openBtn = document.getElementById("openResumeBtn");
  const closeBtn = document.getElementById("closeResumeBtn");
  const extraTriggers = document.querySelectorAll("[data-open-resume]");

  if (!modal) return;

  let lastFocused = null;

  function openModal() {
    lastFocused = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => {
      modal.classList.add("is-open");
      closeBtn?.focus();
    });
  }

  function closeModal() {
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
    const onTransitionEnd = () => {
      modal.hidden = true;
      modal.removeEventListener("transitionend", onTransitionEnd);
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    };
    modal.addEventListener("transitionend", onTransitionEnd);
    setTimeout(() => {
      if (!modal.classList.contains("is-open")) {
        modal.hidden = true;
      }
    }, 260);
  }

  openBtn?.addEventListener("click", openModal);
  extraTriggers.forEach((btn) => btn.addEventListener("click", openModal));
  closeBtn?.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
})();
