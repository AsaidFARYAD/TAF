/* TAF prototype watermark – remove this script tag from index.html when the client signs. */
(function () {
  const st = document.createElement("style");
  st.textContent = `
  #taf-wm{position:fixed;inset:0;z-index:99990;pointer-events:none;overflow:hidden;
    background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='420' height='260'%3E%3Ctext x='50%25' y='50%25' fill='rgba(128,128,128,0.10)' font-family='Arial,sans-serif' font-size='26' font-weight='700' text-anchor='middle' transform='rotate(-25 210 130)'%3EPROTOTYPE %C2%B7 TAF%3C/text%3E%3C/svg%3E")}
  #taf-wm span{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);background:rgba(220,30,40,.92);color:#fff;
    font:800 11px/1 Inter,system-ui,sans-serif;letter-spacing:2px;padding:7px 14px;border-radius:99px;box-shadow:0 4px 14px rgba(0,0,0,.3);white-space:nowrap}
  body.admin-mode #taf-wm span{bottom:44px}
  @media print{#taf-wm{display:none}}`;
  document.head.appendChild(st);
  const add = () => { const wm = document.createElement("div"); wm.id = "taf-wm"; wm.innerHTML = "<span>PROTOTYPE · DESIGNED BY TAF</span>"; document.body.appendChild(wm); };
  if (document.body) add(); else document.addEventListener("DOMContentLoaded", add);
})();
