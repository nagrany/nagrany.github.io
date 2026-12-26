// Motyw: systemowy, ciemny albo jasny. Wybór zostaje w tej przeglądarce.
(function () {
  var KEY = "nagranyTheme";
  var root = document.documentElement;
  var button = document.getElementById("theme");
  var names = root.lang === "en"
    ? { auto: "Theme: system", dark: "Theme: dark", light: "Theme: light" }
    : { auto: "Motyw: systemowy", dark: "Motyw: ciemny", light: "Motyw: jasny" };

  function read() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function apply(mode) {
    if (mode === "dark" || mode === "light") root.setAttribute("data-theme", mode);
    else { root.removeAttribute("data-theme"); mode = "auto"; }
    if (button) {
      button.setAttribute("aria-label", names[mode]);
      button.title = names[mode];
    }
    return mode;
  }

  var mode = apply(read());
  if (button) {
    button.hidden = false;
    button.addEventListener("click", function () {
      mode = apply(mode === "auto" ? "dark" : mode === "dark" ? "light" : "auto");
      try {
        if (mode === "auto") localStorage.removeItem(KEY);
        else localStorage.setItem(KEY, mode);
      } catch (e) { /* tryb prywatny: motyw działa do zamknięcia karty */ }
    });
  }

  // Przewijane kroki muszą dać się przesunąć także strzałkami, ale tylko wtedy, gdy się nie mieszczą.
  var scroller = document.querySelector(".scroller");
  if (scroller) {
    var update = function () {
      if (scroller.scrollWidth > scroller.clientWidth + 1) scroller.setAttribute("tabindex", "0");
      else scroller.removeAttribute("tabindex");
    };
    update();
    addEventListener("resize", update);
  }
})();
