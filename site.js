(() => {
  const root = document.documentElement;
  const systemTheme = matchMedia("(prefers-color-scheme: dark)");
  const storageKey = "portfolio-color-mode";
  let preference;

  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === "light" || saved === "dark") preference = saved;
  } catch {
    // The current page can still change theme when storage is unavailable.
  }

  const applyTheme = () => {
    root.dataset.theme = preference ?? (systemTheme.matches ? "dark" : "light");
  };

  applyTheme();

  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector(".theme-toggle");
    if (!toggle) return;

    const syncButton = () => {
      const dark = root.dataset.theme === "dark";
      toggle.setAttribute("aria-pressed", String(dark));
      toggle.querySelector(".theme-label").textContent = dark ? "Claro" : "Oscuro";
      toggle.title = dark ? "Cambiar a tema claro" : "Cambiar a tema oscuro";
    };

    toggle.addEventListener("click", () => {
      preference = root.dataset.theme === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(storageKey, preference);
      } catch {
        // The choice still applies to the current page.
      }
      applyTheme();
      syncButton();
    });

    systemTheme.addEventListener("change", () => {
      if (!preference) {
        applyTheme();
        syncButton();
      }
    });

    syncButton();
    toggle.hidden = false;
  });
})();
