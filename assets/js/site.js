// Sarvajnatma Pratishthanam — small site script (theme switch, mobile menu, search)
(function () {
  var root = document.documentElement;

  // ---- Theme: auto → light → dark → auto ----
  var btn = document.querySelector(".theme-toggle");
  function show(t) {
    if (!btn) return;
    btn.querySelector(".theme-label").textContent = btn.dataset["label" + t.charAt(0).toUpperCase() + t.slice(1)];
    btn.dataset.state = t;
  }
  var current = root.dataset.theme || "auto";
  show(current);
  if (btn) btn.addEventListener("click", function () {
    current = { auto: "light", light: "dark", dark: "auto" }[current];
    root.dataset.theme = current;
    try { current === "auto" ? localStorage.removeItem("theme") : localStorage.setItem("theme", current); } catch (e) {}
    show(current);
  });

  // ---- Mobile navigation ----
  var navBtn = document.querySelector(".nav-toggle");
  if (navBtn) navBtn.addEventListener("click", function () {
    var open = navBtn.getAttribute("aria-expanded") === "true";
    navBtn.setAttribute("aria-expanded", String(!open));
    document.getElementById("nav-list").classList.toggle("open", !open);
  });

  // ---- Submenu toggle (About) ----
  document.querySelectorAll(".sub-toggle").forEach(function (b) {
    b.addEventListener("click", function () {
      var open = b.getAttribute("aria-expanded") === "true";
      b.setAttribute("aria-expanded", String(!open));
      b.parentNode.classList.toggle("open", !open);
    });
    b.parentNode.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { b.setAttribute("aria-expanded", "false"); b.parentNode.classList.remove("open"); b.focus(); }
    });
  });

  // ---- Search ----
  var input = document.getElementById("search-input");
  if (!input) return;
  var out = document.getElementById("search-results");
  var index = null;
  fetch(input.dataset.index).then(function (r) { return r.json(); }).then(function (d) { index = d; run(); });
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function norm(s) { return s.normalize("NFC").toLowerCase(); }
  function run() {
    if (!index) return;
    var q = norm(input.value.trim());
    out.innerHTML = "";
    if (q.length < 2) return;
    var words = q.split(/\s+/);
    var hits = index.filter(function (p) {
      var hay = norm(p.t + " " + p.c);
      return words.every(function (w) { return hay.indexOf(w) !== -1; });
    }).sort(function (a, b) { return (norm(b.t).indexOf(words[0]) !== -1) - (norm(a.t).indexOf(words[0]) !== -1); });
    if (!hits.length) { out.innerHTML = "<li class='none'>" + esc(input.dataset.empty) + "</li>"; return; }
    hits.slice(0, 50).forEach(function (p) {
      var c = p.c, i = norm(c).indexOf(words[0]), start = Math.max(0, i - 80);
      var snip = (start ? "…" : "") + c.substr(start, 220) + "…";
      var li = document.createElement("li");
      li.innerHTML = "<a href='" + esc(p.u) + "'>" + esc(p.t) + "</a><p>" + esc(snip) + "</p>";
      out.appendChild(li);
    });
  }
  input.addEventListener("input", run);
  var param = new URLSearchParams(location.search).get("q");
  if (param) { input.value = param; }
})();

// ---- Lightbox for scanned documents (.scan links): click to zoom; Esc, click or backdrop to close.
// Without JavaScript the link simply opens the full image.
(function () {
  var links = document.querySelectorAll(".scan > a");
  if (!links.length) return;
  var box = null, last = null;
  function close() {
    if (!box) return;
    box.remove(); box = null; document.body.classList.remove("lightbox-open");
    if (last) last.focus();
  }
  function open(a, e) {
    e.preventDefault();
    last = a;
    box = document.createElement("div");
    box.className = "lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    var img = document.createElement("img");
    img.src = a.href;
    img.alt = (a.querySelector("img") || {}).alt || "";
    box.appendChild(img);
    box.addEventListener("click", close);
    document.body.appendChild(box);
    document.body.classList.add("lightbox-open");
  }
  links.forEach(function (a) { a.addEventListener("click", function (e) { open(a, e); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
})();
