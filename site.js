(() => {
  const root = document.documentElement;
  const storageKey = "portfolio-color-mode";
  let theme = "dark";

  try {
    if (localStorage.getItem(storageKey) === "light") theme = "light";
  } catch {
    // The theme still works in browsers that restrict storage.
  }
  root.dataset.theme = theme;

  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector(".theme-toggle");
    if (!toggle) return;

    const syncButton = () => {
      const isDark = theme === "dark";
      toggle.setAttribute("aria-pressed", String(isDark));
      toggle.querySelector(".theme-label").textContent = isDark ? "Claro" : "Oscuro";
      toggle.title = isDark ? "Activar modo claro" : "Activar modo oscuro";
    };

    toggle.addEventListener("click", () => {
      theme = theme === "dark" ? "light" : "dark";
      root.dataset.theme = theme;
      try {
        localStorage.setItem(storageKey, theme);
      } catch {
        // The choice still applies to the current page.
      }
      syncButton();
    });

    syncButton();
    toggle.hidden = false;
  });
})();
