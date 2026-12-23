/* Alternância de tema claro/escuro (progressiva, sem dependências).
   Armazena apenas a preferência visual em localStorage ('peonia-theme'). */
(function () {
  var storageKey = "peonia-theme";
  var root = document.documentElement;

  function getInitialTheme() {
    try {
      var saved = localStorage.getItem(storageKey);
      if (saved === "dark" || saved === "light") return saved;
    } catch (_) {}
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  }

  function syncLabels() {
    var btn = document.getElementById("themeToggle");
    if (!btn) return;
    var isDark = root.dataset.theme === "dark";
    var tr = typeof window.PEONIA_T === "function" ? window.PEONIA_T : null;
    var label = tr
      ? tr(isDark ? "theme.toLight" : "theme.toDark")
      : (isDark ? "Ativar modo claro" : "Ativar modo escuro");
    btn.setAttribute("aria-pressed", String(isDark));
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    syncLabels();
  }

  window.PEONIA_SYNC_THEME_LABELS = syncLabels;
  applyTheme(getInitialTheme());

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(root.dataset.theme || getInitialTheme());
    var btn = document.getElementById("themeToggle");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var next = root.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem(storageKey, next);
      } catch (_) {}
    });
  });
})();
