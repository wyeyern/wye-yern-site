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
