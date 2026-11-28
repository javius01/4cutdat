// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile nav
const nav = document.querySelector(".nav");
const toggle = document.querySelector(".nav-toggle");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
document.querySelectorAll(".nav-links a").forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// Booking form (front-end only for now)
const form = document.getElementById("book-form");
const status = form.querySelector(".form-status");
const dateInput = form.querySelector('input[name="date"]');
dateInput.min = new Date().toISOString().split("T")[0];

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  let valid = true;
  form.querySelectorAll("[required]").forEach((el) => {
    const bad = !el.value.trim();
    el.classList.toggle("invalid", bad);
    if (bad) valid = false;
  });
  if (!valid) {
    status.textContent = "Please fill out all required fields.";
    return;
  }

  const data = Object.fromEntries(new FormData(form));

  // TODO: wire up when booking backend is ready, e.g.
  // await fetch("/api/book", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
  console.log("Booking request:", data);

  status.textContent = `Thanks, ${data.name}! Online booking is almost live — we'll be in touch to confirm.`;
  form.reset();
});
