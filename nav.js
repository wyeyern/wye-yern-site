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
// Link rows, photo credits and the accent "sound" line are left out: they have nothing to light up.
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
  // data-focus="mobile" or "desktop" limits the effect to phone widths or wider screens.
  var ITEMS = "p:not([data-sentences]):not(.links):not(.note):not(.sound), [data-sentences] > span";
  var phone = window.matchMedia("(max-width: 720px)");
  function setup() {
    paras.forEach(function (p) { p.classList.remove("is-focus", "focus-item"); });
    paras = [];
    document.querySelectorAll("[data-focus]").forEach(function (group) {
      var mode = group.dataset.focus;
      var on = mode === "mobile" ? phone.matches : mode === "desktop" ? !phone.matches : true;
      group.classList.toggle("focus-on", on);
      if (on) paras = paras.concat(Array.prototype.slice.call(group.querySelectorAll(ITEMS)));
    });
    paras.forEach(function (p) { p.classList.add("focus-item"); });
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

// Video links play in a pop-up player on the page, so people stay on the site.
// Cmd/Ctrl-click still opens the original in a new tab, and links we can't embed behave as normal.
// A link marked data-video points at a video file on this site and plays in a plain video player.
(function () {
  var dialog, box, out;

  function embedFor(link) {
    var url = link.href, m;
    if (link.hasAttribute("data-video")) return { file: url, shape: "portrait" };
    if ((m = url.match(/instagram\.com\/(?:reel|p)\/([\w-]+)/)))
      return { src: "https://www.instagram.com/reel/" + m[1] + "/embed/", shape: "card", site: "Instagram" };
    if ((m = url.match(/(?:youtu\.be\/|youtube\.com\/watch\?v=)([\w-]{11})/)))
      return { src: "https://www.youtube-nocookie.com/embed/" + m[1] + "?autoplay=1&rel=0", shape: "wide", site: "YouTube" };
    if ((m = url.match(/tiktok\.com\/@[\w.]+\/video\/(\d+)/)))
      return { src: "https://www.tiktok.com/embed/v2/" + m[1], shape: "card", site: "TikTok" };
    if (/facebook\.com\/[\w.]+\/videos\/\d+/.test(url))
      return { src: "https://www.facebook.com/plugins/video.php?show_text=false&autoplay=1&href=" + encodeURIComponent(url), shape: "square", site: "Facebook" };
    return null;
  }

  function build() {
    dialog = document.createElement("dialog");
    dialog.className = "player";
    dialog.setAttribute("aria-label", "Video");
    dialog.innerHTML =
      '<div class="player-box"></div>' +
      '<div class="player-bar"><a class="player-out" target="_blank" rel="noopener"></a>' +
      '<button type="button" class="player-close" autofocus>Close</button></div>';
    document.body.appendChild(dialog);
    box = dialog.querySelector(".player-box");
    out = dialog.querySelector(".player-out");
    dialog.querySelector(".player-close").addEventListener("click", function () { dialog.close(); });
    // A click outside the video lands on the dialog itself (its backdrop).
    dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener("close", function () {
      box.innerHTML = "";
      document.documentElement.classList.remove("player-open");
    });
  }

  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var link = e.target.closest("a[href]");
    if (!link) return;
    var video = embedFor(link);
    if (!video) return;
    e.preventDefault();
    if (!dialog) build();
    dialog.className = "player " + video.shape;
    if (video.file) {
      box.innerHTML = '<video controls autoplay playsinline preload="auto"></video>';
      box.firstChild.src = video.file;
      out.hidden = true;
    } else {
      box.innerHTML = '<iframe title="Video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
      box.firstChild.src = video.src;
      out.hidden = false;
      out.href = link.href;
      out.textContent = "Open on " + video.site + " ↗";
    }
    document.documentElement.classList.add("player-open");
    dialog.showModal();
  });
})();

// Reel strip: drifts on its own like before, and can be dragged (mouse) or swiped (touch).
// A drag doesn't count as a tap on a reel. With reduced motion on, the CSS fallback
// (a plain scrollable row) is left alone.
(function () {
  var strip = document.querySelector(".marquee[data-swipe]");
  if (!strip || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var track = strip.querySelector(".track");
  var x = 0, loop = 1, speed = 0, last = performance.now(), resumeAt = 0, hover = false;
  var down = false, dragging = false, startX = 0, startPos = 0, moved = 0;

  function measure() {
    // The track holds two copies of the reels, so one copy plus one gap is a full loop.
    var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    loop = track.scrollWidth / 2 + gap / 2;
    speed = loop / ((parseFloat(getComputedStyle(strip).getPropertyValue("--dur")) || 60) * 1000);
  }
  function wrap() {
    if (x <= -loop) { x += loop; startPos += loop; }
    else if (x > 0) { x -= loop; startPos -= loop; }
  }
  function frame(now) {
    var dt = Math.min(now - last, 50);
    last = now;
    if (!down && !hover && now > resumeAt) x -= speed * dt;
    wrap();
    track.style.transform = "translate3d(" + x + "px,0,0)";
    requestAnimationFrame(frame);
  }

  strip.classList.add("swipe");
  track.querySelectorAll("img, a").forEach(function (el) { el.setAttribute("draggable", "false"); });
  measure();
  window.addEventListener("resize", measure);
  window.addEventListener("load", measure);

  strip.addEventListener("pointerdown", function (e) {
    if (e.button !== 0) return;
    down = true; dragging = false; moved = 0; startX = e.clientX; startPos = x;
  });
  strip.addEventListener("pointermove", function (e) {
    if (!down) return;
    var dx = e.clientX - startX;
    moved = Math.max(moved, Math.abs(dx));
    if (!dragging && moved > 6) {
      // Only take over the pointer once it's clearly a drag, so plain taps still open the reel.
      dragging = true;
      strip.setPointerCapture(e.pointerId);
      strip.classList.add("dragging");
    }
    if (dragging) { x = startPos + dx; wrap(); }
  });
  function release() {
    if (!down) return;
    down = false;
    strip.classList.remove("dragging");
    resumeAt = performance.now() + 1500;
  }
  strip.addEventListener("pointerup", release);
  strip.addEventListener("pointercancel", release);
  strip.addEventListener("click", function (e) {
    if (moved > 6) { e.preventDefault(); e.stopPropagation(); }
  }, true);
  strip.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") hover = true; });
  strip.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") { hover = false; release(); } });

  requestAnimationFrame(frame);
})();

// Reading progress: a thin bar along the bottom of the nav fills as you scroll down the page.
(function () {
  var nav = document.querySelector(".nav");
  if (!nav) return;
  var bar = document.createElement("div");
  bar.className = "progress";
  bar.setAttribute("aria-hidden", "true");
  nav.appendChild(bar);
  var queued = false;
  function update() {
    queued = false;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? Math.min(window.scrollY / max, 1) : 0) + ")";
  }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(update); } }
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  update();
})();

// Page transitions: when "Next project" is clicked, its title glides into the next page's heading.
// Only one element per page may carry the "page-title" name, so this page's own heading gives it up.
(function () {
  document.addEventListener("click", function (e) {
    var card = e.target.closest(".next-card");
    if (!card || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var h1 = document.querySelector(".chapter h1, .about h1");
    if (h1) h1.style.viewTransitionName = "none";
    card.querySelector(".next-title").style.viewTransitionName = "page-title";
  });
  // Coming back with the Back button restores the page as it was; put the names back.
  window.addEventListener("pageshow", function (e) {
    if (!e.persisted) return;
    document.querySelectorAll("[style*='view-transition-name']").forEach(function (el) {
      el.style.viewTransitionName = "";
    });
  });
})();

// About page intro video: a big play button over the poster starts it with sound,
// then the browser's own controls take over.
(function () {
  var wrap = document.querySelector(".intro-video");
  if (!wrap) return;
  var video = wrap.querySelector("video");
  var btn = wrap.querySelector(".play-badge");
  video.removeAttribute("controls");
  btn.hidden = false;
  btn.addEventListener("click", function () {
    btn.hidden = true;
    video.setAttribute("controls", "");
    video.play();
  });
})();
