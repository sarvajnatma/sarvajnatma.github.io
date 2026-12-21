/* Mahākāla clock and converter. Mahākāla day starts at 06:26:56 IST (mean sunrise, Ujjayinī);
   nāḍikā:vināḍikā:tatpara = 60:60:60 of a 24 h day, so 1 tatpara = 0.4 s. */
(function () {
  var root = document.querySelector(".mk");
  if (!root) return;
  var START = 6 * 3600 + 26 * 60 + 56;
  var pad = function (x) { return String(x).padStart(2, "0"); };
  var $ = function (s) { return root.querySelector(s); };

  function nvt(h, m, s) {
    var sec = (((h * 3600 + m * 60 + s - START) % 86400) + 86400) % 86400;
    var t = Math.round(sec * 2.5) % 216000;
    return [Math.floor(t / 3600), Math.floor(t / 60) % 60, t % 60];
  }
  function hms(n, v, t) {
    var sec = (Math.round((n * 3600 + v * 60 + t) / 2.5) + START) % 86400;
    return [Math.floor(sec / 3600), Math.floor(sec / 60) % 60, sec % 60];
  }
  function read(ids, max) {
    var ok = true, vals = ids.map(function (id) {
      var el = $(id), v = Number(el.value);
      var good = el.value !== "" && Number.isInteger(v) && v >= 0 && v <= max[ids.indexOf(id)];
      el.classList.toggle("invalid", !good); ok = ok && good; return v;
    });
    return ok ? vals : null;
  }
  $("#mk-to-nv").addEventListener("click", function () {
    var v = read(["#mk-h", "#mk-m", "#mk-s"], [23, 59, 59]);
    $("#mk-to-nv-out").textContent = v ? nvt.apply(null, v).map(pad).join(":") : "";
  });
  $("#mk-to-ist").addEventListener("click", function () {
    var v = read(["#mk-n", "#mk-v", "#mk-t"], [59, 59, 59]);
    $("#mk-to-ist-out").textContent = v ? hms.apply(null, v).map(pad).join(":") : "";
  });
  function tick() {
    var d = new Date(Date.now() + 330 * 60000);           /* IST, whatever the device's zone */
    var h = d.getUTCHours(), m = d.getUTCMinutes(), s = d.getUTCSeconds();
    $("#mk-ist").textContent = [h, m, s].map(pad).join(":");
    $("#mk-nv").textContent = nvt(h, m, s).map(pad).join(":");
  }
  tick(); setInterval(tick, 400);
})();
