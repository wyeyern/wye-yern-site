// Work dropdown: opens on click or tap, closes on Escape or a click elsewhere.
document.addEventListener("click", function (e) {
  var menu = document.querySelector(".menu");
  if (!menu) return;
  var btn = menu.querySelector(".menu-btn");
  if (btn.contains(e.target)) {
    var open = menu.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  } else if (!menu.querySelector(".menu-panel").contains(e.target)) {
    menu.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
  }
});
document.addEventListener("keydown", function (e) {
  var menu = document.querySelector(".menu.open");
  if (e.key === "Escape" && menu) {
    menu.classList.remove("open");
    menu.querySelector(".menu-btn").setAttribute("aria-expanded", "false");
    menu.querySelector(".menu-btn").focus();
  }
});

// Scroll focus: in a [data-focus] block, one paragraph at a time gets .is-focus as you scroll.
// A paragraph marked data-sentences is split instead: each of its <span> sentences takes a turn.
(function () {
  var paras = [];
  var ticking = false;
  // The focus sweeps from the first paragraph to the last between two scroll points:
  // when the first sits 60% down the screen and when the last sits 20% down.
  // Both are capped to the page's scroll room, so on a short page where every paragraph
  // fits on screen at once, each one still lights in turn.
  function centre(p) {
    var r = p.getBoundingClientRect();
    return r.top + window.scrollY + r.height / 2;
  }
  function update() {
    ticking = false;
    var y = window.scrollY;
    var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    var first = centre(paras[0]);
    var last = centre(paras[paras.length - 1]);
    var start = Math.min(Math.max(first - window.innerHeight * 0.6, 0), maxScroll);
    var end = Math.min(Math.max(last - window.innerHeight * 0.2, 0), maxScroll);
    var t = end > start ? Math.min(Math.max((y - start) / (end - start), 0), 1) : 0;
    var line = first + (last - first) * t;
    var best = paras[0];
    paras.forEach(function (p) {
      if (Math.abs(centre(p) - line) < Math.abs(centre(best) - line)) best = p;
    });
    paras.forEach(function (p) { p.classList.toggle("is-focus", p === best); });
  }
  function queue() {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }
  // data-focus="mobile" switches the effect on for phone widths only.
  var phone = window.matchMedia("(max-width: 720px)");
  function setup() {
    paras.forEach(function (p) { p.classList.remove("is-focus"); });
    paras = [];
    document.querySelectorAll("[data-focus]").forEach(function (group) {
      var on = group.dataset.focus !== "mobile" || phone.matches;
      group.classList.toggle("focus-on", on);
      if (on) paras = paras.concat(Array.prototype.slice.call(group.querySelectorAll("p:not([data-sentences]), [data-sentences] > span")));
    });
    if (paras.length) update();
  }
  document.addEventListener("DOMContentLoaded", function () {
    if (!document.querySelector("[data-focus]")) return;
    setup();
    phone.addEventListener("change", setup);
    window.addEventListener("scroll", function () { if (paras.length) queue(); }, { passive: true });
    window.addEventListener("resize", function () { if (paras.length) queue(); });
  });
})();
