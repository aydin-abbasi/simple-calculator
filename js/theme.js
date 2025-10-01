function applyTheme(theme) {
const THEME_TOGGLE = document.querySelector(".theme-toggle");
document.documentElement.setAttribute("data-theme", theme);
localStorage.setItem("theme", theme);

const checkbox = document.getElementById("toggle-theme");
checkbox.checked = theme === "dark";
THEME_TOGGLE.setAttribute("title", capitalizeFirstLetter(theme) + " Mode");
}

(function initTheme() {
const saved = localStorage.getItem("theme");
if (saved) {
  applyTheme(saved);
} else {
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(prefersDark ? "dark" : "light");
}
})();

document.getElementById("toggle-theme").addEventListener("change", function () {
applyTheme(this.checked ? "dark" : "light");
});

function capitalizeFirstLetter(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}