/* Shared theme toggle for pages at the site root (the landing page today).
 *
 * CONSISTENCY NOTE: STORAGE_KEY deliberately matches the per-edition copies in
 * woais1/js/theme.js and woais2/js/theme.js. The name is a historical wart - it
 * dates from WoAIS1 - but renaming it would split the preference in two, so a
 * visitor who picks dark on an edition page would get light at the site root.
 * Keep all copies on this key.
 *
 * The vendored Bootstrap is 5.0.1, which predates native dark mode, so setting
 * data-bs-theme does nothing on its own: each page supplies its own
 * [data-bs-theme="dark"] rules. The attribute is only the switch.
 *
 * Icon classes are read from the button so this works with either icon set -
 * the edition pages load Font Awesome, the site root loads Bootstrap Icons.
 * Defaults are Font Awesome, matching the per-edition copies.
 *
 * Runs in <head> so the theme is applied before first paint, avoiding a flash.
 */
(function () {
  var STORAGE_KEY = "woais1-theme";

  function resolveInitial() {
    try {
      var stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "light" || stored === "dark") return stored;
    } catch (e) { /* localStorage may be blocked */ }
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-bs-theme", theme);
  }

  applyTheme(resolveInitial());

  function syncButton(btn) {
    if (!btn) return;
    var current = document.documentElement.getAttribute("data-bs-theme") || "light";
    var darkIcon = btn.getAttribute("data-icon-dark") || "fas fa-sun";
    var lightIcon = btn.getAttribute("data-icon-light") || "fas fa-moon";
    btn.setAttribute("aria-label",
      current === "dark" ? "Switch to light mode" : "Switch to dark mode");
    btn.innerHTML = '<i class="' + (current === "dark" ? darkIcon : lightIcon) + '"></i>';
  }

  function onReady() {
    var btn = document.getElementById("theme-toggle");
    syncButton(btn);
    if (!btn) return;
    btn.addEventListener("click", function () {
      var current = document.documentElement.getAttribute("data-bs-theme") || "light";
      var next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem(STORAGE_KEY, next); } catch (e) { /* ignore */ }
      syncButton(btn);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", onReady);
  } else {
    onReady();
  }
})();
