// ===== Smooth 5-Second Auto-Sliding Hero Carousel =====
document.addEventListener("DOMContentLoaded", () => {
  const slider = document.getElementById("hero-slider");
  if (!slider) return;

  const slides = Array.from(slider.querySelectorAll(".hero-slide"));
  const dots = Array.from(slider.querySelectorAll(".slider-dot"));
  const prevBtn = slider.querySelector(".slider-arrow.prev");
  const nextBtn = slider.querySelector(".slider-arrow.next");

  let index = 0;
  let timer = null;
  const INTERVAL_MS = 5000;

  function goTo(newIndex) {
    index = (newIndex + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("active", i === index));
    dots.forEach((d, i) => {
      d.classList.remove("active");
      void d.offsetWidth; // Restart 5s CSS progress bar cleanly
      if (i === index) d.classList.add("active");
    });
  }

  function startAuto() {
    stopAuto();
    slider.classList.remove("paused");
    timer = setInterval(() => goTo(index + 1), INTERVAL_MS);
  }

  function stopAuto() {
    if (timer) clearInterval(timer);
    timer = null;
  }

  if (prevBtn) prevBtn.addEventListener("click", () => { goTo(index - 1); startAuto(); });
  if (nextBtn) nextBtn.addEventListener("click", () => { goTo(index + 1); startAuto(); });

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      goTo(i);
      startAuto();
    });
  });

  // Pause on hover for comfortable reading
  slider.addEventListener("mouseenter", () => {
    stopAuto();
    slider.classList.add("paused");
  });
  slider.addEventListener("mouseleave", startAuto);

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { goTo(index + 1); startAuto(); }
    if (e.key === "ArrowLeft") { goTo(index - 1); startAuto(); }
  });

  // Touch swipe support
  let touchStartX = 0;
  slider.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
  slider.addEventListener("touchend", (e) => {
    const diff = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(diff) > 45) {
      goTo(diff < 0 ? index + 1 : index - 1);
      startAuto();
    }
  }, { passive: true });

  goTo(0);
  startAuto();
});
