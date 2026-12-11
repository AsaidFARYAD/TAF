/* TAF prototype switcher – fixed bar on top of every IMGC prototype.
   Include with: <script src="../assets/switcher.js" data-current="basic"></script> */
(function () {
  const me = document.currentScript;
  const current = me.getAttribute("data-current") || "";
  const root = me.getAttribute("data-root") || "../";
  const items = [
    { id: "hub", label: "Overview", href: root + "index.html", icon: "◎" },
    { id: "basic", label: "1 · Essential", href: root + "basic/index.html", icon: "▢" },
    { id: "cinematic", label: "2 · Cinematic", href: root + "cinematic/index.html", icon: "★" },
    { id: "3d", label: "3 · 3D Experience", href: root + "3d/index.html", icon: "◆" },
    { id: "booking", label: "4 · Booking App", href: root + "booking/index.html", icon: "🎟" },
    { id: "premium", label: "5 · Premium All-in-One", href: root + "premium/index.html", icon: "👑" }
  ];
  const css = `
  #taf-sw{position:fixed;top:0;left:0;right:0;height:44px;z-index:99999;display:flex;align-items:center;gap:6px;padding:0 10px;
    background:rgba(8,10,14,.92);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid rgba(255,255,255,.08);
    font:600 13px/1 Inter,system-ui,Segoe UI,sans-serif;color:#cfd6df;box-shadow:0 4px 18px rgba(0,0,0,.35)}
  #taf-sw .taf-b{font-weight:800;letter-spacing:1px;color:#fff;margin-right:8px;white-space:nowrap;font-size:13px}
  #taf-sw .taf-b i{font-style:normal;color:#4F8CFF}
  #taf-sw .taf-l{display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;flex:1}
  #taf-sw .taf-l::-webkit-scrollbar{display:none}
  #taf-sw a{color:#cfd6df;text-decoration:none;padding:7px 11px;border-radius:8px;white-space:nowrap;border:1px solid transparent;transition:.15s}
  #taf-sw a:hover{background:rgba(255,255,255,.07);color:#fff}
  #taf-sw a.on{background:#4F8CFF;color:#fff}
  #taf-sw .taf-nav{display:flex;gap:4px}
  #taf-sw button{background:rgba(255,255,255,.07);border:0;color:#fff;width:30px;height:30px;border-radius:8px;cursor:pointer;font-size:14px}
  #taf-sw button:hover{background:#4F8CFF}
  #taf-sw .taf-hide{opacity:.7}
  body{padding-top:44px !important;--taf:44px}
  body.taf-off{padding-top:0 !important;--taf:0px}
  #taf-sw{transition:transform .25s}
  body.taf-off #taf-sw{transform:translateY(-100%)}
  #taf-pill{position:fixed;top:6px;right:8px;z-index:99999;display:none;background:#4F8CFF;color:#fff;border:0;border-radius:99px;padding:6px 12px;font:700 12px Inter,sans-serif;cursor:pointer}
  body.taf-off #taf-pill{display:block}
  @media(max-width:700px){#taf-sw .taf-b span{display:none}}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  function build() {
    const bar = document.createElement("div"); bar.id = "taf-sw";
    bar.innerHTML = `<div class="taf-b">T<i>A</i>F <span>· IMGC pitch</span></div>
      <div class="taf-l">${items.map(i => `<a href="${i.href}" class="${i.id === current ? "on" : ""}">${i.icon} ${i.label}</a>`).join("")}</div>
      <div class="taf-nav"><button title="Previous design (←)" data-d="-1">‹</button><button title="Next design (→)" data-d="1">›</button><button class="taf-hide" title="Hide bar for full-screen demo (H)" data-h>✕</button></div>`;
    document.body.prepend(bar);
    const pill = document.createElement("button"); pill.id = "taf-pill"; pill.textContent = "Designs ▾"; document.body.appendChild(pill);
    const go = d => { let i = items.findIndex(x => x.id === current); i = (i + d + items.length) % items.length; location.href = items[i].href; };
    bar.querySelectorAll("[data-d]").forEach(b => b.onclick = () => go(+b.dataset.d));
    const toggle = () => document.body.classList.toggle("taf-off");
    bar.querySelector("[data-h]").onclick = toggle; pill.onclick = toggle;
    const a = bar.querySelector("a.on"); if (a) a.scrollIntoView({ inline: "center", block: "nearest" });
    document.addEventListener("keydown", e => {
      if (/input|textarea|select/i.test(e.target.tagName)) return;
      if (e.altKey && e.key === "ArrowRight") go(1);
      if (e.altKey && e.key === "ArrowLeft") go(-1);
      if (e.key === "h" || e.key === "H") toggle();
    });
  }
  if (document.body) build(); else document.addEventListener("DOMContentLoaded", build);
})();
