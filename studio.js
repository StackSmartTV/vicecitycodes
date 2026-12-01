(function () {
  var bar = document.getElementById("topbar");
  var btn = bar && bar.querySelector(".nav-toggle");
  if (!btn) return;
  function set(open) {
    bar.classList.toggle("nav-open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  }
  btn.addEventListener("click", function () {
    set(!bar.classList.contains("nav-open"));
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && bar.classList.contains("nav-open")) {
      set(false);
      btn.focus();
    }
  });
  bar.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { set(false); });
  });
})();
