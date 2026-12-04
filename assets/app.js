(function () {
  var STORAGE_KEY = "nagranyTheme";
  var LANG_KEY = "nagranyLang";
  var btn = document.getElementById("theme");
  var root = document.documentElement;
  var lang = root.lang === "en" ? "en" : "pl";

  var labels = {
    pl: { auto: "◐ automatyczny", light: "☀ jasny", dark: "☾ ciemny" },
    en: { auto: "◐ automatic", light: "☀ light", dark: "☾ dark" }
  };

  function applyTheme(mode) {
    if (mode === "light" || mode === "dark") {
      root.setAttribute("data-theme", mode);
    } else {
      root.removeAttribute("data-theme");
      mode = "auto";
    }
    if (btn) {
      btn.textContent = labels[lang][mode];
    }
  }

  var saved = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch (e) {}
  applyTheme(saved || "auto");

  if (btn) {
    btn.addEventListener("click", function () {
      var current = root.getAttribute("data-theme") || "auto";
      var next = current === "auto" ? "dark" : current === "dark" ? "light" : "auto";
      try {
        if (next === "auto") localStorage.removeItem(STORAGE_KEY);
        else localStorage.setItem(STORAGE_KEY, next);
      } catch (e) {}
      applyTheme(next);
    });
  }

  document.querySelectorAll("[data-lang]").forEach(function (link) {
    link.addEventListener("click", function () {
      try {
        localStorage.setItem(LANG_KEY, link.getAttribute("data-lang"));
      } catch (e) {}
    });
  });
})();
