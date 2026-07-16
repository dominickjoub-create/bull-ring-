/* ============================================================
   THE BULLRING COACHING — site scripts
   ============================================================ */

/* ⚠️ SET YOUR WHATSAPP NUMBER HERE — international format, digits only.
   Example: UK 07123 456789  →  "447123456789"
            SA 071 234 5678  →  "27712345678"                          */
const WHATSAPP_NUMBER = "REPLACE_ME";

/* ---------- WhatsApp link helper ---------- */
function waLink(message) {
  const base =
    WHATSAPP_NUMBER && WHATSAPP_NUMBER !== "REPLACE_ME"
      ? `https://wa.me/${WHATSAPP_NUMBER}`
      : "https://wa.me/"; // falls back to WhatsApp's own number picker
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/* ---------- Intake form → WhatsApp ---------- */
const form = document.getElementById("intakeForm");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  let valid = true;
  form.querySelectorAll("[required]").forEach((input) => {
    const field = input.closest(".field");
    if (!input.value.trim()) {
      field.classList.add("is-invalid");
      valid = false;
    } else {
      field.classList.remove("is-invalid");
    }
  });
  if (!valid) {
    form.querySelector(".is-invalid input, .is-invalid select")?.focus();
    return;
  }

  const data = new FormData(form);
  const lines = [
    "🐂 *NEW BULLRING COACHING APPLICATION*",
    "",
    `*Name:* ${data.get("name").trim()}`,
    `*Age:* ${data.get("age").trim()}`,
    data.get("location").trim() ? `*Location:* ${data.get("location").trim()}` : null,
    `*Goal:* ${data.get("goal")}`,
    `*Experience:* ${data.get("experience")}`,
    data.get("message").trim() ? `` : null,
    data.get("message").trim() ? `*About me:* ${data.get("message").trim()}` : null,
    "",
    "Sent from thebullringcoaching website 💪",
  ].filter((l) => l !== null);

  window.open(waLink(lines.join("\n")), "_blank", "noopener");
});

/* clear error state while typing */
form.querySelectorAll("input, select, textarea").forEach((input) => {
  input.addEventListener("input", () => input.closest(".field").classList.remove("is-invalid"));
});

/* ---------- Floating WhatsApp button + footer icon ---------- */
const quickMsg =
  "Hi! I found The Bullring Coaching website and I'm interested in online coaching. 🐂";
const fab = document.getElementById("waFab");
const footerWa = document.getElementById("footerWa");
[fab, footerWa].forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    window.open(waLink(quickMsg), "_blank", "noopener");
  });
});

/* ---------- Mobile nav ---------- */
const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");

burger.addEventListener("click", () => {
  const open = navLinks.classList.toggle("is-open");
  burger.classList.toggle("is-open", open);
  burger.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    burger.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
  })
);

/* ---------- Scroll-reveal ---------- */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

/* ---------- Footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
