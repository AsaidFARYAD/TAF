/* © 2026 TAF. All rights reserved. Unauthorised copying, hosting or use of these prototypes is prohibited.
   TAF prototype protection: password gate, domain lock, anti-copy.
   Load it first in <head>:  <script src="../protect.js"></script>

   CHANGE THE PASSWORD: open any protected page, press F12 → Console (allowed on localhost),
   run  tafHash("your-new-password")  and paste the number into PASS_HASH below. */
(function () {
  var PASS_HASH = 328582464941024;             // hash of the current password
  var KEY = "taf_unlock_v1";
  var ALLOWED = ["asaidfaryad.github.io", "localhost", "127.0.0.1", ""]; // "" = opened from your own computer (file://)

  function hash(str) { // cyrb53 – works offline and on file://
    var h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (var i = 0, ch; i < str.length; i++) { ch = str.charCodeAt(i); h1 = Math.imul(h1 ^ ch, 2654435761); h2 = Math.imul(h2 ^ ch, 1597334677); }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return 4294967296 * (2097151 & h2) + (h1 >>> 0);
  }
  var host = location.hostname, local = host === "localhost" || host === "127.0.0.1" || host === "";
  if (local) window.tafHash = hash;

  var root = document.documentElement;
  var css = document.createElement("style");
  css.textContent =
    "html.taf-lock body{display:none!important}" +
    "#taf-gate{position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;padding:20px;background:#0b0d12 radial-gradient(circle at 50% 0,rgba(79,140,255,.25),transparent 60%);font-family:Inter,system-ui,Segoe UI,sans-serif;color:#e8ecf1}" +
    "#taf-gate .b{width:100%;max-width:380px;background:#161b22;border:1px solid #262d36;border-radius:20px;padding:32px;text-align:center;box-shadow:0 30px 80px rgba(0,0,0,.5)}" +
    "#taf-gate .l{font-weight:800;font-size:34px;letter-spacing:2px}#taf-gate .l i{font-style:normal;color:#4F8CFF}" +
    "#taf-gate p{color:#9aa4b2;font-size:14px;line-height:1.5;margin:10px 0 20px}" +
    "#taf-gate input{width:100%;box-sizing:border-box;font:inherit;font-size:16px;padding:13px 14px;border-radius:12px;border:1px solid #2f3742;background:#0e1116;color:#fff;outline:0;text-align:center;letter-spacing:2px}" +
    "#taf-gate input:focus{border-color:#4F8CFF}" +
    "#taf-gate button{width:100%;margin-top:12px;font:inherit;font-weight:700;font-size:15px;padding:13px;border-radius:12px;border:0;background:#4F8CFF;color:#fff;cursor:pointer}" +
    "#taf-gate .e{color:#ff6b6b;font-size:13px;min-height:18px;margin-top:10px}" +
    "#taf-gate small{display:block;color:#5d6773;font-size:11px;margin-top:18px}" +
    "html.taf-nocopy body{-webkit-user-select:none;user-select:none}" +
    "html.taf-nocopy input,html.taf-nocopy textarea,html.taf-nocopy select,html.taf-nocopy [contenteditable]{-webkit-user-select:text;user-select:text}" +
    "html.taf-nocopy img{-webkit-user-drag:none;user-drag:none}";
  (document.head || root).appendChild(css);

  /* 1. Domain lock – copies hosted anywhere else show a notice instead of the design */
  if (ALLOWED.indexOf(host) < 0) {
    root.classList.add("taf-lock");
    var stop = document.createElement("div"); stop.id = "taf-gate";
    stop.innerHTML = '<div class="b"><div class="l">T<i>A</i>F</div><p><b style="color:#fff">Unauthorised copy</b><br>This design is the property of TAF and may not be hosted or used without permission.</p><small>© 2026 TAF · All rights reserved</small></div>';
    root.appendChild(stop);
    window.stop && window.stop();
    return;
  }

  /* 2. Anti-copy – no right-click, saving, view-source or dev tools shortcuts (dev tools allowed on localhost) */
  root.classList.add("taf-nocopy");
  document.addEventListener("contextmenu", function (e) { if (!/INPUT|TEXTAREA/.test(e.target.tagName)) e.preventDefault(); });
  document.addEventListener("dragstart", function (e) { if (e.target.tagName === "IMG") e.preventDefault(); });
  document.addEventListener("copy", function (e) { if (!/INPUT|TEXTAREA/.test((document.activeElement || {}).tagName)) e.preventDefault(); });
  document.addEventListener("keydown", function (e) {
    var k = (e.key || "").toLowerCase(), c = e.ctrlKey || e.metaKey;
    var block = (c && (k === "u" || k === "s")) ||
      (!local && (k === "f12" || (c && e.shiftKey && (k === "i" || k === "j" || k === "c"))));
    if (block) { e.preventDefault(); e.stopPropagation(); }
  }, true);
  if (!local && window.console) console.log("%c© TAF – this prototype is protected. Copying is not permitted.", "font-size:14px;font-weight:bold;color:#4F8CFF");

  /* 3. Password gate – remembered on this device after the first unlock */
  var ok = false;
  try { ok = localStorage.getItem(KEY) === String(PASS_HASH); } catch (e) {}
  if (ok) return;
  root.classList.add("taf-lock");
  var g = document.createElement("div"); g.id = "taf-gate";
  g.innerHTML = '<form class="b" autocomplete="off"><div class="l">T<i>A</i>F</div><p><b style="color:#fff">Private prototype</b><br>Enter the access password shared by TAF to view this design.</p>' +
    '<input type="password" placeholder="Password" aria-label="Password" required><button type="submit">Unlock</button><div class="e"></div><small>© 2026 TAF · Software house · All rights reserved</small></form>';
  root.appendChild(g);
  var f = g.querySelector("form"), inp = g.querySelector("input"), err = g.querySelector(".e");
  setTimeout(function () { inp.focus(); }, 50);
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    if (hash(inp.value) === PASS_HASH) {
      try { localStorage.setItem(KEY, String(PASS_HASH)); } catch (x) {}
      g.remove(); root.classList.remove("taf-lock"); window.dispatchEvent(new Event("resize"));
    } else { err.textContent = "Wrong password"; inp.value = ""; inp.focus(); }
  });
})();
