

// Update the copyright year on every page.
document.querySelectorAll(".current-year").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

// Light/dark theme with saved preference.
const themeButton = document.querySelector(".theme-toggle");
const themeIcon = document.querySelector(".theme-toggle-icon");
const themeText = document.querySelector(".theme-toggle-text");
const savedTheme = localStorage.getItem("portfolio-theme");
const preferredDark = window.matchMedia &&
  window.matchMedia("(prefers-color-scheme: dark)").matches;

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === "dark";

  if (themeButton) {
    themeButton.setAttribute("aria-pressed", String(isDark));
    themeButton.setAttribute(
      "aria-label",
      isDark ? "Switch to light theme" : "Switch to dark theme"
    );
    themeButton.title = isDark ? "Switch to light theme" : "Switch to dark theme";
  }

  if (themeIcon) themeIcon.textContent = isDark ? "☀" : "☾";
  if (themeText) themeText.textContent = isDark ? "Light mode" : "Dark mode";
}

applyTheme(savedTheme || (preferredDark ? "dark" : "light"));

if (themeButton) {
  themeButton.addEventListener("click", () => {
    const nextTheme =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("portfolio-theme", nextTheme);
    applyTheme(nextTheme);
  });
}

// Accessible contact form demo validation.
const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const status = document.getElementById("form-status");

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    status.textContent =
      "Thank you! Your form has been validated successfully. This is a demo form and no message has been sent.";
    contactForm.reset();
  });
}
