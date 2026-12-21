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

  function applyTheme(theme) {
    root.dataset.theme = theme;
    var btn = document.getElementById("themeToggle");
    if (btn) {
      var isDark = theme === "dark";
      btn.setAttribute("aria-pressed", String(isDark));
      btn.setAttribute("aria-label", isDark ? "Ativar modo claro" : "Ativar modo escuro");
      btn.setAttribute("title", isDark ? "Ativar modo claro" : "Ativar modo escuro");
    }
  }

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
