(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

  const targets = document.querySelectorAll("[data-reveal]");
  if (!targets.length) return;

  document.documentElement.classList.add("motion-ready");
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -24px" });

  targets.forEach((target, index) => {
    target.style.setProperty("--reveal-delay", `${Math.min(index * 55, 330)}ms`);
    observer.observe(target);
  });
})();
