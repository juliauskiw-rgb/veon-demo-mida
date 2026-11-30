// Motion 2 — channel isolines are "recorded" when they enter the viewport (clip-path only; text never moves).
const lines = document.querySelectorAll<HTMLElement>("[data-record]");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reduce || !("IntersectionObserver" in window)) {
  lines.forEach((el) => el.classList.add("is-recorded"));
} else {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add("is-recorded");
        io.unobserve(e.target);
      }
    }
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0 });
  lines.forEach((el) => io.observe(el));
}

export {};
