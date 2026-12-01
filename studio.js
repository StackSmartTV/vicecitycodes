(function () {
  function capAds() {
    document.querySelectorAll(".ad-slot").forEach(function (el) {
      if (el.style.getPropertyValue("height") === "90px" && el.style.getPropertyPriority("height") === "important") return;
      el.style.setProperty("height", "90px", "important");
      el.style.setProperty("max-height", "90px", "important");
      el.style.setProperty("overflow", "hidden", "important");
    });
  }
  capAds();
  if (document.body) {
    new MutationObserver(capAds).observe(document.body, { attributes: true, subtree: true, attributeFilter: ["style"] });
  }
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
