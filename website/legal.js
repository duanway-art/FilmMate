(() => {
  const doc = document.body.dataset.legalDoc
    || (location.pathname.includes("terms") ? "TermsOfUse" : "PrivacyPolicy");

  async function loadBody(locale) {
    const el = document.getElementById("legal-body");
    if (!el) return;

    const candidates = [locale, "en", "zh-Hans"];
    for (const tag of candidates) {
      try {
        const res = await fetch(`legal/${tag}/${doc}.txt`);
        if (!res.ok) continue;
        const text = (await res.text()).trim();
        if (text) {
          el.textContent = text;
          return;
        }
      } catch (_) {
        /* try next */
      }
    }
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
