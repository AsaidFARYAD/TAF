/* CUP2EAT – clickable prototype. All data lives in localStorage (no server needed for the demo). */
(() => {
'use strict';

/* ---------------- Data ---------------- */
const KEY = 'cup2eat_demo_v1';
const STATUSES = ['Placed', 'Confirmed', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered'];
const PACKS = [{ size: 6, label: 'Pack of 6', mult: 1 }, { size: 12, label: 'Pack of 12', mult: 1.9 }, { size: 24, label: 'Party Box 24', mult: 3.6 }];
const COUPONS = { CUP10: { type: 'pct', v: 10, label: '10% off' }, FIRST50: { type: 'flat', v: 50, min: 299, label: '₹50 off above ₹299' } };

function seedProducts() {
  return [
    { id: 'p1', name: 'Classic Dark Choco Cup', flavour: 'Dark Chocolate', cat: 'Chocolate', price: 299, mrp: 349, stock: 240, c1: '#4A2A1C', c2: '#2B1610', tag: 'BESTSELLER', rating: 4.9, reviews: 312, desc: 'Rich 55% dark chocolate cup with a crisp wafer lining. Perfect with hot coffee, cold coffee or a scoop of ice cream.' },
    { id: 'p2', name: 'Creamy Milk Choco Cup', flavour: 'Milk Chocolate', cat: 'Chocolate', price: 279, mrp: 329, stock: 180, c1: '#7B4A2E', c2: '#C9A27E', tag: 'KIDS FAVOURITE', rating: 4.8, reviews: 254, desc: 'Smooth, creamy milk chocolate cup that pairs beautifully with milkshakes and hot chocolate.' },
    { id: 'p3', name: 'White Velvet Cup', flavour: 'White Chocolate', cat: 'Chocolate', price: 299, mrp: 349, stock: 96, c1: '#F1DFC0', c2: '#6B3A22', tag: '', rating: 4.7, reviews: 141, desc: 'Velvety white chocolate cup with a hint of vanilla. Stunning with espresso or cold brew.' },
    { id: 'p4', name: 'Hazelnut Crunch Cup', flavour: 'Hazelnut', cat: 'Chocolate', price: 329, mrp: 399, stock: 18, c1: '#8A5A36', c2: '#D4B48A', tag: 'NEW', rating: 4.9, reviews: 88, desc: 'Roasted hazelnut praline cup with crunchy bits in every bite. Eat it, don\'t just sip from it!' },
    { id: 'p5', name: 'Mocha Rush Cup', flavour: 'Coffee Mocha', cat: 'Coffee', price: 319, mrp: 369, stock: 130, c1: '#5C3B28', c2: '#A87952', tag: '', rating: 4.8, reviews: 176, desc: 'Coffee-infused chocolate cup for true coffee lovers. Double the caffeine, double the fun.' },
    { id: 'p6', name: 'Strawberry Bliss Cup', flavour: 'Strawberry', cat: 'Fruity', price: 289, mrp: 339, stock: 72, c1: '#E87A90', c2: '#FFD6DE', tag: '', rating: 4.6, reviews: 102, desc: 'Pretty-in-pink strawberry chocolate cup. Made for milkshakes, falooda and party desserts.' },
    { id: 'p7', name: 'Salted Caramel Cup', flavour: 'Caramel', cat: 'Chocolate', price: 329, mrp: 389, stock: 0, c1: '#C98A3E', c2: '#F2D3A2', tag: '', rating: 4.9, reviews: 64, desc: 'Buttery caramel chocolate cup with a pinch of sea salt. Our most-requested flavour.' },
    { id: 'p8', name: 'Mint Choco Chill Cup', flavour: 'Mint Chocolate', cat: 'Fruity', price: 309, mrp: 359, stock: 54, c1: '#3E2A20', c2: '#BDE8D0', tag: '', rating: 4.5, reviews: 47, desc: 'Cool peppermint and dark chocolate. The ultimate summer cold-coffee companion.' },
    { id: 'p9', name: 'Assorted Party Box', flavour: 'Mixed Flavours', cat: 'Packs', price: 549, mrp: 699, stock: 60, c1: '#6B3A22', c2: '#F0A04B', tag: 'SAVE 21%', rating: 4.9, reviews: 203, desc: 'A mix of our top flavours. Ideal for birthdays, office parties, cafés and gifting.' },
  ];
}

function rng(seed) { let s = seed; return () => (s = (s * 9301 + 49297) % 233280) / 233280; }

function seedData() {
  const products = seedProducts();
  const users = [
    { id: 'u1', name: 'Demo Customer', email: 'demo@cup2eat.in', phone: '9876543210', pass: 'demo123', address: { line: '12, MG Road, Indiranagar', city: 'Bengaluru', state: 'Karnataka', pin: '560038' }, createdAt: Date.now() - 40 * 864e5 },
    { id: 'u2', name: 'Priya Sharma', email: 'priya@example.com', phone: '9811122233', pass: 'x', address: { line: 'B-204, Green Park', city: 'New Delhi', state: 'Delhi', pin: '110016' }, createdAt: Date.now() - 30 * 864e5 },
    { id: 'u3', name: 'Rahul Mehta', email: 'rahul@example.com', phone: '9822233344', pass: 'x', address: { line: '7, Carter Road, Bandra', city: 'Mumbai', state: 'Maharashtra', pin: '400050' }, createdAt: Date.now() - 22 * 864e5 },
    { id: 'u4', name: 'Ananya Iyer', email: 'ananya@example.com', phone: '9833344455', pass: 'x', address: { line: '45, Anna Nagar', city: 'Chennai', state: 'Tamil Nadu', pin: '600040' }, createdAt: Date.now() - 15 * 864e5 },
    { id: 'u5', name: 'Café Brew Hub', email: 'orders@brewhub.example', phone: '9844455566', pass: 'x', address: { line: 'Shop 3, FC Road', city: 'Pune', state: 'Maharashtra', pin: '411004' }, createdAt: Date.now() - 10 * 864e5 },
  ];
  const r = rng(42); const orders = []; let n = 1001;
  for (let d = 9; d >= 0; d--) {
    const count = 1 + Math.floor(r() * 3);
    for (let k = 0; k < count; k++) {
      const u = users[Math.floor(r() * users.length)];
      const lines = 1 + Math.floor(r() * 3); const items = [];
      for (let i = 0; i < lines; i++) {
        const p = products[Math.floor(r() * products.length)]; const pk = PACKS[Math.floor(r() * 3)];
        items.push({ pid: p.id, name: p.name, pack: pk.label, size: pk.size, price: packPrice(p, pk), qty: 1 + Math.floor(r() * 2) });
      }
      const t = Date.now() - d * 864e5 - Math.floor(r() * 8) * 36e5;
      const stIdx = d > 4 ? 5 : Math.min(5, Math.floor(r() * (6 - d)) + (d === 0 ? 0 : 1));
      const method = ['UPI', 'Card', 'COD', 'UPI', 'Net Banking'][Math.floor(r() * 5)];
      orders.push(buildOrder({ id: 'C2E' + n++, user: u, items, coupon: null, method, createdAt: t, statusIdx: stIdx, cancelled: d === 6 && k === 0 }));
    }
  }
  return { v: 1, products, users, orders, cart: [], session: null, admin: false, nextOrder: n,
    settings: { store: 'CUP2EAT', whatsapp: '919876543210', shipFee: 49, freeAbove: 499, gstin: '29ABCDE1234F1Z5', lowStock: 30 } };
}

function packPrice(p, pk) { return Math.round(p.price * pk.mult); }

function calcTotals(items, couponCode, settings) {
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  let discount = 0; const c = couponCode && COUPONS[couponCode];
  if (c) { if (c.type === 'pct') discount = Math.round(subtotal * c.v / 100); else if (subtotal >= (c.min || 0)) discount = c.v; }
  const after = subtotal - discount;
  const shipping = after === 0 || after >= settings.freeAbove ? 0 : settings.shipFee;
  return { subtotal, discount, shipping, total: after + shipping };
}

function buildOrder({ id, user, items, coupon, method, createdAt, statusIdx = 0, cancelled = false, address, settings }) {
  const s = settings || { shipFee: 49, freeAbove: 499 };
  const t = calcTotals(items, coupon, s);
  const history = [];
  for (let i = 0; i <= statusIdx; i++) history.push({ s: STATUSES[i], t: createdAt + i * (5 + i * 3) * 36e5 });
  if (cancelled) history.splice(1), history.push({ s: 'Cancelled', t: createdAt + 3 * 36e5 });
  return { id, userId: user.id, name: user.name, email: user.email, phone: user.phone, address: address || { ...user.address },
    items, coupon, ...t, method, paid: method !== 'COD' || statusIdx === 5,
    status: cancelled ? 'Cancelled' : STATUSES[statusIdx], history, createdAt,
    awb: 'DLV' + String(createdAt).slice(-8) };
}

let db;
try { db = JSON.parse(localStorage.getItem(KEY)); } catch (e) { db = null; }
if (!db || db.v !== 1) db = seedData();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) {} };
save();

const ui = { cat: 'All', sort: 'popular', q: '', pd: { pack: 0, qty: 1 }, coupon: '', pay: 'UPI', returnTo: '', adminOrderFilter: 'All' };

/* ---------------- Helpers ---------------- */
const $ = (s, el = document) => el.querySelector(s);
const inr = n => '₹' + Number(n).toLocaleString('en-IN');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtDate = t => new Date(t).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
const fmtDT = t => new Date(t).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
const prod = id => db.products.find(p => p.id === id);
const me = () => db.users.find(u => u.id === db.session);
const pillClass = s => 's-' + s.split(' ')[0];
const stars = r => '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));

function shade(hex, pct) {
  const n = parseInt(hex.slice(1), 16); const f = pct / 100;
  const adj = c => Math.max(0, Math.min(255, Math.round(f >= 0 ? c + (255 - c) * f : c * (1 + f))));
  return '#' + [n >> 16, (n >> 8) & 255, n & 255].map(adj).map(c => c.toString(16).padStart(2, '0')).join('');
}
const bgFor = p => `background:radial-gradient(circle at 50% 60%, ${shade(p.c2, 55)} 0%, ${shade(p.c2, 80)} 70%)`;

let uid = 0;
function cupSVG(p, size = 180) {
  const id = 'cg' + (++uid); const c1 = p.c1, c2 = p.c2;
  const dark = shade(c1, -30), light = shade(c1, 22);
  return `<svg viewBox="0 0 200 230" width="${size}" height="${size * 1.15}" aria-hidden="true">
  <defs><linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="${dark}"/><stop offset=".35" stop-color="${light}"/><stop offset=".6" stop-color="${c1}"/><stop offset="1" stop-color="${dark}"/></linearGradient></defs>
  <g class="steam" fill="none" stroke="${shade(c1, 40)}" stroke-width="5" stroke-linecap="round">
    <path d="M78 46 q-8 -12 0 -24 q8 -12 0 -22"/><path d="M100 42 q-8 -12 0 -24 q8 -12 0 -22"/><path d="M122 46 q-8 -12 0 -24 q8 -12 0 -22"/></g>
  <ellipse cx="100" cy="215" rx="58" ry="9" fill="rgba(0,0,0,.13)"/>
  <path d="M36 74 L58 200 Q100 214 142 200 L164 74 Z" fill="url(#${id})"/>
  <path d="M48 120 Q100 132 152 120" stroke="${dark}" stroke-width="3" fill="none" opacity=".35"/>
  <path d="M53 160 Q100 172 147 160" stroke="${dark}" stroke-width="3" fill="none" opacity=".35"/>
  <ellipse cx="100" cy="74" rx="64" ry="17" fill="${dark}"/>
  <ellipse cx="100" cy="77" rx="56" ry="12.5" fill="${c2}"/>
  <ellipse cx="88" cy="74" rx="20" ry="4" fill="#fff" opacity=".25"/>
  <path d="M44 80 q3 22 9 22 q6 0 6 -14 q2 26 10 26 q8 0 7 -22 l0 -6 Z" fill="${shade(c1, 8)}" opacity=".95"/>
  <path d="M128 84 q2 18 8 18 q7 0 6 -20 Z" fill="${shade(c1, 8)}" opacity=".95"/>
  <circle cx="80" cy="77" r="2.4" fill="#fff" opacity=".8"/><circle cx="112" cy="79" r="2" fill="${shade(c1, 30)}"/><circle cx="100" cy="75" r="2.2" fill="#F28BA0"/>
  <path d="M60 92 L74 190" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".18"/>
  </svg>`;
}

function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2400); }
function modal(html, wide) { $('#modalRoot').innerHTML = `<div class="modal-bg" data-act="closeModalBg"><div class="modal ${wide ? 'wide' : ''}">${html}</div></div>`; }
function closeModal() { $('#modalRoot').innerHTML = ''; }
function go(h) { if (location.hash === h) render(); else location.hash = h; }

function waLink(text) { return `https://wa.me/${db.settings.whatsapp}?text=${encodeURIComponent(text)}`; }

/* ---------------- Cart ---------------- */
const cartKey = (pid, size) => pid + ':' + size;
function cartItems() {
  return db.cart.map(c => { const p = prod(c.pid); if (!p) return null; const pk = PACKS.find(x => x.size === c.size);
    return { ...c, p, pk, name: p.name, pack: pk.label, price: packPrice(p, pk) }; }).filter(Boolean);
}
const cartCount = () => db.cart.reduce((s, c) => s + c.qty, 0);
const availableUnits = (pid, exceptKey) => prod(pid).stock - db.cart.filter(c => c.pid === pid && cartKey(c.pid, c.size) !== exceptKey).reduce((s, c) => s + c.size * c.qty, 0);
function addToCart(pid, size, qty = 1, silent) {
  const ex = db.cart.find(c => c.pid === pid && c.size === size);
  const key = cartKey(pid, size); const curQty = ex ? ex.qty : 0;
  if ((curQty + qty) * size > availableUnits(pid, key)) { toast('Sorry, not enough stock for that quantity'); return false; }
  if (ex) ex.qty += qty; else db.cart.push({ pid, size, qty });
  save(); updateHeader(true); if (!silent) toast('Added to cart 🛒'); return true;
}

/* ---------------- Header ---------------- */
function updateHeader(bump) {
  const c = $('#cartCount'); c.textContent = cartCount();
  if (bump) { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }
  const u = me(); $('#accountLabel').textContent = u ? u.name.split(' ')[0] : 'Login';
  const h = location.hash || '#/';
  document.querySelectorAll('.main-nav a').forEach(a => { const href = a.getAttribute('href'); a.classList.toggle('active', href === '#/' ? h === '#/' || h === '#' : h.startsWith(href)); });
}

/* ---------------- Views: store ---------------- */
function productCard(p) {
  const oos = p.stock <= 0; const low = !oos && p.stock <= db.settings.lowStock;
  const off = Math.round((1 - p.price / p.mrp) * 100);
  return `<article class="card">
    <div class="p-media" style="${bgFor(p)}" data-act="open" data-id="${p.id}">
      ${oos ? '<span class="tag oos">OUT OF STOCK</span>' : p.tag ? `<span class="tag">${esc(p.tag)}</span>` : ''}
      ${low ? `<span class="tag low">Only ${p.stock} left</span>` : ''}
      ${cupSVG(p, 150)}
    </div>
    <div class="p-body">
      <div class="p-flavour">${esc(p.flavour)}</div>
      <div class="p-name" data-act="open" data-id="${p.id}">${esc(p.name)}</div>
      <div class="rating">${stars(p.rating)} <span>${p.rating} (${p.reviews})</span></div>
      <div class="price-row"><span class="price">${inr(p.price)}</span><span class="mrp">${inr(p.mrp)}</span><span class="off">${off}% off</span></div>
      <div class="muted" style="font-size:12px">Pack of 6 cups · Inclusive of all taxes</div>
      <div class="p-actions">
        <button class="btn btn-ghost btn-sm" data-act="add" data-id="${p.id}" ${oos ? 'disabled' : ''}>Add to Cart</button>
        <button class="btn btn-primary btn-sm" data-act="buy" data-id="${p.id}" ${oos ? 'disabled' : ''}>Buy Now</button>
      </div>
    </div></article>`;
}

function vHome() {
  const hero = prod('p1'); const best = db.products.filter(p => p.stock > 0).sort((a, b) => b.reviews - a.reviews).slice(0, 4);
  return `
  <section class="hero"><div class="wrap hero-grid">
    <div>
      <span class="eyebrow">🌱 India's tastiest zero-waste cup</span>
      <h1>Sip it.<br>Then <em>eat the cup!</em></h1>
      <p class="lead">CUP2EAT makes 100% edible cups from real chocolate. Pour in your coffee, shake or ice cream, enjoy every sip, and then eat the cup. No plastic, no paper, no washing up.</p>
      <div class="hero-cta"><a href="#/shop" class="btn btn-primary">Shop Flavours →</a><a href="#" data-act="whatsapp" class="btn btn-ghost">💬 Bulk / Café Orders</a></div>
      <div class="hero-stats"><div><b>25,000+</b><span>Cups enjoyed</span></div><div><b>4.8★</b><span>Average rating</span></div><div><b>0 g</b><span>Plastic waste</span></div></div>
      <p class="muted" style="font-size:12px;margin-top:10px">Figures are placeholders, to be replaced with CUP2EAT's real numbers.</p>
    </div>
    <div class="hero-art"><div class="hero-blob"></div><div class="hero-cup">${cupSVG(hero, 300)}</div>
      <div class="chip-float c1">🍫 Real chocolate</div><div class="chip-float c2">♻️ 100% edible</div><div class="chip-float c3">⭐ 4.9 · 312 reviews</div></div>
  </div></section>
  <section class="strip"><div class="wrap strip-grid">
    <div class="strip-item"><span>🍫</span><div>Real Chocolate<small>No compound, no shortcuts</small></div></div>
    <div class="strip-item"><span>🚚</span><div>Pan-India Delivery<small>Free above ${inr(db.settings.freeAbove)}</small></div></div>
    <div class="strip-item"><span>🔒</span><div>Secure Payments<small>UPI · Cards · COD</small></div></div>
    <div class="strip-item"><span>💬</span><div>WhatsApp Support<small>Quick replies, 7 days</small></div></div>
  </div></section>
  <section class="section"><div class="wrap">
    <div class="section-head"><div><div class="kicker">Bestsellers</div><h2>Our most-loved cups</h2><p>Hand-crafted in small batches, delivered fresh.</p></div><a href="#/shop" class="btn btn-ghost">View all products</a></div>
    <div class="grid">${best.map(productCard).join('')}</div>
  </div></section>
  <section class="section alt"><div class="wrap">
    <div class="section-head"><div><div class="kicker">How it works</div><h2>Three steps to happiness</h2></div></div>
    <div class="steps">
      <div class="step"><div class="step-num">01</div><div class="step-ico">☕</div><h3>Pour</h3><p class="muted">Fill your CUP2EAT with coffee, cold coffee, a shake or ice cream. Hot or cold, it holds.</p></div>
      <div class="step"><div class="step-num">02</div><div class="step-ico">😋</div><h3>Sip</h3><p class="muted">Enjoy your drink as the chocolate slowly adds its flavour. Every sip tastes better.</p></div>
      <div class="step"><div class="step-num">03</div><div class="step-ico">🍫</div><h3>Eat the cup</h3><p class="muted">Finished? Eat the cup! Crunchy, chocolatey, and nothing goes in the bin.</p></div>
    </div>
  </div></section>
  <section class="section"><div class="wrap">
    <div class="section-head"><div><div class="kicker">Reviews</div><h2>People can't stop eating them</h2><p>Sample reviews for the prototype. Real customer reviews go here.</p></div></div>
    <div class="testis">
      ${[['Priya S.', 'Delhi', 'Ordered the party box for my daughter\'s birthday. The kids went crazy! Delivery was quick and every cup arrived perfect.'],
         ['Rahul M.', 'Mumbai', 'Cold coffee in a dark chocolate cup is a whole new experience. I now order every month.'],
         ['Café Brew Hub', 'Pune', 'We serve our signature mocha in CUP2EAT. Customers love it, and we cut our paper cup use completely.']]
        .map(([n, c, t], i) => `<div class="testi"><div class="rating">★★★★★</div><p>“${t}”</p><div class="who"><div class="avatar" style="background:${['#D9822B', '#7B4A2E', '#E87A90'][i]}">${n[0]}</div><div>${n}<div class="muted" style="font-size:13px;font-weight:400">${c}</div></div></div></div>`).join('')}
    </div>
  </div></section>
  <section class="section" style="padding-top:0"><div class="wrap"><div class="cta-band">
    <div><h2>Own a café or planning an event?</h2><p>Get special bulk pricing and custom-branded cups. Message us on WhatsApp.</p></div>
    <a href="#" data-act="whatsapp" class="btn btn-wa">💬 Chat on WhatsApp</a></div></div></section>`;
}

function vShop(q) {
  if (q.get('cat')) ui.cat = q.get('cat');
  const cats = ['All', 'Chocolate', 'Coffee', 'Fruity', 'Packs'];
  return `<div class="wrap"><div class="page-head"><div class="crumbs"><a href="#/">Home</a> / Shop</div><h1>Shop all flavours</h1><p class="muted">Every cup is 100% edible. Choose your flavour and pack size.</p></div>
    <div class="toolbar">
      <div class="chips">${cats.map(c => `<button class="chip ${ui.cat === c ? 'active' : ''}" data-act="cat" data-cat="${c}">${c}</button>`).join('')}</div>
      <div class="search"><input id="shopSearch" placeholder="Search flavours…" value="${esc(ui.q)}"></div>
      <select class="input" id="shopSort" style="width:auto">
        ${[['popular', 'Most popular'], ['low', 'Price: low to high'], ['high', 'Price: high to low'], ['rating', 'Top rated']].map(([v, l]) => `<option value="${v}" ${ui.sort === v ? 'selected' : ''}>${l}</option>`).join('')}
      </select>
    </div>
    <div id="shopGrid" style="padding-bottom:70px">${shopGrid()}</div></div>`;
}
function shopGrid() {
  let list = db.products.filter(p => (ui.cat === 'All' || p.cat === ui.cat) && (p.name + p.flavour).toLowerCase().includes(ui.q.toLowerCase()));
  const s = { popular: (a, b) => b.reviews - a.reviews, low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, rating: (a, b) => b.rating - a.rating }[ui.sort];
  list = list.sort(s);
  return list.length ? `<div class="grid">${list.map(productCard).join('')}</div>` : `<div class="empty"><div class="big">🔍</div>No cups match your search.</div>`;
}

function vProduct(id) {
  const p = prod(id); if (!p) return vNotFound();
  const pk = PACKS[ui.pd.pack]; const price = packPrice(p, pk); const mrp = Math.round(p.mrp * pk.mult);
  const avail = availableUnits(p.id, null);
  const st = p.stock <= 0 ? ['oos', '✕ Out of stock. Message us on WhatsApp to get notified.'] : p.stock <= db.settings.lowStock ? ['low', `⚡ Hurry! Only ${p.stock} cups left in stock`] : ['ok', `✓ In stock, ships within 24 hours`];
  const related = db.products.filter(x => x.id !== p.id && x.stock > 0).slice(0, 4);
  return `<div class="wrap"><div class="page-head" style="padding-bottom:0"><div class="crumbs"><a href="#/">Home</a> / <a href="#/shop">Shop</a> / ${esc(p.name)}</div></div>
  <div class="pd">
    <div class="pd-media" style="${bgFor(p)}">${cupSVG(p, 300)}</div>
    <div>
      <div class="p-flavour">${esc(p.flavour)}</div>
      <h1>${esc(p.name)}</h1>
      <div class="rating" style="font-size:15px">${stars(p.rating)} <span>${p.rating} · ${p.reviews} reviews</span></div>
      <div class="price-row" style="padding-top:16px"><span class="price">${inr(price)}</span><span class="mrp">${inr(mrp)}</span><span class="off">${Math.round((1 - price / mrp) * 100)}% off</span></div>
      <div class="muted" style="font-size:13px">Inclusive of all taxes · ${inr(Math.round(price / pk.size))} per cup</div>
      <p style="margin-top:18px">${esc(p.desc)}</p>
      <div class="opt-label">Choose pack size</div>
      <div class="packs">${PACKS.map((x, i) => `<button class="pack ${i === ui.pd.pack ? 'active' : ''}" data-act="pack" data-i="${i}"><b>${x.label}</b><small>${inr(packPrice(p, x))}${i ? ` · save ${Math.round((1 - x.mult / (x.size / 6)) * 100)}%` : ''}</small></button>`).join('')}</div>
      <div class="opt-label">Quantity</div>
      <div class="qty"><button data-act="pdQty" data-d="-1">−</button><span>${ui.pd.qty}</span><button data-act="pdQty" data-d="1">+</button></div>
      <div class="stock-line ${st[0]}">${st[1]}</div>
      <div class="pd-actions">
        <button class="btn btn-ghost" data-act="pdAdd" data-id="${p.id}" ${avail < pk.size ? 'disabled' : ''}>Add to Cart</button>
        <button class="btn btn-primary" data-act="pdBuy" data-id="${p.id}" ${avail < pk.size ? 'disabled' : ''}>Buy Now</button>
      </div>
      <a href="#" class="btn btn-wa btn-block" style="margin-top:12px" data-act="waProduct" data-id="${p.id}">💬 Ask about this product on WhatsApp</a>
      <div class="perks"><div class="perk">🍫 Real chocolate</div><div class="perk">🌡️ Holds hot & cold drinks</div><div class="perk">📦 Safe, insulated packing</div><div class="perk">🌱 Zero plastic, zero waste</div></div>
    </div>
  </div>
  <div class="section-head"><div><h2 style="font-size:30px">You may also like</h2></div></div>
  <div class="grid" style="padding-bottom:70px">${related.map(productCard).join('')}</div></div>`;
}

function vCart() {
  const items = cartItems();
  if (!items.length) return `<div class="wrap"><div class="page-head"><h1>Your cart</h1></div><div class="empty" style="padding-bottom:100px"><div class="big">🛒</div><p>Your cart is empty. Time to find a flavour you'll love!</p><a href="#/shop" class="btn btn-primary" style="margin-top:20px">Start shopping</a></div></div>`;
  const t = calcTotals(items, ui.coupon, db.settings);
  return `<div class="wrap"><div class="page-head"><div class="crumbs"><a href="#/">Home</a> / Cart</div><h1>Your cart</h1></div>
  <div class="two-col" style="margin-top:20px">
    <div class="panel">${items.map(i => `<div class="cart-item">
      <div class="thumb" style="${bgFor(i.p)}">${cupSVG(i.p, 52)}</div>
      <div><div class="ci-name">${esc(i.name)}</div><div class="ci-meta">${i.pack} · ${inr(i.price)} each</div>
        <div class="qty" style="margin-top:8px"><button data-act="cq" data-k="${cartKey(i.pid, i.size)}" data-d="-1">−</button><span>${i.qty}</span><button data-act="cq" data-k="${cartKey(i.pid, i.size)}" data-d="1">+</button></div></div>
      <div class="ci-right"><b>${inr(i.price * i.qty)}</b><button class="link" style="color:var(--bad);font-size:13px" data-act="crm" data-k="${cartKey(i.pid, i.size)}">Remove</button></div>
    </div>`).join('')}</div>
    <div class="panel">
      <h3>Order summary</h3>
      ${summaryRows(t)}
      <div class="coupon"><input class="input" id="couponIn" placeholder="Coupon code" value="${esc(ui.coupon)}"><button class="btn btn-ghost btn-sm" data-act="coupon">Apply</button></div>
      ${ui.coupon && COUPONS[ui.coupon] ? `<div class="note">🎉 <b>${ui.coupon}</b> applied: ${COUPONS[ui.coupon].label}. <button class="link" data-act="rmCoupon">Remove</button></div>` : `<div class="note">Try <b>CUP10</b> for 10% off or <b>FIRST50</b> for ₹50 off.</div>`}
      ${t.shipping ? `<p class="muted" style="font-size:13px;margin-top:10px">Add ${inr(db.settings.freeAbove - (t.subtotal - t.discount))} more for FREE delivery 🚚</p>` : ''}
      <button class="btn btn-primary btn-block" style="margin-top:16px" data-act="toCheckout">Proceed to Checkout →</button>
      <a href="#/shop" class="btn btn-block" style="margin-top:6px">Continue shopping</a>
    </div>
  </div></div>`;
}
function summaryRows(t) {
  return `<div class="sum-row"><span>Subtotal</span><span>${inr(t.subtotal)}</span></div>
    ${t.discount ? `<div class="sum-row" style="color:var(--ok)"><span>Discount</span><span>− ${inr(t.discount)}</span></div>` : ''}
    <div class="sum-row"><span>Delivery</span><span>${t.shipping ? inr(t.shipping) : '<b style="color:var(--ok)">FREE</b>'}</span></div>
    <div class="sum-row total"><span>Total</span><span>${inr(t.total)}</span></div>
    <div class="muted" style="font-size:12px">Inclusive of GST</div>`;
}

function vCheckout() {
  const u = me(); if (!u) { ui.returnTo = '#/checkout'; go('#/login'); return ''; }
  const items = cartItems(); if (!items.length) { go('#/cart'); return ''; }
  const t = calcTotals(items, ui.coupon, db.settings); const a = u.address || {};
  const opts = [['UPI', '📱', 'UPI', 'GPay, PhonePe, Paytm, BHIM'], ['Card', '💳', 'Credit / Debit Card', 'Visa, Mastercard, RuPay'], ['Net Banking', '🏦', 'Net Banking', 'All major Indian banks'], ['COD', '💵', 'Cash on Delivery', 'Pay when your order arrives']];
  return `<div class="wrap"><div class="page-head"><div class="crumbs"><a href="#/cart">Cart</a> / Checkout</div><h1>Checkout</h1></div>
  <form class="two-col" style="margin-top:20px" data-form="checkout">
    <div class="stack">
      <div class="panel"><h3>📍 Delivery address</h3><div class="form-grid">
        <label class="f">Full name<input class="input" name="name" required value="${esc(u.name)}"></label>
        <label class="f">Mobile number<input class="input" name="phone" required pattern="[0-9]{10}" title="10-digit mobile number" value="${esc(u.phone)}"></label>
        <label class="f full">Address<input class="input" name="line" required value="${esc(a.line)}" placeholder="House no, street, area"></label>
        <label class="f">City<input class="input" name="city" required value="${esc(a.city)}"></label>
        <label class="f">State<input class="input" name="state" required value="${esc(a.state)}"></label>
        <label class="f">PIN code<input class="input" name="pin" required pattern="[0-9]{6}" title="6-digit PIN code" value="${esc(a.pin)}"></label>
      </div></div>
      <div class="panel"><h3>💳 Payment method</h3><div class="pay-opts">
        ${opts.map(([v, i, l, s]) => `<label class="pay-opt ${ui.pay === v ? 'active' : ''}"><input type="radio" name="pay" value="${v}" ${ui.pay === v ? 'checked' : ''} data-act="pay"><span class="pi">${i}</span><span><b>${l}</b><small>${s}</small></span></label>`).join('')}
      </div><p class="muted" style="font-size:12px;margin-top:12px">🔒 Payments are processed by a secure, RBI-compliant gateway (Razorpay / Cashfree / PhonePe). Card details never touch our servers.</p></div>
    </div>
    <div class="panel"><h3>Your order</h3>
      ${items.map(i => `<div class="sum-row"><span>${esc(i.name)} <span class="muted">× ${i.qty} (${i.pack})</span></span><span>${inr(i.price * i.qty)}</span></div>`).join('')}
      <hr style="border:0;border-top:1px solid var(--line);margin:10px 0">
      ${summaryRows(t)}
      <button class="btn btn-primary btn-block" style="margin-top:18px">${ui.pay === 'COD' ? 'Place Order' : 'Pay ' + inr(t.total) + ' securely'}</button>
    </div>
  </form></div>`;
}

function placeOrder(form) {
  const u = me(); const f = Object.fromEntries(new FormData(form));
  const items = cartItems();
  for (const i of items) if (i.size * i.qty > prod(i.pid).stock) { toast(`${i.name} no longer has enough stock`); return; }
  const finish = () => {
    const id = 'C2E' + db.nextOrder++;
    const order = buildOrder({ id, user: { ...u, name: f.name, phone: f.phone }, items: items.map(i => ({ pid: i.pid, name: i.name, pack: i.pack, size: i.size, price: i.price, qty: i.qty })),
      coupon: COUPONS[ui.coupon] ? ui.coupon : null, method: ui.pay, createdAt: Date.now(), address: { line: f.line, city: f.city, state: f.state, pin: f.pin }, settings: db.settings });
    items.forEach(i => { prod(i.pid).stock -= i.size * i.qty; });
    u.address = { line: f.line, city: f.city, state: f.state, pin: f.pin }; u.phone = f.phone;
    db.orders.push(order); db.cart = []; ui.coupon = ''; save(); closeModal(); updateHeader();
    go('#/order/' + id + '?new=1');
  };
  const total = calcTotals(items, ui.coupon, db.settings).total;
  if (ui.pay === 'COD') return finish();
  modal(`<div class="gateway-head"><span>🔒 Secure Checkout</span><b>${inr(total)}</b></div>
    <div id="gw"><p class="muted">Paying via <b>${ui.pay}</b> to <b>CUP2EAT</b></p>
    ${ui.pay === 'UPI' ? `<div style="display:grid;place-items:center;margin:16px 0">${fakeQR()}<p class="muted" style="font-size:13px;margin-top:8px">Scan with any UPI app</p></div>` : ''}
    <div class="note" style="margin:14px 0">Demo mode: no real money is charged. In the live site this opens the real payment gateway.</div>
    <button class="btn btn-accent btn-block" id="gwPay">Simulate successful payment</button>
    <button class="btn btn-block" data-act="closeModal" style="margin-top:6px">Cancel</button></div>`);
  $('#gwPay').onclick = () => {
    $('#gw').innerHTML = '<div class="spinner"></div><p class="center muted">Processing payment…</p>';
    setTimeout(() => { $('#gw').innerHTML = '<div class="check-anim">✓</div><h3 class="center">Payment successful</h3><p class="center muted">Creating your order…</p>'; setTimeout(finish, 1100); }, 1600);
  };
}
function fakeQR() {
  const r = rng(7); let cells = '';
  for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
    const finder = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
    const on = finder ? ((x % 14 === 0 || x % 14 === 6 || y % 14 === 0 || y % 14 === 6 || (x % 14 > 1 && x % 14 < 5 && y % 14 > 1 && y % 14 < 5))) : r() > .5;
    if (on) cells += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
  }
  return `<svg viewBox="-1 -1 23 23" width="150" height="150" style="background:#fff;border:1px solid var(--line);border-radius:10px;padding:6px"><g fill="#2A1A12">${cells}</g></svg>`;
}

/* ---------------- Views: account ---------------- */
function vAuth(mode) {
  if (me()) { go('#/account'); return ''; }
  const reg = mode === 'register';
  return `<div class="auth"><div class="auth-card">
    <div class="logo" style="margin-bottom:18px"><span class="logo-cup">☕</span><span>CUP<b>2</b>EAT</span></div>
    <h1>${reg ? 'Create account' : 'Welcome back!'}</h1><p class="muted">${reg ? 'Join to track orders and check out faster.' : 'Log in to track orders and check out faster.'}</p>
    <div class="auth-tabs"><a href="#/login" class="${reg ? '' : 'active'}">Login</a><a href="#/register" class="${reg ? 'active' : ''}">Register</a></div>
    <form class="stack" data-form="${reg ? 'register' : 'login'}">
      ${reg ? `<label class="f">Full name<input class="input" name="name" required></label><label class="f">Mobile number<input class="input" name="phone" required pattern="[0-9]{10}" title="10-digit mobile number"></label>` : ''}
      <label class="f">Email<input class="input" type="email" name="email" required></label>
      <label class="f">Password<input class="input" type="password" name="pass" required minlength="6"></label>
      <div class="err" id="authErr"></div>
      <button class="btn btn-primary btn-block">${reg ? 'Create account' : 'Login'}</button>
      <p class="muted" style="font-size:12px">Prototype only: use test details. Nothing is sent anywhere; it stays in this browser.</p>
    </form>
    ${reg ? '' : `<div class="demo"><b>Demo customer:</b> demo@cup2eat.in / demo123 <button class="link" data-act="fillDemo">Fill in</button></div>`}
  </div></div>`;
}

function vAccount() {
  const u = me(); if (!u) { ui.returnTo = '#/account'; go('#/login'); return ''; }
  const orders = db.orders.filter(o => o.userId === u.id).sort((a, b) => b.createdAt - a.createdAt);
  const spent = orders.filter(o => o.status !== 'Cancelled').reduce((s, o) => s + o.total, 0);
  return `<div class="wrap" style="padding-bottom:70px"><div class="page-head"><div class="crumbs"><a href="#/">Home</a> / My account</div></div>
    <div class="acct-head"><div class="acct-user"><div class="avatar">${esc(u.name[0])}</div><div><h1 style="font-size:32px">Hi, ${esc(u.name.split(' ')[0])} 👋</h1><div class="muted">${esc(u.email)} · ${esc(u.phone)}</div></div></div>
      <button class="btn btn-ghost btn-sm" data-act="logout">Logout</button></div>
    <div class="kpis" style="grid-template-columns:repeat(3,1fr)">
      <div class="kpi"><div class="kpi-top">Total orders<span class="kpi-ico" style="background:#FFF1E0">📦</span></div><b>${orders.length}</b></div>
      <div class="kpi"><div class="kpi-top">Total spent<span class="kpi-ico" style="background:#E6F7EC">💰</span></div><b>${inr(spent)}</b></div>
      <div class="kpi"><div class="kpi-top">Active orders<span class="kpi-ico" style="background:#EAF1FD">🚚</span></div><b>${orders.filter(o => !['Delivered', 'Cancelled'].includes(o.status)).length}</b></div>
    </div>
    <div class="panel"><h3>Order history</h3>
    ${orders.length ? `<div class="table-wrap"><table class="t"><thead><tr><th>Order</th><th>Date</th><th>Items</th><th>Total</th><th>Status</th><th></th></tr></thead><tbody>
      ${orders.map(o => `<tr><td><b>#${o.id}</b></td><td>${fmtDate(o.createdAt)}</td><td>${o.items.reduce((s, i) => s + i.qty, 0)} item(s)</td><td><b>${inr(o.total)}</b></td><td><span class="pill ${pillClass(o.status)}">${o.status}</span></td>
      <td><div class="row-actions"><a class="btn btn-ghost btn-sm" href="#/order/${o.id}">Track</a><a class="btn btn-sm" href="#/invoice/${o.id}">Invoice</a><button class="btn btn-sm" data-act="reorder" data-id="${o.id}">Reorder</button></div></td></tr>`).join('')}
    </tbody></table></div>` : `<div class="empty"><div class="big">📦</div>No orders yet. <a class="link" href="#/shop">Start shopping</a></div>`}
    </div></div>`;
}

function timeline(o) {
  if (o.status === 'Cancelled') return `<div class="timeline">${o.history.map(h => `<div class="tl-step done"><span class="tl-dot" ${h.s === 'Cancelled' ? 'style="background:var(--bad);border-color:var(--bad)"' : ''}></span><b>${h.s}</b><small>${fmtDT(h.t)}</small></div>`).join('')}</div>`;
  const idx = STATUSES.indexOf(o.status);
  const desc = ['We\'ve received your order', 'Your order is confirmed & being prepared', 'Cups packed safely in insulated box', 'Handed to courier partner · AWB ' + o.awb, 'Our delivery partner is on the way', 'Delivered. Enjoy your CUP2EAT! 🍫'];
  return `<div class="progress"><i style="width:${(idx / 5) * 100}%"></i></div><div class="timeline">${STATUSES.map((s, i) => {
    const h = o.history.find(x => x.s === s);
    return `<div class="tl-step ${i < idx || (i === idx && i === 5) ? 'done' : i === idx ? 'current' : ''}"><span class="tl-dot"></span><b>${s}</b><small>${h ? fmtDT(h.t) + ' · ' : ''}${desc[i]}</small></div>`; }).join('')}</div>`;
}

function vOrder(id, q) {
  const o = db.orders.find(x => x.id === id); if (!o) return vNotFound();
  const u = me(); if (!db.admin && (!u || u.id !== o.userId) && q.get('guest') !== '1') { ui.returnTo = '#/order/' + id; go('#/login'); return ''; }
  const fresh = q.get('new') === '1';
  return `<div class="wrap" style="padding-bottom:70px"><div class="page-head"><div class="crumbs"><a href="#/account">My account</a> / Order #${o.id}</div><h1>Order #${o.id}</h1><p class="muted">Placed on ${fmtDT(o.createdAt)}</p></div>
  ${fresh ? `<div class="success-banner"><div class="big">🎉</div><div><h3 style="font-size:22px">Thank you! Your order is placed.</h3><p class="muted">A confirmation has been sent to ${esc(o.email)}${' & WhatsApp ' + esc(o.phone)}. Your invoice is ready to download.</p></div></div>` : ''}
  <div class="two-col" style="margin-top:20px">
    <div class="panel"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><h3 style="margin:0">Order tracking</h3><span class="pill ${pillClass(o.status)}">${o.status}</span></div>
      <div style="margin-top:14px">${timeline(o)}</div></div>
    <div class="stack">
      <div class="panel"><h3>Items</h3>${o.items.map(i => { const p = prod(i.pid) || { c1: '#7B4A2E', c2: '#C9A27E' }; return `<div class="cart-item" style="grid-template-columns:56px 1fr auto"><div class="thumb" style="width:56px;height:56px;${bgFor(p)}">${cupSVG(p, 36)}</div><div><div class="ci-name" style="font-size:14px">${esc(i.name)}</div><div class="ci-meta">${i.pack} × ${i.qty}</div></div><b>${inr(i.price * i.qty)}</b></div>`; }).join('')}
        ${summaryRows(o)}<p class="muted" style="font-size:13px;margin-top:8px">Payment: ${o.method} · ${o.paid ? '<b style="color:var(--ok)">Paid</b>' : '<b style="color:var(--warn)">Pay on delivery</b>'}</p></div>
      <div class="panel"><h3>Delivery to</h3><p><b>${esc(o.name)}</b><br>${esc(o.address.line)}<br>${esc(o.address.city)}, ${esc(o.address.state)} – ${esc(o.address.pin)}<br>📞 ${esc(o.phone)}</p></div>
      <a href="#/invoice/${o.id}" class="btn btn-primary btn-block">🧾 View / Download Invoice</a>
      <a href="#" class="btn btn-wa btn-block" data-act="waOrder" data-id="${o.id}">💬 Need help? WhatsApp us</a>
    </div></div></div>`;
}

function vTrack() {
  return `<div class="wrap" style="padding:50px 20px 90px"><div class="track-box"><div class="center"><div class="kicker">Order tracking</div><h1 style="font-size:44px;margin:8px 0">Where's my order?</h1><p class="muted">Enter your order ID and the mobile number used at checkout.</p></div>
    <form class="panel stack" style="margin-top:26px" data-form="track">
      <label class="f">Order ID<input class="input" name="id" placeholder="e.g. C2E1005" required></label>
      <label class="f">Mobile number<input class="input" name="phone" placeholder="10-digit mobile" required></label>
      <div class="err" id="trackErr"></div>
      <button class="btn btn-primary btn-block">Track order</button>
      <div class="demo" style="margin:0">Try: <b>${db.orders[db.orders.length - 1].id}</b> with mobile <b>${db.orders[db.orders.length - 1].phone}</b></div>
    </form></div></div>`;
}

function vInvoice(id) {
  const o = db.orders.find(x => x.id === id); if (!o) return vNotFound();
  const u = me(); if (!db.admin && (!u || u.id !== o.userId)) { ui.returnTo = '#/invoice/' + id; go('#/login'); return ''; }
  const taxable = Math.round(o.total / 1.18 * 100) / 100; const gst = Math.round((o.total - taxable) * 100) / 100;
  const fy = (() => { const d = new Date(o.createdAt); const y = d.getMonth() >= 3 ? d.getFullYear() : d.getFullYear() - 1; return `${y}-${String(y + 1).slice(2)}`; })();
  const intra = (o.address.state || '').toLowerCase() === 'karnataka';
  return `<div class="no-print wrap" style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding-top:30px;flex-wrap:wrap"><a href="${db.admin && !u ? '#/admin/orders' : '#/order/' + o.id}" class="link">← Back</a>
    <div style="display:flex;gap:8px"><button class="btn btn-primary btn-sm" data-act="print">🖨️ Print / Save as PDF</button><a href="#" class="btn btn-wa btn-sm" data-act="waInvoice" data-id="${o.id}">Share on WhatsApp</a></div></div>
  <div class="invoice">
    <div class="inv-head"><div><div class="logo"><span class="logo-cup">☕</span><span>CUP<b>2</b>EAT</span></div><p class="muted" style="font-size:13px;margin-top:8px">CUP2EAT Foods<br>Bengaluru, Karnataka, India<br>GSTIN: ${db.settings.gstin} · FSSAI: 1XXXXXXXXXXXXX</p></div>
      <div><div class="inv-title">TAX INVOICE</div><p style="text-align:right;font-size:14px;margin-top:6px"><b>Invoice #:</b> INV/${fy}/${o.id.replace('C2E', '')}<br><b>Order #:</b> ${o.id}<br><b>Date:</b> ${fmtDate(o.createdAt)}</p></div></div>
    <div class="inv-meta"><div><h4>Bill to / Ship to</h4><b>${esc(o.name)}</b><br>${esc(o.address.line)}<br>${esc(o.address.city)}, ${esc(o.address.state)} – ${esc(o.address.pin)}<br>${esc(o.phone)} · ${esc(o.email)}</div>
      <div style="text-align:right"><h4>Payment</h4>${o.method}<br><br><span class="paid-stamp ${o.paid ? '' : 'cod'}">${o.paid ? 'PAID' : 'COD – DUE'}</span></div></div>
    <div class="table-wrap"><table class="t"><thead><tr><th>#</th><th>Item</th><th>HSN</th><th>Qty</th><th style="text-align:right">Rate</th><th style="text-align:right">Amount</th></tr></thead><tbody>
      ${o.items.map((i, n) => `<tr><td>${n + 1}</td><td><b>${esc(i.name)}</b><br><span class="muted" style="font-size:12px">${i.pack}</span></td><td>1806</td><td>${i.qty}</td><td style="text-align:right">${inr(i.price)}</td><td style="text-align:right">${inr(i.price * i.qty)}</td></tr>`).join('')}
    </tbody></table></div>
    <div class="inv-tot">
      <div class="sum-row"><span>Subtotal</span><span>${inr(o.subtotal)}</span></div>
      ${o.discount ? `<div class="sum-row"><span>Discount (${o.coupon})</span><span>− ${inr(o.discount)}</span></div>` : ''}
      <div class="sum-row"><span>Delivery</span><span>${inr(o.shipping)}</span></div>
      <div class="sum-row muted" style="font-size:13px"><span>Taxable value</span><span>₹${taxable.toFixed(2)}</span></div>
      ${intra ? `<div class="sum-row muted" style="font-size:13px"><span>CGST @ 9%</span><span>₹${(gst / 2).toFixed(2)}</span></div><div class="sum-row muted" style="font-size:13px"><span>SGST @ 9%</span><span>₹${(gst / 2).toFixed(2)}</span></div>`
        : `<div class="sum-row muted" style="font-size:13px"><span>IGST @ 18%</span><span>₹${gst.toFixed(2)}</span></div>`}
      <div class="sum-row total"><span>Grand Total</span><span>${inr(o.total)}</span></div>
    </div>
    <div class="inv-foot"><span>Thank you for choosing CUP2EAT. Eat Your Drink! 🍫</span><span>This is a computer-generated invoice and needs no signature.</span></div>
  </div>`;
}

function vAbout() {
  return `<section class="section"><div class="wrap about-grid">
    <div><div class="kicker">Our story</div><h1 style="font-size:48px;margin:10px 0 16px">Every cup can be a treat, not trash.</h1>
    <p class="muted" style="font-size:17px">Every year India throws away billions of paper and plastic cups. We asked a simple question: what if the cup was so good, you'd want to eat it? CUP2EAT was born. Our cups are made from real chocolate and hold your favourite drinks. When you're done, you eat the cup, and nothing goes in the bin.</p>
    <div class="hero-cta"><a href="#/shop" class="btn btn-primary">Shop now</a><a href="#" data-act="whatsapp" class="btn btn-wa">Bulk & café enquiries</a></div></div>
    <div style="display:grid;place-items:center;border-radius:28px;min-height:400px;${bgFor(prod('p9'))}">${cupSVG(prod('p9'), 280)}</div>
  </div></section>`;
}

function vNotFound() { return `<div class="wrap empty" style="padding:100px 20px"><div class="big">🫗</div><h2>Oops! This cup is empty.</h2><p>The page you're looking for doesn't exist.</p><a href="#/" class="btn btn-primary" style="margin-top:20px">Go home</a></div>`; }

/* ---------------- Views: admin ---------------- */
function vAdminLogin() {
  if (db.admin) { go('#/admin'); return ''; }
  return `<div class="auth" style="min-height:100vh;background:linear-gradient(135deg,#2A1A12,#5A3220)"><div class="auth-card">
    <div class="logo" style="margin-bottom:18px"><span class="logo-cup">☕</span><span>CUP<b>2</b>EAT</span></div>
    <h1>Admin Panel</h1><p class="muted">Log in to manage orders, products and stock.</p>
    <form class="stack" style="margin-top:20px" data-form="adminLogin">
      <label class="f">Admin email<input class="input" type="email" name="email" required></label>
      <label class="f">Password<input class="input" type="password" name="pass" required></label>
      <div class="err" id="adminErr"></div>
      <button class="btn btn-primary btn-block">Login to dashboard</button>
    </form>
    <div class="demo"><b>Demo admin:</b> admin@cup2eat.in / admin123 <button class="link" data-act="fillAdmin">Fill in</button></div>
    <p class="center" style="margin-top:16px"><a href="#/" class="link">← Back to store</a></p>
  </div></div>`;
}

function adminShell(page, sub) {
  const nav = [['dashboard', '📊', 'Dashboard'], ['orders', '📦', 'Orders'], ['products', '🍫', 'Products & Stock'], ['customers', '👥', 'Customers'], ['settings', '⚙️', 'Settings']];
  const pending = db.orders.filter(o => ['Placed', 'Confirmed'].includes(o.status)).length;
  const body = { dashboard: aDashboard, orders: aOrders, products: aProducts, customers: aCustomers, settings: aSettings }[page];
  return `<div class="admin"><aside class="admin-side">
    <div class="logo"><span class="logo-cup">☕</span><span>CUP<b>2</b>EAT</span></div><div class="role">Admin · admin@cup2eat.in</div>
    <nav>${nav.map(([k, i, l]) => `<a href="#/admin/${k}" class="${page === k ? 'active' : ''}">${i} ${l}${k === 'orders' && pending ? ` <span class="badge" style="position:static;margin-left:auto">${pending}</span>` : ''}</a>`).join('')}</nav>
    <div class="side-foot"><a href="#/" target="_blank">🛍️ View store</a><button data-act="adminLogout">🚪 Logout</button></div>
  </aside><section class="admin-main">${body ? body(sub) : vNotFound()}</section></div>`;
}

function aDashboard() {
  const valid = db.orders.filter(o => o.status !== 'Cancelled');
  const rev = valid.reduce((s, o) => s + o.total, 0);
  const days = [...Array(7)].map((_, i) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (6 - i)); return d; });
  const series = days.map(d => { const e = +d + 864e5; return valid.filter(o => o.createdAt >= +d && o.createdAt < e).reduce((s, o) => s + o.total, 0); });
  const max = Math.max(...series, 1);
  const low = db.products.filter(p => p.stock <= db.settings.lowStock).sort((a, b) => a.stock - b.stock);
  const recent = [...db.orders].sort((a, b) => b.createdAt - a.createdAt).slice(0, 6);
  const sold = {}; valid.forEach(o => o.items.forEach(i => { sold[i.pid] = (sold[i.pid] || 0) + i.qty * i.size; }));
  const top = Object.entries(sold).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const todayRev = series[6];
  return `<div class="admin-top"><div><h1>Dashboard</h1><p class="muted">Welcome back! Here's how CUP2EAT is doing.</p></div><a href="#/admin/products/new" class="btn btn-primary">+ Add product</a></div>
  <div class="kpis">
    <div class="kpi"><div class="kpi-top">Total revenue<span class="kpi-ico" style="background:#FFF1E0">💰</span></div><b>${inr(rev)}</b><small>▲ 18% vs last week</small></div>
    <div class="kpi"><div class="kpi-top">Total orders<span class="kpi-ico" style="background:#EAF1FD">📦</span></div><b>${db.orders.length}</b><small>${inr(todayRev)} today</small></div>
    <div class="kpi"><div class="kpi-top">Customers<span class="kpi-ico" style="background:#E6F7EC">👥</span></div><b>${db.users.length}</b><small>▲ ${Math.min(db.users.length, 3)} new this week</small></div>
    <div class="kpi"><div class="kpi-top">Low stock alerts<span class="kpi-ico" style="background:#FEE2E2">⚠️</span></div><b>${low.length}</b><small class="${low.length ? 'down' : ''}">${low.length ? 'Needs restocking' : 'All good'}</small></div>
  </div>
  <div class="admin-grid">
    <div class="panel"><h3>Revenue · last 7 days</h3><div class="chart-bars">${series.map((v, i) => `<div class="bar-col"><div class="bar" style="height:${Math.max(2, v / max * 85)}%"><span>${v ? '₹' + (v >= 1000 ? (v / 1000).toFixed(1) + 'k' : v) : ''}</span></div><small>${days[i].toLocaleDateString('en-IN', { weekday: 'short' })}</small></div>`).join('')}</div></div>
    <div class="panel"><h3>⚠️ Low stock</h3><div class="mini-list">${low.length ? low.map(p => `<div class="mi"><span>${esc(p.name)}</span><span class="pill ${p.stock ? 's-Packed' : 's-Cancelled'}">${p.stock ? p.stock + ' cups' : 'Out of stock'}</span></div>`).join('') : '<p class="muted">All products well stocked.</p>'}</div>
      <a href="#/admin/products" class="btn btn-ghost btn-sm btn-block" style="margin-top:14px">Manage stock</a></div>
  </div>
  <div class="admin-grid">
    <div class="panel"><div style="display:flex;justify-content:space-between;align-items:center"><h3>Recent orders</h3><a href="#/admin/orders" class="link">View all →</a></div>
      <div class="table-wrap"><table class="t"><thead><tr><th>Order</th><th>Customer</th><th>Total</th><th>Status</th></tr></thead><tbody>
      ${recent.map(o => `<tr><td><b>#${o.id}</b><br><small class="muted">${fmtDT(o.createdAt)}</small></td><td>${esc(o.name)}</td><td>${inr(o.total)}</td><td><span class="pill ${pillClass(o.status)}">${o.status}</span></td></tr>`).join('')}</tbody></table></div></div>
    <div class="panel"><h3>🏆 Top sellers (cups)</h3><div class="mini-list">${top.map(([pid, n]) => `<div class="mi"><span>${esc(prod(pid)?.name || pid)}</span><b>${n}</b></div>`).join('')}</div></div>
  </div>`;
}

function aOrders(sub) {
  if (sub) return aOrderDetail(sub);
  const f = ui.adminOrderFilter;
  const list = [...db.orders].filter(o => f === 'All' || o.status === f).sort((a, b) => b.createdAt - a.createdAt);
  return `<div class="admin-top"><div><h1>Orders</h1><p class="muted">Update status here and customers see it instantly on their tracking page.</p></div><button class="btn btn-ghost btn-sm" data-act="exportCSV">⬇ Export CSV</button></div>
  <div class="filters">${['All', ...STATUSES, 'Cancelled'].map(s => `<button class="chip ${f === s ? 'active' : ''}" data-act="aFilter" data-s="${s}">${s} (${s === 'All' ? db.orders.length : db.orders.filter(o => o.status === s).length})</button>`).join('')}</div>
  <div class="panel" style="padding:10px 16px"><div class="table-wrap"><table class="t"><thead><tr><th>Order</th><th>Date</th><th>Customer</th><th>Items</th><th>Payment</th><th>Total</th><th>Status</th><th></th></tr></thead><tbody>
  ${list.map(o => `<tr><td><b>#${o.id}</b></td><td>${fmtDT(o.createdAt)}</td><td>${esc(o.name)}<br><small class="muted">${esc(o.address.city)}</small></td><td>${o.items.reduce((s, i) => s + i.qty, 0)}</td>
    <td>${o.method}<br><small style="color:${o.paid ? 'var(--ok)' : 'var(--warn)'};font-weight:600">${o.paid ? 'Paid' : 'Pending'}</small></td><td><b>${inr(o.total)}</b></td>
    <td><select class="status-select" data-change="status" data-id="${o.id}">${[...STATUSES, 'Cancelled'].map(s => `<option ${o.status === s ? 'selected' : ''}>${s}</option>`).join('')}</select></td>
    <td><div class="row-actions"><a class="btn btn-sm btn-ghost" href="#/admin/orders/${o.id}">View</a><a class="btn btn-sm" href="#/invoice/${o.id}">Invoice</a></div></td></tr>`).join('') || '<tr><td colspan="8" class="center muted" style="padding:40px">No orders with this status.</td></tr>'}
  </tbody></table></div></div>`;
}

function aOrderDetail(id) {
  const o = db.orders.find(x => x.id === id); if (!o) return vNotFound();
  return `<div class="admin-top"><div><a href="#/admin/orders" class="link">← All orders</a><h1 style="margin-top:6px">Order #${o.id}</h1><p class="muted">${fmtDT(o.createdAt)} · ${o.method} · ${o.paid ? 'Paid' : 'Payment pending'}</p></div>
    <div class="row-actions"><a href="#/invoice/${o.id}" class="btn btn-ghost btn-sm">🧾 Invoice</a><a href="${waLink(`Hi ${o.name}, your CUP2EAT order #${o.id} is now: ${o.status}.`)}" target="_blank" class="btn btn-wa btn-sm">💬 Message customer</a></div></div>
  <div class="admin-grid"><div class="panel"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><h3 style="margin:0">Status</h3>
    <select class="status-select" style="font-size:14px;padding:9px" data-change="status" data-id="${o.id}">${[...STATUSES, 'Cancelled'].map(s => `<option ${o.status === s ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
    <div style="margin-top:16px">${timeline(o)}</div></div>
  <div class="stack"><div class="panel"><h3>Customer</h3><p><b>${esc(o.name)}</b><br>${esc(o.email)}<br>📞 ${esc(o.phone)}<br><br>${esc(o.address.line)}<br>${esc(o.address.city)}, ${esc(o.address.state)} – ${esc(o.address.pin)}</p></div>
    <div class="panel"><h3>Items</h3>${o.items.map(i => `<div class="sum-row"><span>${esc(i.name)} <span class="muted">(${i.pack}) × ${i.qty}</span></span><span>${inr(i.price * i.qty)}</span></div>`).join('')}<hr style="border:0;border-top:1px solid var(--line);margin:10px 0">${summaryRows(o)}
    ${!o.paid ? `<button class="btn btn-accent btn-sm btn-block" style="margin-top:12px" data-act="markPaid" data-id="${o.id}">Mark as paid</button>` : ''}</div></div></div>`;
}

function aProducts(sub) {
  if (sub) setTimeout(() => productModal(sub === 'new' ? null : sub), 0);
  return `<div class="admin-top"><div><h1>Products & Stock</h1><p class="muted">Edit prices, flavours and stock. Products at 0 stock show "Out of stock" on the store automatically.</p></div><button class="btn btn-primary" data-act="newProduct">+ Add product</button></div>
  <div class="panel" style="padding:10px 16px"><div class="table-wrap"><table class="t"><thead><tr><th>Product</th><th>Category</th><th>Price (6 pack)</th><th>MRP</th><th>Stock (cups)</th><th>Status</th><th></th></tr></thead><tbody>
  ${db.products.map(p => { const pct = Math.min(100, p.stock / 250 * 100); const col = p.stock <= 0 ? 'var(--bad)' : p.stock <= db.settings.lowStock ? 'var(--warn)' : 'var(--ok)';
    return `<tr><td><div style="display:flex;align-items:center;gap:12px"><div class="thumb" style="width:48px;height:48px;border-radius:10px;${bgFor(p)}">${cupSVG(p, 30)}</div><div><b>${esc(p.name)}</b><br><small class="muted">${esc(p.flavour)}</small></div></div></td>
    <td>${esc(p.cat)}</td><td><b>${inr(p.price)}</b></td><td class="muted">${inr(p.mrp)}</td>
    <td><div style="display:flex;align-items:center;gap:6px"><button class="btn btn-sm" style="padding:6px 10px" data-act="stk" data-id="${p.id}" data-d="-6">−6</button><input class="stock-input" type="number" min="0" value="${p.stock}" data-change="stock" data-id="${p.id}"><button class="btn btn-sm" style="padding:6px 10px" data-act="stk" data-id="${p.id}" data-d="6">+6</button></div><div class="stock-bar"><i style="width:${pct}%;background:${col}"></i></div></td>
    <td><span class="pill ${p.stock <= 0 ? 's-Cancelled' : p.stock <= db.settings.lowStock ? 's-Packed' : 's-Delivered'}">${p.stock <= 0 ? 'Out of stock' : p.stock <= db.settings.lowStock ? 'Low stock' : 'In stock'}</span></td>
    <td><div class="row-actions"><button class="btn btn-sm btn-ghost" data-act="editProduct" data-id="${p.id}">Edit</button><button class="btn btn-sm" style="color:var(--bad)" data-act="delProduct" data-id="${p.id}">Delete</button></div></td></tr>`; }).join('')}
  </tbody></table></div></div>`;
}

function productModal(id) {
  const p = id ? prod(id) : { name: '', flavour: '', cat: 'Chocolate', price: 299, mrp: 349, stock: 60, c1: '#7B4A2E', c2: '#C9A27E', tag: '', desc: '' };
  if (!p) return;
  modal(`<button class="modal-x" data-act="closeModal">✕</button><h3>${id ? 'Edit product' : 'Add new product'}</h3><p class="muted" style="margin-bottom:16px">Changes appear on the store immediately.</p>
  <form data-form="product" data-id="${id || ''}" class="form-grid">
    <div class="full" style="display:grid;place-items:center;border-radius:16px;padding:10px;${bgFor(p)}" id="pmPreview">${cupSVG(p, 110)}</div>
    <label class="f full">Product name<input class="input" name="name" required value="${esc(p.name)}"></label>
    <label class="f">Flavour<input class="input" name="flavour" required value="${esc(p.flavour)}"></label>
    <label class="f">Category<select class="input" name="cat">${['Chocolate', 'Coffee', 'Fruity', 'Packs'].map(c => `<option ${p.cat === c ? 'selected' : ''}>${c}</option>`).join('')}</select></label>
    <label class="f">Price ₹ (pack of 6)<input class="input" type="number" min="1" name="price" required value="${p.price}"></label>
    <label class="f">MRP ₹<input class="input" type="number" min="1" name="mrp" required value="${p.mrp}"></label>
    <label class="f">Stock (cups)<input class="input" type="number" min="0" name="stock" required value="${p.stock}"></label>
    <label class="f">Badge (optional)<input class="input" name="tag" value="${esc(p.tag)}" placeholder="e.g. NEW"></label>
    <label class="f">Cup colour<input class="input" type="color" name="c1" value="${p.c1}" style="height:44px;padding:4px"></label>
    <label class="f">Drink colour<input class="input" type="color" name="c2" value="${p.c2}" style="height:44px;padding:4px"></label>
    <label class="f full">Product photo<input class="input" type="file" accept="image/*" disabled><small class="muted" style="font-weight:400">Real photo upload is enabled in the live version (stored on cloud storage).</small></label>
    <label class="f full">Description<textarea class="input" name="desc" rows="3">${esc(p.desc)}</textarea></label>
    <button class="btn btn-primary full">${id ? 'Save changes' : 'Add product'}</button>
  </form>`, true);
}

function aCustomers() {
  const rows = db.users.map(u => { const os = db.orders.filter(o => o.userId === u.id && o.status !== 'Cancelled'); return { u, n: os.length, spent: os.reduce((s, o) => s + o.total, 0), last: Math.max(0, ...os.map(o => o.createdAt)) }; }).sort((a, b) => b.spent - a.spent);
  return `<div class="admin-top"><div><h1>Customers</h1><p class="muted">${db.users.length} registered customers</p></div></div>
  <div class="panel" style="padding:10px 16px"><div class="table-wrap"><table class="t"><thead><tr><th>Customer</th><th>Contact</th><th>City</th><th>Orders</th><th>Total spent</th><th>Last order</th><th></th></tr></thead><tbody>
  ${rows.map(({ u, n, spent, last }) => `<tr><td><div style="display:flex;align-items:center;gap:10px"><div class="avatar" style="width:34px;height:34px;font-size:14px">${esc(u.name[0])}</div><b>${esc(u.name)}</b></div></td><td>${esc(u.email)}<br><small class="muted">${esc(u.phone)}</small></td><td>${esc(u.address?.city || '–')}</td><td>${n}</td><td><b>${inr(spent)}</b></td><td>${last ? fmtDate(last) : '–'}</td>
  <td><a class="btn btn-wa btn-sm" target="_blank" href="https://wa.me/91${esc(u.phone)}">💬</a></td></tr>`).join('')}
  </tbody></table></div></div>`;
}

function aSettings() {
  const s = db.settings;
  return `<div class="admin-top"><div><h1>Settings</h1><p class="muted">Store configuration</p></div></div>
  <form class="panel form-grid" style="max-width:720px" data-form="settings">
    <label class="f">WhatsApp support number (with country code)<input class="input" name="whatsapp" value="${esc(s.whatsapp)}" required></label>
    <label class="f">GSTIN<input class="input" name="gstin" value="${esc(s.gstin)}"></label>
    <label class="f">Delivery fee ₹<input class="input" type="number" name="shipFee" value="${s.shipFee}"></label>
    <label class="f">Free delivery above ₹<input class="input" type="number" name="freeAbove" value="${s.freeAbove}"></label>
    <label class="f">Low-stock alert at (cups)<input class="input" type="number" name="lowStock" value="${s.lowStock}"></label>
    <div class="full" style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn btn-primary">Save settings</button><button type="button" class="btn btn-ghost" data-act="resetDemo">↺ Reset demo data</button></div>
  </form>
  <div class="panel" style="max-width:720px;margin-top:18px"><h3>Integrations</h3>
    <div class="mini-list">
      <div class="mi"><span>💳 Payment gateway (Razorpay / Cashfree)</span><span class="pill s-Packed">Connect at go-live</span></div>
      <div class="mi"><span>💬 WhatsApp click-to-chat</span><span class="pill s-Delivered">Active</span></div>
      <div class="mi"><span>📧 Order confirmation emails</span><span class="pill s-Packed">Connect at go-live</span></div>
      <div class="mi"><span>🚚 Courier tracking (Shiprocket)</span><span class="pill s-Confirmed">Optional</span></div>
    </div></div>`;
}

/* ---------------- Router ---------------- */
function render() {
  const raw = location.hash.slice(1) || '/';
  const [path, qs] = raw.split('?'); const parts = path.split('/').filter(Boolean); const q = new URLSearchParams(qs || '');
  const isAdmin = parts[0] === 'admin';
  document.body.classList.toggle('admin-mode', isAdmin);
  let html;
  if (isAdmin) {
    if (parts[1] === 'login') html = vAdminLogin();
    else if (!db.admin) { go('#/admin/login'); return; }
    else html = adminShell(parts[1] || 'dashboard', parts[2]);
  } else {
    switch (parts[0] || '') {
      case '': html = vHome(); break;
      case 'shop': html = vShop(q); break;
      case 'product': html = vProduct(parts[1]); break;
      case 'cart': html = vCart(); break;
      case 'checkout': html = vCheckout(); break;
      case 'login': html = vAuth('login'); break;
      case 'register': html = vAuth('register'); break;
      case 'account': html = vAccount(); break;
      case 'order': html = vOrder(parts[1], q); break;
      case 'invoice': html = vInvoice(parts[1]); break;
      case 'track': html = vTrack(); break;
      case 'about': html = vAbout(); break;
      default: html = vNotFound();
    }
  }
  if (html === '') return; // redirected
  $('#app').innerHTML = html;
  $('#mainNav').classList.remove('open');
  updateHeader();
  if (!render.keepScroll) window.scrollTo(0, 0);
  render.keepScroll = false;
  wireWA();
}
function rerender() { const y = window.scrollY; render.keepScroll = true; render(); window.scrollTo(0, y); }

/* ---------------- WhatsApp links (real hrefs, so they open in any viewer) ---------------- */
const WA = {
  whatsapp: () => waLink('Hi CUP2EAT! I have a question.'),
  waProduct: el => waLink(`Hi CUP2EAT! I'm interested in "${prod(el.dataset.id).name}". Can you tell me more?`),
  waOrder: el => waLink(`Hi CUP2EAT! I need help with my order #${el.dataset.id}.`),
  waInvoice: el => { const o = db.orders.find(x => x.id === el.dataset.id); return `https://wa.me/91${o.phone}?text=${encodeURIComponent(`Your CUP2EAT invoice for order #${o.id} (${inr(o.total)}) is ready.`)}`; },
};
function wireWA() { document.querySelectorAll('[data-act]').forEach(el => { const f = WA[el.dataset.act]; if (f && el.tagName === 'A') { el.href = f(el); el.target = '_blank'; el.rel = 'noopener'; } }); }
function askConfirm(msg, onYes) {
  modal(`<h3>Are you sure?</h3><p class="muted" style="margin:8px 0 20px">${esc(msg)}</p><div style="display:flex;gap:10px;justify-content:flex-end"><button class="btn btn-ghost btn-sm" data-act="closeModal">Cancel</button><button class="btn btn-primary btn-sm" id="cfYes">Yes, continue</button></div>`);
  $('#cfYes').onclick = () => { closeModal(); onYes(); };
}

/* ---------------- Events ---------------- */
const actions = {
  toggleMenu: () => $('#mainNav').classList.toggle('open'),
  open: el => { ui.pd = { pack: 0, qty: 1 }; go('#/product/' + el.dataset.id); },
  add: el => addToCart(el.dataset.id, 6, 1),
  buy: el => { if (addToCart(el.dataset.id, 6, 1, true)) go('#/cart'); },
  cat: el => { ui.cat = el.dataset.cat; history.replaceState(null, '', '#/shop'); rerender(); },
  pack: el => { ui.pd.pack = +el.dataset.i; ui.pd.qty = 1; rerender(); },
  pdQty: el => { ui.pd.qty = Math.max(1, Math.min(20, ui.pd.qty + +el.dataset.d)); rerender(); },
  pdAdd: el => { addToCart(el.dataset.id, PACKS[ui.pd.pack].size, ui.pd.qty); },
  pdBuy: el => { if (addToCart(el.dataset.id, PACKS[ui.pd.pack].size, ui.pd.qty, true)) go('#/cart'); },
  cq: el => { const c = db.cart.find(x => cartKey(x.pid, x.size) === el.dataset.k); const d = +el.dataset.d;
    if (d > 0 && (c.qty + 1) * c.size > availableUnits(c.pid, el.dataset.k)) return toast('No more stock available');
    c.qty += d; if (c.qty <= 0) db.cart = db.cart.filter(x => x !== c); save(); rerender(); },
  crm: el => { db.cart = db.cart.filter(x => cartKey(x.pid, x.size) !== el.dataset.k); save(); rerender(); toast('Removed from cart'); },
  coupon: () => { const c = $('#couponIn').value.trim().toUpperCase(); if (!COUPONS[c]) return toast('Invalid coupon code');
    const sub = cartItems().reduce((s, i) => s + i.price * i.qty, 0); if (COUPONS[c].min && sub < COUPONS[c].min) return toast(`Minimum order ${inr(COUPONS[c].min)} for this code`);
    ui.coupon = c; rerender(); toast('Coupon applied 🎉'); },
  rmCoupon: () => { ui.coupon = ''; rerender(); },
  toCheckout: () => go('#/checkout'),
  pay: el => { ui.pay = el.value; const btn = $('form[data-form=checkout] .panel:last-child .btn-primary'); document.querySelectorAll('.pay-opt').forEach(x => x.classList.toggle('active', x.contains(el)));
    btn.textContent = ui.pay === 'COD' ? 'Place Order' : 'Pay ' + inr(calcTotals(cartItems(), ui.coupon, db.settings).total) + ' securely'; },
  fillDemo: () => { const f = $('form[data-form=login]'); f.email.value = 'demo@cup2eat.in'; f.pass.value = 'demo123'; },
  fillAdmin: () => { const f = $('form[data-form=adminLogin]'); f.email.value = 'admin@cup2eat.in'; f.pass.value = 'admin123'; },
  logout: () => { db.session = null; save(); toast('Logged out'); go('#/'); },
  reorder: el => { const o = db.orders.find(x => x.id === el.dataset.id); let ok = 0; o.items.forEach(i => { if (prod(i.pid) && addToCart(i.pid, i.size, i.qty, true)) ok++; }); toast(ok ? 'Items added to cart' : 'Items are out of stock'); if (ok) go('#/cart'); },
  print: () => { try { window.print(); } catch (e) {} toast('Tip: press Ctrl+P (⌘P on Mac) to save the invoice as PDF'); },
  closeModal: () => closeModal(),
  closeModalBg: (el, e) => { if (e.target === el) closeModal(); },
  adminLogout: () => { db.admin = false; save(); go('#/admin/login'); },
  aFilter: el => { ui.adminOrderFilter = el.dataset.s; rerender(); },
  markPaid: el => { db.orders.find(x => x.id === el.dataset.id).paid = true; save(); rerender(); toast('Marked as paid'); },
  stk: el => { const p = prod(el.dataset.id); p.stock = Math.max(0, p.stock + +el.dataset.d); save(); rerender(); },
  newProduct: () => productModal(null),
  editProduct: el => productModal(el.dataset.id),
  delProduct: el => { const p = prod(el.dataset.id); askConfirm(`Delete "${p.name}"? This removes it from the store.`, () => { db.products = db.products.filter(x => x !== p); db.cart = db.cart.filter(c => c.pid !== p.id); save(); rerender(); toast('Product deleted'); }); },
  resetDemo: () => askConfirm('Reset all demo data (products, orders, customers)?', () => { localStorage.removeItem(KEY); db = seedData(); db.admin = true; save(); toast('Demo data reset'); go('#/admin'); }),
  exportCSV: () => { const rows = [['Order', 'Date', 'Customer', 'Phone', 'City', 'Total', 'Payment', 'Paid', 'Status']].concat(db.orders.map(o => [o.id, new Date(o.createdAt).toISOString(), o.name, o.phone, o.address.city, o.total, o.method, o.paid, o.status]));
    const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n'); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = 'cup2eat-orders.csv'; try { a.click(); } catch (e) {} if (navigator.clipboard) navigator.clipboard.writeText(csv).then(() => toast('Orders CSV copied, paste into Excel or Google Sheets'), () => {}); },
};

document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  const act = el.dataset.act; if (WA[act] || !actions[act]) return;
  if (el.tagName === 'A' || (el.tagName === 'BUTTON' && act !== 'pay')) e.preventDefault();
  if (act === 'pay') return; // handled on change
  actions[act](el, e);
});
document.addEventListener('change', e => {
  const el = e.target;
  if (el.dataset.act === 'pay') return actions.pay(el);
  if (el.id === 'shopSort') { ui.sort = el.value; $('#shopGrid').innerHTML = shopGrid(); }
  if (el.dataset.change === 'status') {
    const o = db.orders.find(x => x.id === el.dataset.id); const s = el.value; if (o.status === s) return;
    o.status = s;
    if (s === 'Cancelled') o.history.push({ s, t: Date.now() });
    else { const idx = STATUSES.indexOf(s); o.history = o.history.filter(h => STATUSES.indexOf(h.s) !== -1 && STATUSES.indexOf(h.s) <= idx);
      for (let i = 0; i <= idx; i++) if (!o.history.find(h => h.s === STATUSES[i])) o.history.push({ s: STATUSES[i], t: Date.now() }); }
    if (s === 'Delivered' && o.method === 'COD') o.paid = true;
    save(); rerender(); toast(`#${o.id} → ${s}. Customer tracking updated.`);
  }
  if (el.dataset.change === 'stock') { const p = prod(el.dataset.id); p.stock = Math.max(0, parseInt(el.value) || 0); save(); rerender(); toast('Stock updated'); }
});
document.addEventListener('input', e => {
  if (e.target.id === 'shopSearch') { ui.q = e.target.value; $('#shopGrid').innerHTML = shopGrid(); }
  const pf = e.target.closest('form[data-form=product]');
  if (pf && (e.target.name === 'c1' || e.target.name === 'c2')) { const pv = { c1: pf.c1.value, c2: pf.c2.value }; const box = $('#pmPreview'); box.innerHTML = cupSVG(pv, 110); box.style.cssText += ';' + bgFor(pv); }
});
document.addEventListener('submit', e => {
  const form = e.target; const kind = form.dataset.form; if (!kind) return; e.preventDefault();
  const f = Object.fromEntries(new FormData(form));
  if (kind === 'login') {
    const u = db.users.find(x => x.email.toLowerCase() === f.email.trim().toLowerCase() && x.pass === f.pass);
    if (!u) return ($('#authErr').textContent = 'Incorrect email or password.');
    db.session = u.id; save(); toast(`Welcome back, ${u.name.split(' ')[0]}!`); const r = ui.returnTo || '#/account'; ui.returnTo = ''; go(r);
  }
  if (kind === 'register') {
    if (db.users.some(x => x.email.toLowerCase() === f.email.trim().toLowerCase())) return ($('#authErr').textContent = 'An account with this email already exists.');
    const u = { id: 'u' + Date.now(), name: f.name.trim(), email: f.email.trim(), phone: f.phone, pass: f.pass, address: {}, createdAt: Date.now() };
    db.users.push(u); db.session = u.id; save(); toast('Account created 🎉'); const r = ui.returnTo || '#/account'; ui.returnTo = ''; go(r);
  }
  if (kind === 'checkout') placeOrder(form);
  if (kind === 'track') {
    const o = db.orders.find(x => x.id.toLowerCase() === f.id.trim().toLowerCase().replace('#', ''));
    if (!o || o.phone !== f.phone.trim()) return ($('#trackErr').textContent = 'No order found with that ID and mobile number.');
    go('#/order/' + o.id + '?guest=1');
  }
  if (kind === 'adminLogin') {
    if (f.email.trim().toLowerCase() !== 'admin@cup2eat.in' || f.pass !== 'admin123') return ($('#adminErr').textContent = 'Invalid admin credentials.');
    db.admin = true; save(); go('#/admin');
  }
  if (kind === 'product') {
    const id = form.dataset.id; const data = { name: f.name.trim(), flavour: f.flavour.trim(), cat: f.cat, price: +f.price, mrp: Math.max(+f.mrp, +f.price), stock: +f.stock, tag: f.tag.trim().toUpperCase(), c1: f.c1, c2: f.c2, desc: f.desc.trim() };
    if (id) Object.assign(prod(id), data); else db.products.push({ id: 'p' + Date.now(), rating: 5, reviews: 0, ...data });
    save(); closeModal(); toast(id ? 'Product updated' : 'Product added'); if (location.hash !== '#/admin/products') location.hash = '#/admin/products'; else rerender();
  }
  if (kind === 'settings') {
    Object.assign(db.settings, { whatsapp: f.whatsapp.replace(/\D/g, ''), gstin: f.gstin, shipFee: +f.shipFee, freeAbove: +f.freeAbove, lowStock: +f.lowStock });
    save(); toast('Settings saved');
  }
});

window.addEventListener('hashchange', render);
render();
})();
