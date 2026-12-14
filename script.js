/* global document, window, IntersectionObserver, FormData */
const menu = document.querySelector(".menu");
const links = document.querySelector(".links");
function closeMenu() {
  links?.classList.remove("open");
  menu?.setAttribute("aria-expanded", "false");
  if (menu) menu.textContent = "Menu";
}
menu?.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
  menu.textContent = open ? "Close" : "Menu";
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeMenu();
    menu?.focus();
  }
});
links?.addEventListener("click", (e) => {
  if (e.target.closest("a")) closeMenu();
});
document.addEventListener("click", (e) => {
  if (!e.target.closest("nav")) closeMenu();
});
if (
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
  "IntersectionObserver" in window
) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 },
  );
  document
    .querySelectorAll(
      ".feature,.journey-cards>a,.deep-feature,.workflow-step,.product-feature,.contact-card,.story-pull",
    )
    .forEach((el) => {
      el.classList.add("reveal-ready");
      observer.observe(el);
    });
}
document.querySelector("#feedback-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  const text = [
    "Mindnest feedback",
    "",
    "Topic: " + data.get("topic"),
    "Subject: " + data.get("subject"),
    "Chrome version: " + (data.get("version") || "Not provided"),
    "",
    data.get("details"),
  ].join("\n");
  const subject = encodeURIComponent("[Mindnest] " + data.get("subject"));
  const body = encodeURIComponent(text);
  const href =
    "mailto:masadaqofficial@gmail.com?subject=" + subject + "&body=" + body;
  document.querySelector("#feedback-status").textContent =
    "Your email app will open with a draft. Review it there before sending. If nothing opens, email masadaqofficial@gmail.com directly.";
  window.location.href = href;
});
