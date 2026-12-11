(function () {
  var root = document.documentElement;
  var toggle = document.querySelector(".theme-toggle");

  function apply(theme) {
    root.classList.toggle("light", theme === "light");
    root.classList.toggle("dark", theme === "dark");
    var next = theme === "dark" ? "light" : "dark";
    var label = "Switch to " + next + " mode";
    if (toggle) {
      toggle.setAttribute("aria-label", label);
      toggle.setAttribute("title", label);
    }
  }

  var saved = "dark";
  try { saved = localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark"; } catch (e) {}
  apply(saved);

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.classList.contains("dark") ? "light" : "dark";
      apply(next);
      try { localStorage.setItem("portfolio-theme", next); } catch (e) {}
    });
  }
})();
