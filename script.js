// Simple tab switcher simulation
const tabs = document.querySelectorAll(".tabs button");
tabs.forEach((btn) =>
  btn.addEventListener("click", () => {
    tabs.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  })
);

// Simple mock alert button behavior
document.querySelector(".mock")?.addEventListener("click", () => {
  alert("Mock Alert Triggered!");
});

document.querySelector(".panic")?.addEventListener("click", () => {
  alert("⚠️ Panic Alert Sent!");
});
