(() => {
  window.FilmMateI18n.init();

  const link = document.getElementById("app-store-link");
  if (link && link.getAttribute("href") === "https://apps.apple.com/") {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const prevKey = "dl_cta";
      link.textContent = window.FilmMateI18n.t("dl_waiting");
      window.setTimeout(() => {
        link.textContent = window.FilmMateI18n.t(prevKey);
      }, 1800);
    });
  }

  const nodes = document.querySelectorAll(".section-inner, .meter-panel, .exposure-grid > div");
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  nodes.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(16px)";
    el.style.transition = "opacity 0.7s ease, transform 0.7s ease";
  });

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );

  nodes.forEach((el) => io.observe(el));
})();
