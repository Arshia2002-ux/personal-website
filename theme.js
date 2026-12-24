(() => {
  const root = document.documentElement;
  const scheme = window.matchMedia("(prefers-color-scheme: dark)");
  let preference;

  try {
    preference = localStorage.getItem("portfolio-theme");
  } catch {
    // The switch still works when storage is unavailable.
  }

  let toggle;
  function updateTheme() {
    const dark = preference === "dark" || (preference !== "light" && scheme.matches);
    root.dataset.theme = dark ? "dark" : "light";
    toggle?.setAttribute("aria-pressed", String(dark));
  }

  updateTheme();
  scheme.addEventListener("change", updateTheme);

  document.addEventListener("DOMContentLoaded", () => {
    const navigation = document.querySelector(".site-header nav");
    if (!navigation) return;

    toggle = document.createElement("button");
    toggle.className = "theme-toggle";
    toggle.type = "button";
    toggle.textContent = "Dark mode";
    toggle.addEventListener("click", () => {
      preference = root.dataset.theme === "dark" ? "light" : "dark";
      try {
        localStorage.setItem("portfolio-theme", preference);
      } catch {
        // Keep the active preference for this page.
      }
      updateTheme();
    });
    updateTheme();
    navigation.after(toggle);
  });
})();
