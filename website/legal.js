(() => {
  const doc = document.body.dataset.legalDoc
    || (location.pathname.includes("terms") ? "TermsOfUse" : "PrivacyPolicy");

  let generation = 0;
  async function loadBody(locale) {
    const request = ++generation;
    const el = document.getElementById("legal-body");
    if (!el) return;

    const candidates = [locale, "en", "zh-Hans"];
    for (const tag of candidates) {
      try {
        const res = await fetch(`legal/${tag}/${doc}.txt?v=200`);
        if (!res.ok || res.headers.get("content-type")?.includes("text/html")) continue;
        const text = (await res.text()).trim();
        if (request !== generation) return;
        if (text) {
          el.textContent = text;
          return;
        }
      } catch (_) {
        /* try next */
      }
    }
    if (request !== generation) return;
    el.textContent = window.FilmMateI18n?.t("legal_missing") || "Document unavailable.";
  }

  function boot() {
    window.FilmMateI18n.init();
    loadBody(window.FilmMateI18n.locale);
    window.addEventListener("filmmate:locale", (e) => {
      loadBody(e.detail.locale);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
