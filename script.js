// Change this to your own email address
const MY_EMAIL = "you@example.com";

const root = document.documentElement;
const themeBtn = document.getElementById("themeBtn");

function setTheme(theme) {
  root.dataset.theme = theme;
  themeBtn.textContent = theme === "dark" ? "Light" : "Dark";
}

let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
setTheme(saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));

themeBtn.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
  try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
});

const menu = document.getElementById("menu");
const menuBtn = document.getElementById("menuBtn");
function setMenu(open) {
  menu.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
}
menuBtn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

const filters = document.querySelectorAll(".filters button");
filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((b) => b.classList.toggle("active", b === button));
    document.querySelectorAll(".project").forEach((p) => {
      p.hidden = button.dataset.filter !== "all" && p.dataset.type !== button.dataset.filter;
    });
  });
});

document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const value = (id) => document.getElementById(id).value;
  const subject = encodeURIComponent("Portfolio message from " + value("name"));
  const body = encodeURIComponent(value("message") + "\n\nReply to: " + value("email"));
  location.href = `mailto:${MY_EMAIL}?subject=${subject}&body=${body}`;
  document.getElementById("formNote").textContent = "Opening your email app...";
});

document.getElementById("year").textContent = new Date().getFullYear();
