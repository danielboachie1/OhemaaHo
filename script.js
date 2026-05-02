/* ============================================================
   OHEMAA HO — Interactive logic
   - Sticky nav, mobile menu
   - Scroll reveal
   - Filterable menu + cart with WhatsApp checkout
   ============================================================ */

const WA_NUMBER = "233594746841";

/* ---------- Menu items ---------- */
const MENU = [
  { id: "1", name: "Royal Jollof & Chicken", price: 75, img: "assets/jollof.jpg",    tag: "Restaurant", desc: "Smoky party jollof, grilled chicken, sweet plantain." },
  { id: "2", name: "Seafood Fried Rice",     price: 95, img: "assets/friedrice.jpg", tag: "Restaurant", desc: "Wok-tossed rice with shrimp, chicken & garden veg." },
  { id: "3", name: "Grilled Tilapia & Banku",price: 110,img: "assets/tilapia.jpg",   tag: "Restaurant", desc: "Charcoal-grilled tilapia, banku, fresh pepper sauce." },
  { id: "4", name: "Ohemaa Sunset",          price: 55, img: "assets/cocktail.jpg",  tag: "Bar",        desc: "Signature rum cocktail, citrus, hibiscus, gold rim." },
  { id: "5", name: "Champagne Flute",        price: 80, img: "assets/cocktail.jpg",  tag: "Bar",        desc: "Chilled bubbles, perfectly poured." },
  { id: "6", name: "Premium Whisky 30ml",    price: 60, img: "assets/cocktail.jpg",  tag: "Bar",        desc: "Hand-picked single malts, neat or on the rocks." },
];

let activeTag = "All";
const cart = {}; // id -> qty

/* ---------- DOM helpers ---------- */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

/* ---------- Year ---------- */
$("#year").textContent = new Date().getFullYear();

/* ---------- Sticky navbar ---------- */
const navbar = $("#navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
});

/* ---------- Mobile menu ---------- */
const mobileMenu = $("#mobile-menu");
$("#menu-toggle").addEventListener("click", () => mobileMenu.classList.toggle("open"));
mobileMenu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => mobileMenu.classList.remove("open")));

/* ---------- Scroll reveal ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
}, { threshold: 0.15 });

/* ---------- Render menu ---------- */
const grid = $("#menu-grid");
function renderMenu() {
  const items = MENU.filter(i => activeTag === "All" || i.tag === activeTag);
  grid.innerHTML = items.map(it => `
    <article class="menu-card reveal" data-id="${it.id}">
      <div class="img"><img src="${it.img}" alt="${it.name}" loading="lazy" /></div>
      <div class="body">
        <span class="tag">${it.tag}</span>
        <h3>${it.name}</h3>
        <p class="desc">${it.desc}</p>
        <div class="row">
          <span class="price">GHS ${it.price}</span>
          ${cart[it.id]
            ? `<div class="qty"><button data-act="sub" data-id="${it.id}">−</button><span>${cart[it.id]}</span><button data-act="add" data-id="${it.id}">+</button></div>`
            : `<button class="add-btn" data-act="add" data-id="${it.id}">+ Add</button>`}
        </div>
      </div>
    </article>
  `).join("");
  grid.querySelectorAll(".reveal").forEach(el => io.observe(el));
}

/* ---------- Tabs ---------- */
$$("#menu-tabs .tab").forEach(btn => {
  btn.addEventListener("click", () => {
    $$("#menu-tabs .tab").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeTag = btn.dataset.tag;
    renderMenu();
  });
});

/* ---------- Add/sub via delegation ---------- */
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-act]");
  if (!btn) return;
  const id = btn.dataset.id;
  if (btn.dataset.act === "add") cart[id] = (cart[id] || 0) + 1;
  if (btn.dataset.act === "sub") {
    cart[id] = (cart[id] || 0) - 1;
    if (cart[id] <= 0) delete cart[id];
  }
  if (btn.dataset.act === "remove") delete cart[id];
  renderMenu();
  renderCart();
});

/* ---------- Cart UI ---------- */
const bubble = $("#cart-bubble");
const overlay = $("#cart-overlay");
const drawer = $("#cart-drawer");

function totals() {
  const total = Object.entries(cart).reduce((s, [id, q]) => s + (MENU.find(i => i.id === id).price) * q, 0);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  return { total, count };
}
function renderCart() {
  const { total, count } = totals();
  bubble.hidden = count === 0;
  $("#cart-count").textContent = count;
  $("#cart-total").textContent = total;
  $("#drawer-total").textContent = total;
  $("#cart-items").innerHTML = Object.entries(cart).map(([id, q]) => {
    const it = MENU.find(i => i.id === id);
    return `
      <div class="drawer-item">
        <img src="${it.img}" alt="" />
        <div class="info">
          <p>${it.name}</p>
          <small class="muted">GHS ${it.price}</small>
          <div class="ctrls">
            <button data-act="sub" data-id="${id}">−</button>
            <span>${q}</span>
            <button data-act="add" data-id="${id}">+</button>
            <button class="remove" data-act="remove" data-id="${id}">🗑</button>
          </div>
        </div>
      </div>`;
  }).join("");
}

bubble.addEventListener("click", () => { overlay.hidden = false; drawer.hidden = false; });
$("#cart-close").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
function closeCart() { overlay.hidden = true; drawer.hidden = true; }

/* ---------- WhatsApp checkout ---------- */
$("#send-order").addEventListener("click", () => {
  const lines = Object.entries(cart).map(([id, q]) => {
    const it = MENU.find(i => i.id === id);
    return `• ${q} × ${it.name} — GHS ${it.price * q}`;
  });
  if (!lines.length) return;
  const { total } = totals();
  const msg = `Hello Ohemaa Ho! I'd like to place an order:\n\n${lines.join("\n")}\n\nTotal: GHS ${total}`;
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
});

/* ---------- Init ---------- */
renderMenu();
renderCart();
$$(".reveal").forEach(el => io.observe(el));
