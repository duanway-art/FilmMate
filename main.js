(() => {
  const i18n = window.FilmMateI18n;
  // Keep the visitor's storefront when switching the page language.
  const defaultRegions = { en: "us", "zh-Hans": "cn", "zh-Hant": "tw", ja: "jp", ko: "kr" };
  function storefront(locale) {
    try {
      if (Intl.DateTimeFormat().resolvedOptions().timeZone === "Asia/Shanghai") return "cn";
      const region = new Intl.Locale(navigator.language).region?.toLowerCase();
      if (region && /^[a-z]{2}$/.test(region)) return region;
    } catch (_) {}
    return defaultRegions[locale] || "us";
  }

  function showScreens(locale) {
    document.querySelectorAll("[data-screen]").forEach((img) => {
      const name = img.dataset.screen;
      img.src = `images/${locale}/${name}.${name === "watch" ? "png" : "jpg"}`;
    });
  }

  i18n.init();
  const store = storefront(i18n.locale);
  document.querySelectorAll("[data-store]").forEach((link) => {
    link.href = `https://apps.apple.com/${store}/app/id6794249397`;
  });
  showScreens(i18n.locale);
  window.addEventListener("filmmate:locale", ({ detail }) => showScreens(detail.locale));
})();
