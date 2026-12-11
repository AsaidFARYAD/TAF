/* Shared booking engine (demo – no real payments).
   IMGCBooking.mount(el, {base:"../", onDone:fn, movieId}) – theme it with CSS vars on a parent:
   --bk-bg --bk-card --bk-line --bk-txt --bk-mut --bk-ac --bk-ac-txt */
window.IMGCBooking = (function () {
  const D = window.IMGC;
  const css = `
  .bk{--bk-bg:#0f0f14;--bk-card:#17171f;--bk-line:#2a2a36;--bk-txt:#fff;--bk-mut:#9a9aa8;--bk-ac:#e50914;--bk-ac-txt:#fff;color:var(--bk-txt);font-size:15px}
  .bk *{box-sizing:border-box}
  .bk-steps{display:flex;gap:6px;margin-bottom:22px;overflow-x:auto}
  .bk-steps span{flex:1;min-width:84px;text-align:center;font-size:12px;font-weight:700;padding:9px 6px;border-radius:9px;background:var(--bk-card);color:var(--bk-mut);border:1px solid var(--bk-line);white-space:nowrap}
  .bk-steps span.on{background:var(--bk-ac);color:var(--bk-ac-txt);border-color:var(--bk-ac)}
  .bk-steps span.done{color:var(--bk-txt)}
  .bk h3{font-size:20px;margin:0 0 14px}
  .bk-mv{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:14px}
  .bk-mv button{all:unset;cursor:pointer;border-radius:12px;transition:.2s;outline:3px solid transparent;outline-offset:3px}
  .bk-mv button:hover{transform:translateY(-4px)}
  .bk-mv button.on{outline-color:var(--bk-ac)}
  .bk-mv small{display:block;color:var(--bk-mut);margin-top:6px;font-size:12px}
  .bk-days{display:flex;gap:8px;overflow-x:auto;padding-bottom:6px}
  .bk-chip{all:unset;cursor:pointer;border:1px solid var(--bk-line);background:var(--bk-card);border-radius:11px;padding:9px 14px;text-align:center;min-width:64px;font-weight:600}
  .bk-chip small{display:block;font-size:11px;color:var(--bk-mut);font-weight:500}
  .bk-chip.on{background:var(--bk-ac);color:var(--bk-ac-txt);border-color:var(--bk-ac)}.bk-chip.on small{color:inherit;opacity:.8}
  .bk-chip:disabled{opacity:.35;cursor:not-allowed}
  .bk-times{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}
  .bk-scr{height:8px;border-radius:50%;background:var(--bk-ac);box-shadow:0 6px 30px var(--bk-ac);margin:10px auto 6px;width:80%}
  .bk-scrt{text-align:center;font-size:11px;color:var(--bk-mut);letter-spacing:4px;margin-bottom:18px}
  .bk-seats{display:grid;gap:7px;justify-content:center;overflow-x:auto;padding-bottom:6px}
  .bk-row{display:flex;gap:6px;align-items:center}
  .bk-row b{width:16px;font-size:11px;color:var(--bk-mut);text-align:center}
  .bk-s{all:unset;cursor:pointer;width:24px;height:22px;border-radius:6px 6px 3px 3px;background:var(--bk-card);border:1px solid var(--bk-line);font-size:9px;display:grid;place-items:center;color:var(--bk-mut)}
  .bk-s.g{border-color:#c9a227}
  .bk-s.r{border-color:#a855f7;background:rgba(168,85,247,.15)}
  .bk-s.x{background:var(--bk-line);opacity:.5;cursor:not-allowed}
  .bk-s.on{background:var(--bk-ac);color:var(--bk-ac-txt);border-color:var(--bk-ac)}
  .bk-s:hover:not(.x){transform:scale(1.15)}
  .bk-gap{width:18px}
  .bk-leg{display:flex;gap:16px;justify-content:center;flex-wrap:wrap;font-size:12px;color:var(--bk-mut);margin-top:14px}
  .bk-leg i{display:inline-block;width:12px;height:12px;border-radius:3px;border:1px solid var(--bk-line);vertical-align:-2px;margin-right:5px}
  .bk-sn{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}
  .bk-sni{display:flex;align-items:center;gap:12px;background:var(--bk-card);border:1px solid var(--bk-line);border-radius:12px;padding:12px}
  .bk-sni .e{font-size:28px}.bk-sni .n{flex:1;font-size:14px}.bk-sni .n small{display:block;color:var(--bk-mut)}
  .bk-q{display:flex;align-items:center;gap:8px}.bk-q button{all:unset;cursor:pointer;width:28px;height:28px;border-radius:8px;background:var(--bk-line);text-align:center;font-weight:700}
  .bk-f{display:grid;grid-template-columns:1fr 1fr;gap:12px}
  .bk-f label{font-size:12px;color:var(--bk-mut);display:grid;gap:5px}
  .bk-f input{font:inherit;padding:11px 12px;border-radius:10px;border:1px solid var(--bk-line);background:var(--bk-card);color:var(--bk-txt)}
  .bk-pay{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;margin-top:16px}
  .bk-pay button{all:unset;cursor:pointer;border:1px solid var(--bk-line);background:var(--bk-card);border-radius:12px;padding:14px;text-align:center;font-weight:700;font-size:14px}
  .bk-pay button small{display:block;font-weight:500;color:var(--bk-mut);font-size:11px;margin-top:3px}
  .bk-pay button.on{border-color:var(--bk-ac);box-shadow:0 0 0 2px var(--bk-ac) inset}
  .bk-sum{background:var(--bk-card);border:1px solid var(--bk-line);border-radius:14px;padding:16px;margin-top:20px;font-size:14px}
  .bk-sum div{display:flex;justify-content:space-between;padding:4px 0}
  .bk-sum .t{border-top:1px dashed var(--bk-line);margin-top:8px;padding-top:10px;font-size:18px;font-weight:800}
  .bk-nav{display:flex;justify-content:space-between;gap:10px;margin-top:22px}
  .bk-btn{all:unset;cursor:pointer;background:var(--bk-ac);color:var(--bk-ac-txt);padding:13px 22px;border-radius:11px;font-weight:800;text-align:center}
  .bk-btn.gh{background:transparent;border:1px solid var(--bk-line);color:var(--bk-txt)}
  .bk-btn:disabled{opacity:.4;cursor:not-allowed}
  .bk-tk{max-width:420px;margin:auto;background:var(--bk-card);border:1px solid var(--bk-line);border-radius:18px;overflow:hidden}
  .bk-tk .top{padding:20px;background:linear-gradient(135deg,var(--bk-ac),#000a)}
  .bk-tk .mid{padding:20px;display:grid;grid-template-columns:1fr 1fr;gap:12px;font-size:14px}
  .bk-tk .mid small{display:block;color:var(--bk-mut);font-size:11px}
  .bk-tk .bot{border-top:2px dashed var(--bk-line);padding:20px;display:flex;gap:16px;align-items:center}
  .bk-qr{width:96px;height:96px;background:#fff;padding:6px;border-radius:8px;display:grid;grid-template-columns:repeat(11,1fr);flex:none}
  .bk-qr i{background:#000}.bk-qr i.w{background:#fff}
  .bk-ok{text-align:center;font-size:44px;margin-bottom:6px}
  @media(max-width:560px){.bk-f{grid-template-columns:1fr}.bk-s{width:19px;height:18px;font-size:0}.bk-row{gap:4px}.bk-gap{width:8px}}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  function seededTaken(key) {
    let h = 0; for (const c of key) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    const out = new Set(); for (let i = 0; i < 26; i++) { h = (h * 1103515245 + 12345) >>> 0; out.add("ABCDEFGHIJ"[h % 10] + (1 + (h >> 8) % 14)); }
    return out;
  }
  function qr(seed) {
    let h = 7, s = ""; for (const c of seed) h = (h * 33 + c.charCodeAt(0)) >>> 0;
    for (let i = 0; i < 121; i++) {
      const r = Math.floor(i / 11), c = i % 11, inC = (a, b) => r >= a && r < a + 3 && c >= b && c < b + 3;
      let black;
      if (inC(0, 0) || inC(0, 8) || inC(8, 0)) black = !((r === 1 || r === 9) && (c === 1 || c === 9)) ;
      else { h = (h * 1103515245 + 12345) >>> 0; black = (h >> 16) & 1; }
      s += `<i class="${black ? "" : "w"}"></i>`;
    }
    return `<div class="bk-qr">${s}</div>`;
  }

  function mount(el, opts) {
    opts = opts || {};
    const base = opts.base || "../";
    const days = D.days();
    const S = { step: 0, movie: opts.movieId || null, day: 0, time: null, seats: [], snacks: {}, name: "", phone: "", pay: "jazz" };
    const steps = ["Movie", "Show", "Seats", "Snacks", "Pay", "Ticket"];
    el.classList.add("bk");

    const priceOf = id => "HIJ".includes(id[0]) ? D.prices.recliner : "EFG".includes(id[0]) ? D.prices.gold : D.prices.standard;
    const movie = () => D.movies.find(m => m.id === S.movie);
    const ticketTotal = () => S.seats.reduce((t, id) => t + priceOf(id) + (movie() && movie().format === "3D" ? D.prices.d3extra : 0), 0);
    const snackTotal = () => Object.entries(S.snacks).reduce((t, [id, q]) => t + D.snacks.find(s => s.id === id).price * q, 0);
    const fee = () => S.seats.length ? 50 : 0;

    function summary() {
      const m = movie(); if (!m) return "";
      return `<div class="bk-sum"><div><span>${m.title} · ${m.format}</span><span></span></div>
        ${S.time ? `<div><span>${days[S.day].label}, ${days[S.day].num} ${days[S.day].mon} · ${S.time}</span><span>${D.halls.find(h => h.id === m.hall).name}</span></div>` : ""}
        ${S.seats.length ? `<div><span>Seats ${S.seats.join(", ")}</span><span>${D.rs(ticketTotal())}</span></div>` : ""}
        ${snackTotal() ? `<div><span>Snacks</span><span>${D.rs(snackTotal())}</span></div>` : ""}
        ${fee() ? `<div><span>Booking fee</span><span>${D.rs(fee())}</span></div>` : ""}
        <div class="t"><span>Total</span><span>${D.rs(ticketTotal() + snackTotal() + fee())}</span></div></div>`;
    }

    function render() {
      const m = movie();
      let body = "";
      if (S.step === 0) {
        body = `<h3>Which movie?</h3><div class="bk-mv">${D.movies.filter(x => x.status !== "soon").map(x => `<button data-mv="${x.id}" class="${S.movie === x.id ? "on" : ""}">${D.poster(x, base)}<small>${x.dur} · ${x.lang}</small></button>`).join("")}</div>`;
      } else if (S.step === 1) {
        const t = D.timesFor(days[S.day].date);
        body = `<h3>Pick date & show</h3><div class="bk-days">${days.map((d, i) => `<button class="bk-chip ${i === S.day ? "on" : ""}" data-day="${i}"><small>${d.label}</small>${d.num} ${d.mon}</button>`).join("")}</div>
          <div class="bk-times">${t.map(x => `<button class="bk-chip ${S.time === x ? "on" : ""}" data-time="${x}">${x}<small>${m.format} · ${D.halls.find(h => h.id === m.hall).name.split("·")[0]}</small></button>`).join("")}</div>${summary()}`;
      } else if (S.step === 2) {
        const taken = seededTaken(S.movie + S.day + S.time);
        body = `<h3>Select seats</h3><div class="bk-scr"></div><div class="bk-scrt">SCREEN THIS WAY</div><div class="bk-seats">${"ABCDEFGHIJ".split("").map(r => `<div class="bk-row"><b>${r}</b>${Array.from({ length: 14 }, (_, c) => {
          const id = r + (c + 1), cls = "HIJ".includes(r) ? "r" : "EFG".includes(r) ? "g" : "";
          return (c === 3 || c === 10 ? '<span class="bk-gap"></span>' : "") + `<button class="bk-s ${cls} ${taken.has(id) ? "x" : ""} ${S.seats.includes(id) ? "on" : ""}" data-seat="${id}" ${taken.has(id) ? "disabled" : ""}>${c + 1}</button>`;
        }).join("")}<b>${r}</b></div>`).join("")}</div>
          <div class="bk-leg"><span><i></i>Standard ${D.rs(D.prices.standard)}</span><span><i style="border-color:#c9a227"></i>Gold ${D.rs(D.prices.gold)}</span><span><i style="border-color:#a855f7;background:rgba(168,85,247,.2)"></i>Recliner ${D.rs(D.prices.recliner)}</span><span><i style="background:var(--bk-ac)"></i>Selected</span><span><i style="background:var(--bk-line)"></i>Booked</span></div>${summary()}`;
      } else if (S.step === 3) {
        body = `<h3>Add snacks <span style="font-weight:500;color:var(--bk-mut);font-size:14px">– ready when you arrive</span></h3><div class="bk-sn">${D.snacks.map(s => `<div class="bk-sni"><span class="e">${s.emoji}</span><span class="n">${s.name}<small>${D.rs(s.price)}</small></span><span class="bk-q"><button data-sn="${s.id}" data-d="-1">−</button><b>${S.snacks[s.id] || 0}</b><button data-sn="${s.id}" data-d="1">+</button></span></div>`).join("")}</div>${summary()}`;
      } else if (S.step === 4) {
        body = `<h3>Your details & payment</h3><div class="bk-f"><label>Full name<input id="bkName" value="${S.name}" placeholder="e.g. Ali Raza"></label><label>Mobile (WhatsApp)<input id="bkPhone" value="${S.phone}" placeholder="03xx-xxxxxxx"></label></div>
          <div class="bk-pay">${[["jazz", "JazzCash", "Mobile wallet"], ["easy", "Easypaisa", "Mobile wallet"], ["card", "Debit / Credit", "Visa · Mastercard"], ["cash", "Pay at Counter", "Reserve for 30 min"]].map(([k, n, s]) => `<button data-pay="${k}" class="${S.pay === k ? "on" : ""}">${n}<small>${s}</small></button>`).join("")}</div>
          <p style="font-size:12px;color:var(--bk-mut);margin-top:10px">Demo only – in the live website this connects to a real payment gateway.</p>${summary()}`;
      } else {
        const code = "IMGC-" + (Math.abs([...S.movie + S.seats.join("") + S.time].reduce((h, c) => h * 31 + c.charCodeAt(0) | 0, 0)) % 900000 + 100000);
        body = `<div class="bk-ok">🎉</div><h3 style="text-align:center">Booking confirmed!</h3><p style="text-align:center;color:var(--bk-mut);margin:-6px 0 20px">E-ticket sent to WhatsApp ${S.phone || ""}</p>
          <div class="bk-tk"><div class="top"><small style="opacity:.8;letter-spacing:3px;font-size:11px">IMGC MULTIPLEX · BUREWALA</small><div style="font-size:22px;font-weight:900;margin-top:4px">${m.title}</div></div>
          <div class="mid"><div><small>Date</small>${days[S.day].num} ${days[S.day].mon}</div><div><small>Time</small>${S.time}</div><div><small>Hall</small>${D.halls.find(h => h.id === m.hall).name}</div><div><small>Seats</small>${S.seats.join(", ")}</div>
          <div><small>Snacks</small>${snackTotal() ? Object.entries(S.snacks).filter(e => e[1]).map(([id, q]) => q + "× " + D.snacks.find(s => s.id === id).emoji).join(" ") : "–"}</div><div><small>Paid</small>${D.rs(ticketTotal() + snackTotal() + fee())}</div></div>
          <div class="bot">${qr(code)}<div><small style="color:var(--bk-mut)">Booking code</small><div style="font-size:20px;font-weight:900;letter-spacing:1px">${code}</div><small style="color:var(--bk-mut)">Show this QR at the entrance</small></div></div></div>`;
      }
      const can = [!!S.movie, !!S.time, S.seats.length > 0, true, true][S.step];
      el.innerHTML = `<div class="bk-steps">${steps.map((s, i) => `<span class="${i === S.step ? "on" : i < S.step ? "done" : ""}">${i < S.step ? "✓ " : ""}${s}</span>`).join("")}</div>${body}
        <div class="bk-nav">${S.step > 0 && S.step < 5 ? `<button class="bk-btn gh" data-back>← Back</button>` : "<span></span>"}
        ${S.step < 4 ? `<button class="bk-btn" data-next ${can ? "" : "disabled"}>Continue →</button>` : S.step === 4 ? `<button class="bk-btn" data-next>Pay ${D.rs(ticketTotal() + snackTotal() + fee())}</button>` : `<button class="bk-btn" data-reset>Book another</button>`}</div>`;
    }

    el.addEventListener("click", e => {
      const t = e.target.closest("button"); if (!t || t.disabled) return;
      if (t.dataset.mv) { S.movie = t.dataset.mv; S.time = null; S.seats = []; render(); return; }
      if (t.dataset.day) { S.day = +t.dataset.day; S.time = null; S.seats = []; }
      if (t.dataset.time) { S.time = t.dataset.time; S.seats = []; }
      if (t.dataset.seat) { const i = S.seats.indexOf(t.dataset.seat); i < 0 ? (S.seats.length < 10 && S.seats.push(t.dataset.seat)) : S.seats.splice(i, 1); }
      if (t.dataset.sn) { S.snacks[t.dataset.sn] = Math.max(0, (S.snacks[t.dataset.sn] || 0) + +t.dataset.d); }
      if (t.dataset.pay) S.pay = t.dataset.pay;
      if (t.hasAttribute("data-back")) S.step--;
      if (t.hasAttribute("data-next")) { if (S.step === 4) { const n = el.querySelector("#bkName"), p = el.querySelector("#bkPhone"); S.name = n.value; S.phone = p.value; } S.step++; if (S.step === 5 && opts.onDone) opts.onDone({ ...S, total: ticketTotal() + snackTotal() + fee(), movie: movie() }); el.scrollIntoView({ behavior: "smooth", block: "start" }); }
      if (t.hasAttribute("data-reset")) { Object.assign(S, { step: 0, movie: null, time: null, seats: [], snacks: {} }); }
      if (S.step === 4) { const n = el.querySelector("#bkName"), p = el.querySelector("#bkPhone"); if (n) { S.name = n.value; S.phone = p.value; } }
      render();
    });
    render();
    return { go(movieId) { S.movie = movieId; S.step = movieId ? 1 : 0; S.time = null; S.seats = []; render(); } };
  }
  return { mount };
})();
