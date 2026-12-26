const themeToggle = document.querySelector(".theme-toggle");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const scrollProgress = document.querySelector(".scroll-progress span");

document.querySelector("#current-year").textContent = new Date().getFullYear();
document.body.classList.add("js-ready");

if (localStorage.getItem("portfolio-theme") === "light") {
  document.body.classList.add("light-theme");
  themeToggle.setAttribute("aria-label", "Switch to dark theme");
}

themeToggle.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light-theme");
  localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
  themeToggle.setAttribute("aria-label", `Switch to ${isLight ? "dark" : "light"} theme`);
});

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  mainNav.classList.toggle("is-open", isOpen);
});

mainNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    mainNav.classList.remove("is-open");
  }
});

const revealElements = document.querySelectorAll(".hero-copy, .hero-art, .about-content, .contact-layout");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => {
    element.classList.add("reveal-on-scroll");
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

let scrollTicking = false;
window.addEventListener("scroll", () => {
  if (scrollTicking) return;
  scrollTicking = true;
  window.requestAnimationFrame(() => {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
    scrollProgress.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
    scrollTicking = false;
  });
}, { passive: true });

const heroPortrait = document.querySelector("[data-parallax]");
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  heroPortrait.addEventListener("pointermove", (event) => {
    const bounds = heroPortrait.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroPortrait.style.setProperty("--portrait-x", `${x * -8}px`);
    heroPortrait.style.setProperty("--portrait-y", `${y * -8}px`);
  });
  heroPortrait.addEventListener("pointerleave", () => {
    heroPortrait.style.setProperty("--portrait-x", "0");
    heroPortrait.style.setProperty("--portrait-y", "0");
  });
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "";
  formStatus.classList.remove("is-error");

  if (!contactForm.reportValidity()) return;

  const { name, email, message } = Object.fromEntries(new FormData(contactForm));
  const subject = `Website message from ${name}`;
  const body = `${message}\n\nReply to: ${email}`;
  const mailto = `mailto:raibikal055@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  formStatus.textContent = "Opening your email app. Press Send there to deliver your message.";
  window.location.href = mailto;
});
