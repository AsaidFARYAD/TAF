/* Shared demo data for all IMGC prototypes.
   Real facts (from the cinema's public Facebook page, Dec 2026): name, address, phones, email,
   show timings, "First 3D Luxury Digital Cinema in Burewala City", Avengers: Doomsday from 18 Dec.
   Everything else (prices, halls, other titles, ratings) is DEMO content for the pitch. */
window.IMGC = {
  name: "IMGC Multiplex Cinema",
  short: "IMGC Multiplex",
  tagline: "First 3D Luxury Digital Cinema in Burewala City",
  slogan: "One Stop Entertainment",
  address: "Cinema Mall One (Mall-1), Burewala, Punjab, Pakistan",
  phones: ["0315-9999389", "0313-9999389"],
  whatsapp: "923159999389",
  email: "imgccinemas@gmail.com",
  facebook: "https://www.facebook.com/p/3D-IMGC-Multiplex-Cinema-Burewala-61553035883009/",
  mapEmbed: "https://www.google.com/maps?q=Mall+One+Burewala&output=embed",
  mapLink: "https://www.google.com/maps/search/IMGC+Multiplex+Cinema+Burewala",
  showtimes: {
    weekday: ["2:30 PM", "5:00 PM", "7:30 PM", "10:30 PM"],
    weekend: ["1:30 PM", "4:00 PM", "7:00 PM", "10:00 PM"]
  },
  prices: { standard: 700, gold: 1000, recliner: 1500, d3extra: 200 }, // demo
  halls: [
    { id: "s1", name: "Screen 1 · 3D Digital", seats: 160 },
    { id: "s2", name: "Screen 2 · Gold Class", seats: 90 }
  ],
  movies: [
    { id: "avengers", title: "Avengers: Doomsday", genre: "Action · Sci-Fi", lang: "English / Urdu dub", dur: "2h 40m", rating: "PG-13", score: 9.1, format: "3D", hall: "s1", release: "18 Dec 2026", status: "advance",
      c1: "#0b3d1e", c2: "#7a0f2a", accent: "#5cff7a", img: "assets/img/audience-dark.jpg",
      plot: "Earth's mightiest heroes face their most powerful enemy yet. Advance booking now open at IMGC Burewala." },
    { id: "dune", title: "Dune: Part Three", genre: "Sci-Fi · Epic", lang: "English", dur: "2h 35m", rating: "PG-13", score: 8.7, format: "2D", hall: "s2", release: "18 Dec 2026", status: "now",
      c1: "#3b2410", c2: "#c47a2c", accent: "#ffcf7a", img: "assets/img/clapper-desert.jpg",
      plot: "The desert saga reaches its conclusion on the big screen." },
    { id: "jumanji", title: "Jumanji 3", genre: "Adventure · Comedy", lang: "English / Urdu dub", dur: "2h 05m", rating: "PG", score: 7.9, format: "3D", hall: "s1", release: "11 Dec 2026", status: "now",
      c1: "#0d3b2a", c2: "#c2a21b", accent: "#ffe45c", img: "assets/img/clapper-pop.jpg",
      plot: "The game is back – bring the whole family for a wild ride." },
    { id: "punjabi", title: "Punjabi Blockbuster", genre: "Family · Comedy", lang: "Punjabi", dur: "2h 20m", rating: "U", score: 8.2, format: "2D", hall: "s2", release: "Now showing", status: "now",
      c1: "#5a0d3a", c2: "#e8562a", accent: "#ffb36b", img: "assets/img/neon.jpg",
      plot: "Sample listing – the cinema adds its own Lollywood / Punjabi titles from the admin panel." },
    { id: "animation", title: "Kids Animation Special", genre: "Animation · Family", lang: "Urdu dub", dur: "1h 45m", rating: "U", score: 8.0, format: "3D", hall: "s1", release: "Coming soon", status: "soon",
      c1: "#123a7a", c2: "#2ad1e8", accent: "#9ef3ff", img: "assets/img/reels.jpg",
      plot: "Sample listing – weekend matinee for kids and families." },
    { id: "horror", title: "Midnight Horror Night", genre: "Horror · Thriller", lang: "English", dur: "1h 55m", rating: "A", score: 7.4, format: "2D", hall: "s2", release: "Coming soon", status: "soon",
      c1: "#111", c2: "#6b0f0f", accent: "#ff4d4d", img: "assets/img/hall-dark.jpg",
      plot: "Sample listing – late-night special show." }
  ],
  snacks: [
    { id: "pop-s", name: "Salted Popcorn (Regular)", price: 350, emoji: "🍿" },
    { id: "pop-c", name: "Caramel Popcorn (Large)", price: 550, emoji: "🍿" },
    { id: "drink", name: "Soft Drink 500ml", price: 200, emoji: "🥤" },
    { id: "nachos", name: "Nachos & Cheese", price: 450, emoji: "🧀" },
    { id: "fries", name: "Masala Fries", price: 300, emoji: "🍟" },
    { id: "combo", name: "Couple Combo (2 Popcorn + 2 Drinks)", price: 1200, emoji: "🎁" }
  ]
};

/* Shows for a given date */
IMGC.timesFor = function (d) {
  const day = d.getDay();
  return (day === 0 || day === 6) ? IMGC.showtimes.weekend : IMGC.showtimes.weekday;
};

/* Next 7 days */
IMGC.days = function () {
  const out = [], now = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(now); d.setDate(now.getDate() + i);
    out.push({ date: d, label: i === 0 ? "Today" : i === 1 ? "Tomorrow" : d.toLocaleDateString("en-GB", { weekday: "short" }), num: d.getDate(), mon: d.toLocaleDateString("en-GB", { month: "short" }) });
  }
  return out;
};

/* A generated poster (no copyrighted artwork). base = path prefix to IMGC root, e.g. "../" */
IMGC.poster = function (m, base, extra) {
  base = base || "";
  return `<div class="gp ${extra || ""}" style="--c1:${m.c1};--c2:${m.c2};--ac:${m.accent};background-image:linear-gradient(170deg,transparent 30%,${m.c1}ee 78%),linear-gradient(135deg,${m.c2}99,${m.c1}cc),url('${base}${m.img}')">
    <span class="gp-fmt">${m.format}</span>
    <div class="gp-t">${m.title}</div>
    <div class="gp-g">${m.genre}</div>
  </div>`;
};
IMGC.posterCSS = `.gp{position:relative;aspect-ratio:2/3;border-radius:12px;background-size:cover;background-position:center;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end;padding:14px;color:#fff;box-shadow:0 10px 30px rgba(0,0,0,.45)}
.gp:before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 70% 20%,var(--ac),transparent 45%);opacity:.35;mix-blend-mode:screen}
.gp-t{position:relative;font-weight:900;font-size:clamp(14px,1.4vw,20px);line-height:1.05;overflow-wrap:anywhere;hyphens:auto;text-transform:uppercase;letter-spacing:.5px;text-shadow:0 2px 12px rgba(0,0,0,.6)}
.gp-g{position:relative;font-size:12px;opacity:.85;margin-top:6px}
.gp-fmt{position:absolute;top:10px;left:10px;font-size:11px;font-weight:800;background:var(--ac);color:#000;padding:3px 8px;border-radius:6px}`;
(function () { const s = document.createElement("style"); s.textContent = IMGC.posterCSS; document.head.appendChild(s); })();

IMGC.rs = n => "Rs " + n.toLocaleString("en-PK");
IMGC.wa = (text) => `https://wa.me/${IMGC.whatsapp}?text=${encodeURIComponent(text || "Assalam o Alaikum, I want to book tickets at IMGC Burewala.")}`;
