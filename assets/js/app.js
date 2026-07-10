/* ================================================================
   Blue Moon Secret's Chamber — Ecommerce Engine
   Static store: catalog, cart, checkout, order-tracking chatbot
   ================================================================ */
(function () {
'use strict';

/* ---------------- Config ---------------- */
const CONFIG = {
  name: "Bluemoon Secrets Chamber",
  short: "Bluemoon",
  currency: "SGD",
  symbol: "S$",
  freeShip: 60,
  shipFee: 4.99,
  social: {
    facebook: "https://www.facebook.com/BluemoonSecretsChamber",
    instagram: "https://www.instagram.com/bluemoonsecrets/",
    twitter: "https://twitter.com/BluemoonSecrets",
    pinterest: "https://www.pinterest.com/shirleyfong76/",
    whatsapp: "https://wa.me/6591234567",
    tiktok: "https://www.tiktok.com/@bluemoonsecrets"
  },
  email: "care@bluemoonsecrets.com",
  phone: "+65 9123 4567"
};

/* ---------------- Icons ---------------- */
const I = {
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>',
  cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.7 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 5v14M5 12h14"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="m20 6-11 11-5-5"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m22 2-7 20-4-9-9-4 20-7z"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-3.9-.8L3 21l1.9-5A8.4 8.4 0 0 1 12 3a8.4 8.4 0 0 1 9 8.5z"/></svg>',
  truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 3h15v13H1z"/><path d="M16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>',
  box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2 4 5v6c0 5 3.4 9 8 11 4.6-2 8-6 8-11V5z"/></svg>',
  leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 20A7 7 0 0 1 4 13c0-6 7-9 16-9 0 9-3 16-9 16z"/><path d="M4 20 20 4"/></svg>',
  gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 12v9H4v-9M2 7h20v5H2zM12 22V7M12 7S9 2 6.5 3.5 12 7 12 7zM12 7s3-5 5.5-3.5S12 7 12 7z"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  fb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
  tw: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-7 8 8.3 12h-6.5l-5-6.6L6 22H3l7.5-8.6L2.5 2H9l4.5 6z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-3.6 19.3c-.1-.8-.2-2 0-2.9l1.2-5s-.3-.6-.3-1.5c0-1.4.8-2.4 1.8-2.4.9 0 1.3.6 1.3 1.4 0 .9-.6 2.2-.9 3.4-.2 1 .5 1.8 1.5 1.8 1.8 0 3-2.3 3-5 0-2-1.4-3.6-4-3.6-2.9 0-4.7 2.2-4.7 4.6 0 .8.3 1.4.6 1.9.2.2.2.3.1.5l-.2.9c-.1.3-.2.4-.5.2-1.2-.5-1.8-2-1.8-3.6 0-2.7 2.3-6 6.8-6 3.6 0 6 2.6 6 5.4 0 3.7-2 6.4-5 6.4-1 0-2-.5-2.3-1.2l-.6 2.4c-.2.8-.7 1.8-1.1 2.5A10 10 0 1 0 12 2z"/></svg>',
  tk: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 2h-3v14a2.5 2.5 0 1 1-2.5-2.5c.3 0 .5 0 .8.1V10a5.5 5.5 0 1 0 5 5.5V8.6c1 .7 2.2 1.1 3.5 1.1V6.6c-2 0-3.8-1.6-3.8-3.6V2z"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.1-1.3A10 10 0 1 0 12 2zm5.8 14.1c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5-4.5-.2-.2-1.2-1.6-1.2-3s.7-2.1 1-2.4c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.4.5c-.2.2-.3.4-.1.7.2.3.9 1.4 1.9 2.3 1.3 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l.7-.9c.2-.3.4-.2.7-.1l2 .9c.3.2.5.2.5.4.1.2.1.8-.1 1.6z"/></svg>'
};

/* ---------------- Utils ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const money = n => CONFIG.symbol + Number(n).toLocaleString('en-SG', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const param = k => new URLSearchParams(location.search).get(k);
const slug = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/* ---------------- Data ---------------- */
const DATA = { products: [], collections: [], byHandle: {}, byVendor: {}, vendors: [] };

async function loadData() {
  if (DATA.products.length) return;
  const base = location.pathname.includes('/pages/') ? '../' : '';
  const [p, c] = await Promise.all([
    fetch(base + 'data/products.json').then(r => r.json()),
    fetch(base + 'data/collections.json').then(r => r.json())
  ]);
  DATA.products = p; DATA.collections = c;
  p.forEach(x => {
    DATA.byHandle[x.handle] = x;
    (DATA.byVendor[x.vendor] = DATA.byVendor[x.vendor] || []).push(x);
  });
  DATA.vendors = Object.keys(DATA.byVendor).sort((a, b) => DATA.byVendor[b].length - DATA.byVendor[a].length);
}

/* ---------------- Cart storage ---------------- */
const KEY_CART = 'bm_cart_v1', KEY_ORDERS = 'bm_orders_v1', KEY_WISH = 'bm_wish_v1', KEY_COUPON = 'bm_coupon_v1';
const COUPONS = { 'BLUEMOON10': .10, 'WELCOME5': .05 };
const readJSON = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch { return d; } };
const writeJSON = (k, v) => localStorage.setItem(k, JSON.stringify(v));

const Cart = {
  items: readJSON(KEY_CART, []),
  save() { writeJSON(KEY_CART, this.items); syncChrome(); },
  count() { return this.items.reduce((s, i) => s + i.qty, 0); },
  subtotal() { return this.items.reduce((s, i) => s + i.price * i.qty, 0); },
  coupon() { const c = localStorage.getItem(KEY_COUPON); return (c && COUPONS[c]) ? c : null; },
  discount() { const c = this.coupon(); return c ? Math.round(this.subtotal() * COUPONS[c] * 100) / 100 : 0; },
  shipping() { const s = this.subtotal(); return (s === 0 || s >= CONFIG.freeShip) ? 0 : CONFIG.shipFee; },
  total() { return Math.max(0, Math.round((this.subtotal() - this.discount() + this.shipping()) * 100) / 100); },
  add(handle, variantId, qty = 1) {
    const p = DATA.byHandle[handle]; if (!p) return;
    const v = (p.variants.find(x => String(x.id) === String(variantId)) || p.variants[0]);
    const key = handle + '::' + v.id;
    const found = this.items.find(i => i.key === key);
    if (found) found.qty += qty;
    else this.items.push({ key, handle, variantId: v.id, title: p.title, brand: p.vendor, img: p.images[0], price: v.price, variant: v.title === 'Default Title' ? '' : v.title, qty });
    this.save();
    toast(I.check + ' Added to cart');
  },
  setQty(key, qty) { const it = this.items.find(i => i.key === key); if (it) { it.qty = Math.max(1, qty); this.save(); } },
  remove(key) { this.items = this.items.filter(i => i.key !== key); this.save(); },
  clear() { this.items = []; this.save(); }
};

const Wish = {
  items: readJSON(KEY_WISH, []),
  has(h) { return this.items.includes(h); },
  toggle(h) { this.has(h) ? this.items = this.items.filter(x => x !== h) : this.items.push(h); writeJSON(KEY_WISH, this.items); }
};

/* ---------------- Orders (demo Shopify sync) ---------------- */
const Orders = {
  all() { return readJSON(KEY_ORDERS, []); },
  get(id) { return this.all().find(o => o.id.toLowerCase() === String(id).toLowerCase().trim()); },
  latest() { const a = this.all(); return a.length ? a[a.length - 1] : null; },
  create(details) {
    const id = 'BM-' + Math.floor(100000 + Math.random() * 899999);
    const o = {
      id, createdAt: Date.now(),
      items: Cart.items.map(i => ({ ...i })),
      subtotal: Cart.subtotal(), discount: Cart.discount(), coupon: Cart.coupon(), shipping: Cart.shipping(), total: Cart.total(),
      customer: details
    };
    const a = this.all(); a.push(o); writeJSON(KEY_ORDERS, a);
    return o;
  }
};

// Demo status pipeline — advances by elapsed time (accelerated for demo)
const STAGES = [
  { key: 'placed', label: 'Order Placed', desc: 'We received your order and synced it to Shopify.', mins: 0, icon: I.check },
  { key: 'confirmed', label: 'Order Confirmed', desc: 'Payment verified. Your order is being prepared.', mins: 1, icon: I.shield },
  { key: 'packed', label: 'Packed & Ready', desc: 'Items picked and securely packed at our Chamber.', mins: 6, icon: I.box },
  { key: 'shipped', label: 'Out for Delivery', desc: 'Your parcel is on its way with our courier partner.', mins: 18, icon: I.truck },
  { key: 'delivered', label: 'Delivered', desc: 'Enjoy your wellness haul! Thank you for shopping.', mins: 72, icon: I.gift }
];
function orderStatus(o) {
  const elapsed = (Date.now() - o.createdAt) / 60000;
  let idx = 0;
  STAGES.forEach((s, i) => { if (elapsed >= s.mins) idx = i; });
  return { idx, current: STAGES[idx], steps: STAGES.map((s, i) => ({ ...s, state: i < idx ? 'done' : i === idx ? 'current' : 'pending', at: new Date(o.createdAt + s.mins * 60000) })) };
}
const fmtDate = d => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + ', ' + d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

/* ================================================================
   CHROME — header, footer, cart drawer, chatbot, mobile menu
   ================================================================ */
function link(href) { const base = location.pathname.includes('/pages/') ? '../' : ''; return base + href; }

function renderHeader() {
  const b = link('');
  const page = document.body.dataset.page || '';
  const nav = [['index.html', 'Home', 'home'], ['shop.html', 'Shop', 'shop'], ['collections.html', 'Collections', 'collections'], ['brands.html', 'Brands', 'brands'], ['about.html', 'About', 'about']];
  const el = document.createElement('div');
  el.innerHTML = `
  <div class="announce">✨ Free shipping over <b>${money(CONFIG.freeShip)}</b><span class="an-more"> &nbsp;•&nbsp; Authentic BHK's & UNIQMAN — Official Singapore Distributor &nbsp;•&nbsp; 🇸🇬 Ships worldwide</span></div>
  <header class="header"><div class="container"><nav class="nav">
    <a href="${b}index.html" class="brand" aria-label="${CONFIG.name} — home"><img class="brand-logo" src="${b}assets/img/logo.png" alt="${CONFIG.name}"></a>
    <div class="nav-links">
      ${nav.map(([h, t, p]) => `<a href="${b}${h}" class="${page === p ? 'active' : ''}">${t}</a>`).join('')}
    </div>
    <div class="nav-search"><form onsubmit="return BM.doSearch(event)">${I.search}<input type="search" id="navSearch" placeholder="Search 143 products, brands…" aria-label="Search"></form></div>
    <div class="nav-right">
      <button class="icon-btn menu-toggle" onclick="BM.toggleMobile(true)" aria-label="Menu">${I.menu}</button>
      <button class="icon-btn" onclick="BM.openCart()" aria-label="Cart">${I.cart}<span class="cart-count" id="cartCount">0</span></button>
    </div>
  </nav></div></header>`;
  document.body.prepend(el);
}

function brandMark(size) {
  return `<svg class="brand-mark" width="${size}" height="${size}" viewBox="0 0 40 40" fill="none" aria-hidden="true">
    <circle cx="20" cy="20" r="19" fill="url(#bmg)"/>
    <path d="M26 12a9 9 0 1 0 0 16 11 11 0 0 1 0-16z" fill="#e6d3a3"/>
    <circle cx="14" cy="10" r="1" fill="#fff"/><circle cx="30" cy="26" r=".8" fill="#fff"/><circle cx="11" cy="24" r="1.2" fill="#e6d3a3"/>
    <defs><linearGradient id="bmg" x1="0" y1="0" x2="40" y2="40"><stop stop-color="#1d2c5e"/><stop offset="1" stop-color="#0b1230"/></linearGradient></defs>
  </svg>`;
}

function renderFooter() {
  const b = link('');
  const s = CONFIG.social;
  const el = document.createElement('footer');
  el.className = 'footer';
  el.innerHTML = `<div class="container">
    <div class="footer-grid">
      <div class="footer-about">
        <a href="${b}index.html" class="footer-logo"><img src="${b}assets/img/logo.png" alt="${CONFIG.name}"></a>
        <p>Your Secrets To Beautiful Healthy Youthful Living. Official Singapore distributor of BHK's & UNIQMAN — authentic beauty, health & wellness supplements, shipped worldwide from Singapore.</p>
        <div class="footer-social">
          <a href="${s.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${I.fb}</a>
          <a href="${s.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${I.ig}</a>
          <a href="${s.tiktok}" target="_blank" rel="noopener" aria-label="TikTok">${I.tk}</a>
          <a href="${s.twitter}" target="_blank" rel="noopener" aria-label="Twitter/X">${I.tw}</a>
          <a href="${s.pinterest}" target="_blank" rel="noopener" aria-label="Pinterest">${I.pin}</a>
          <a href="${s.whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp">${I.wa}</a>
        </div>
      </div>
      <div><h5>Shop</h5><div class="footer-links">
        <a href="${b}shop.html">All Products</a>
        <a href="${b}collections.html">Collections</a>
        <a href="${b}brands.html">Brands</a>
        <a href="${b}shop.html?sort=sale">On Sale</a>
        <a href="${b}shop.html?sort=new">New Arrivals</a>
      </div></div>
      <div><h5>Support</h5><div class="footer-links">
        <a href="${b}track.html">Track Order</a>
        <a href="${b}about.html">About Us</a>
        <a href="#" onclick="BM.openChat();return false">Chat with Luna</a>
        <a href="mailto:${CONFIG.email}">${CONFIG.email}</a>
        <a href="tel:${CONFIG.phone.replace(/\s/g,'')}">${CONFIG.phone}</a>
        <div style="margin-top:14px;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.45);font-weight:800">Also on</div>
        <div class="footer-markets">
          <a href="https://www.lazada.sg/" target="_blank" rel="noopener" aria-label="Lazada"><img src="${b}assets/img/brands/lazada.jpg" alt="Lazada" loading="lazy"></a>
          <a href="https://shopee.sg/" target="_blank" rel="noopener" aria-label="Shopee"><img src="${b}assets/img/brands/shopee.jpg" alt="Shopee" loading="lazy"></a>
          <a href="https://www.qoo10.sg/" target="_blank" rel="noopener" aria-label="Qoo10"><img src="${b}assets/img/brands/qoo10.jpg" alt="Qoo10" loading="lazy"></a>
        </div>
      </div></div>
      <div><h5>Join the Circle</h5>
        <p style="font-size:13.5px;line-height:1.7">Get moonlit offers, restock alerts & wellness tips.</p>
        <form class="newsletter-in" onsubmit="return BM.newsletter(event)">
          <input type="email" placeholder="Your email" required><button class="btn btn-gold btn-sm" type="submit">Join</button>
        </form>
        <div style="margin-top:16px;font-size:12px;color:rgba(255,255,255,.5)">🔒 Secure checkout • 100% authentic</div>
      </div>
    </div>
    <div class="footer-bottom">
      <div>© ${new Date().getFullYear()} ${CONFIG.name} Pte Ltd. All rights reserved. Built by TechNext.</div>
      <div class="footer-pay"><img class="footer-paybanner" src="${b}assets/img/payment-banner.jpg" alt="Accepted payments: HitPay, PayPal, PayNow, Visa, GrabPay, Mastercard, WeChat Pay, Apple Pay, Google Pay, Alipay" loading="lazy"></div>
    </div>
  </div>`;
  document.body.appendChild(el);
}

function renderChrome() {
  const el = document.createElement('div');
  el.innerHTML = `
  <div class="overlay" id="overlay" onclick="BM.closeAll()"></div>
  <aside class="drawer" id="cartDrawer" aria-label="Shopping cart">
    <div class="drawer-head"><h3>${I.cart} Your Cart <span class="dh-count" id="drawerCount">0</span></h3>
      <button class="icon-btn" onclick="BM.closeCart()" aria-label="Close">${I.x}</button></div>
    <div class="drawer-body" id="drawerBody"></div>
    <div class="drawer-foot" id="drawerFoot"></div>
  </aside>
  <div class="mobile-menu" id="mobileMenu">
    <div class="mobile-menu-head">
      <img src="${link('assets/img/logo.png')}" alt="${CONFIG.name}" style="height:30px;width:auto">
      <button class="icon-btn" onclick="BM.toggleMobile(false)" aria-label="Close menu">${I.x}</button>
    </div>
    <form class="mobile-search" onsubmit="return BM.doMobileSearch(event)">
      ${I.search}<input type="search" id="mobileSearch" placeholder="Search products, brands…" aria-label="Search">
    </form>
    <a href="${link('index.html')}">Home</a><a href="${link('shop.html')}">Shop</a>
    <a href="${link('collections.html')}">Collections</a><a href="${link('brands.html')}">Brands</a>
    <a href="${link('about.html')}">About</a><a href="${link('track.html')}">Track Order</a>
    <a href="#" onclick="BM.toggleMobile(false);BM.openCart();return false">Cart</a>
  </div>
  <div class="toast-wrap" id="toastWrap"></div>
  ${chatbotHTML()}`;
  document.body.appendChild(el);
  bindChat();
}

/* ---------------- Cart drawer render ---------------- */
function renderDrawer() {
  const body = $('#drawerBody'), foot = $('#drawerFoot');
  if (!body) return;
  if (!Cart.items.length) {
    body.innerHTML = `<div class="cart-empty">${I.cart}<h3 style="margin-bottom:8px">Your cart is empty</h3><p style="margin-bottom:20px">Discover authentic wellness from our Chamber.</p><a href="${link('shop.html')}" class="btn btn-primary" onclick="BM.closeCart()">Start Shopping ${I.arrow}</a></div>`;
    foot.innerHTML = ''; return;
  }
  body.innerHTML = Cart.items.map(ci).join('');
  const sub = Cart.subtotal(), ship = Cart.shipping();
  const remain = Math.max(0, CONFIG.freeShip - sub);
  const pct = Math.min(100, sub / CONFIG.freeShip * 100);
  foot.innerHTML = `
    <div class="free-ship-bar">
      ${remain > 0 ? `Add <b>${money(remain)}</b> more for <b>FREE shipping</b> 🚚` : `🎉 You’ve unlocked <b>FREE shipping!</b>`}
      <div class="fsb-track"><div class="fsb-fill" style="width:${pct}%"></div></div>
    </div>
    <div class="drawer-row"><span>Subtotal</span><span>${money(sub)}</span></div>
    ${Cart.discount() ? `<div class="drawer-row" style="color:var(--ok)"><span>Discount (${Cart.coupon()})</span><span>−${money(Cart.discount())}</span></div>` : ''}
    <div class="drawer-row"><span>Shipping</span><span>${ship === 0 ? 'FREE' : money(ship)}</span></div>
    <div class="drawer-row total"><span>Total</span><span>${money(Cart.total())}</span></div>
    <a href="${link('checkout.html')}" class="btn btn-gold btn-block btn-lg" style="margin-bottom:9px">Checkout ${I.arrow}</a>
    <a href="${link('cart.html')}" class="btn btn-outline btn-block" onclick="BM.closeCart()">View Cart</a>`;
}
function ci(i) {
  return `<div class="ci">
    <a href="${link('product.html?handle=' + i.handle)}" class="ci-img"><img src="${link(i.img)}" alt="${esc(i.title)}" loading="lazy"></a>
    <div class="ci-body">
      <div class="ci-brand">${esc(i.brand)}</div>
      <a href="${link('product.html?handle=' + i.handle)}" class="ci-title">${esc(i.title)}</a>
      ${i.variant ? `<div class="ci-variant">${esc(i.variant)}</div>` : ''}
      <div class="ci-foot">
        <div class="ci-qty"><button onclick="BM.qty('${i.key}',-1)">−</button><span>${i.qty}</span><button onclick="BM.qty('${i.key}',1)">+</button></div>
        <div class="ci-price">${money(i.price * i.qty)}</div>
      </div>
      <a class="ci-remove" onclick="BM.removeItem('${i.key}')">Remove</a>
    </div>
  </div>`;
}

/* ---------------- Product card ---------------- */
function productCard(p) {
  const v0 = p.variants[0];
  const onSale = p.compare_at && p.compare_at > p.price;
  const img2 = p.images[1];
  const rating = (4 + (p.id % 10) / 10).toFixed(1);
  return `<article class="pcard" data-handle="${p.handle}">
    <a href="${link('product.html?handle=' + p.handle)}" class="pcard-media">
      <img src="${link(p.images[0])}" alt="${esc(p.title)}" loading="lazy">
      ${img2 ? `<img class="img-2" src="${link(img2)}" alt="" loading="lazy">` : ''}
    </a>
    <div class="pcard-badges">
      ${onSale ? `<span class="badge sale">-${Math.round((1 - p.price / p.compare_at) * 100)}%</span>` : ''}
      ${!p.available ? `<span class="badge out">Sold Out</span>` : ''}
    </div>
    <button class="pcard-wish ${Wish.has(p.handle) ? 'on' : ''}" onclick="BM.wish(this,'${p.handle}')" aria-label="Wishlist">${I.heart}</button>
    <div class="pcard-body">
      <div class="pcard-brand">${esc(p.vendor)}</div>
      <a href="${link('product.html?handle=' + p.handle)}" class="pcard-title">${esc(cleanTitle(p.title))}</a>
      <div class="pcard-rating"><span class="stars">★★★★★</span> <span>${rating}</span></div>
      <div class="pcard-foot">
        <div class="pcard-price"><span class="now">${money(p.price)}</span>${onSale ? `<span class="was">${money(p.compare_at)}</span>` : ''}</div>
        <button class="pcard-add" onclick="BM.quickAdd('${p.handle}',this)" aria-label="Add to cart" ${!p.available ? 'disabled' : ''}>${I.plus}</button>
      </div>
    </div>
  </article>`;
}
function cleanTitle(t) { const s = String(t).split(/[【\[⭐]/)[0].trim(); return s.length > 2 ? s : String(t).trim(); }

function collectionCard(c) {
  return `<a href="${link('collection.html?handle=' + c.handle)}" class="cat-card">
    ${c.image ? `<img src="${link(c.image)}" alt="${esc(c.title)}" loading="lazy">` : ''}
    <div class="cc-arrow">${I.arrow}</div>
    <div class="cc-body"><h3>${esc(c.title)}</h3><div class="cc-count">${c.count} products</div></div>
  </a>`;
}

/* ================================================================
   CHATBOT — "Luna" order-tracking assistant (Shopify demo sync)
   ================================================================ */
function chatbotHTML() {
  return `
  <button class="chat-fab" id="chatFab" onclick="BM.toggleChat()" aria-label="Chat with Luna">
    <span class="cf-open">${I.chat}</span><span class="cf-close">${I.x}</span><span class="cf-dot" id="chatDot"></span>
  </button>
  <section class="chat-panel" id="chatPanel" aria-label="Order assistant">
    <div class="chat-head">
      <div class="chat-avatar"></div>
      <div><h4>Luna • Order Assistant</h4><p>Synced with our Shopify store • online</p></div>
    </div>
    <div class="chat-body" id="chatBody"></div>
    <div class="chat-quick" id="chatQuick"></div>
    <form class="chat-input" onsubmit="return BM.chatSend(event)">
      <input type="text" id="chatInput" placeholder="Ask Luna or enter order #…" autocomplete="off">
      <button type="submit" aria-label="Send">${I.send}</button>
    </form>
  </section>`;
}
let chatStarted = false;
function bindChat() { /* built on first open */ }

function botSay(html, delay = 500) {
  const body = $('#chatBody');
  const t = document.createElement('div'); t.className = 'typing'; t.innerHTML = '<span></span><span></span><span></span>';
  body.appendChild(t); body.scrollTop = body.scrollHeight;
  return new Promise(res => setTimeout(() => {
    t.remove();
    const m = document.createElement('div'); m.className = 'msg bot'; m.innerHTML = html;
    body.appendChild(m); body.scrollTop = body.scrollHeight; res();
  }, delay));
}
function userSay(txt) {
  const body = $('#chatBody');
  const m = document.createElement('div'); m.className = 'msg user'; m.textContent = txt;
  body.appendChild(m); body.scrollTop = body.scrollHeight;
}
function setQuick(arr) {
  $('#chatQuick').innerHTML = arr.map(q => `<button onclick="BM.chatQuick('${q.replace(/'/g,"\\'")}')">${q}</button>`).join('');
}
async function chatGreet() {
  if (chatStarted) return; chatStarted = true;
  const last = Orders.latest();
  await botSay(`🌙 Hi, I’m <b>Luna</b> — your Blue Moon order assistant. I’m connected to our Shopify store, so I can track any order in real time.`, 300);
  if (last) {
    await botSay(`I can see your most recent order <b>${last.id}</b>. Want me to check its status?`, 700);
    setQuick([`Track ${last.id}`, 'Shipping info', 'Talk to a human']);
  } else {
    await botSay(`How can I help you today?`, 600);
    setQuick(['Track my order', 'Shipping & delivery', 'Payment options', 'Browse brands']);
  }
}
async function chatHandle(text) {
  const t = text.toLowerCase();
  const orderMatch = text.match(/bm-?\s?(\d{5,6})/i);
  if (orderMatch) { return trackInChat('BM-' + orderMatch[1]); }
  if (/(track|order|status|where.*(order|parcel|package)|delivery.*status)/.test(t)) {
    const last = Orders.latest();
    if (last) { await botSay(`Let me pull that up from Shopify…`, 500); return trackInChat(last.id); }
    await botSay(`Sure! Please share your order number (it looks like <b>BM-123456</b>) and I’ll track it instantly.`, 600);
    setQuick(['I don’t have my number', 'Continue shopping']);
    return;
  }
  if (/(ship|deliver|how long|arrive|courier)/.test(t)) {
    await botSay(`🚚 <b>Shipping:</b> Orders are dispatched from Singapore within 24–48h.<br>• Singapore: 1–3 days<br>• Malaysia & SEA: 5–10 days<br>• Worldwide: 7–14 days<br>• <b>FREE</b> SG shipping over ${money(CONFIG.freeShip)}<br>You’ll get a tracking update here the moment it ships.`, 700);
    setQuick(['Track my order', 'Payment options']);
    return;
  }
  if (/(return|refund|exchange|damaged|wrong)/.test(t)) {
    await botSay(`↩️ <b>Returns:</b> Unopened items can be returned within 7 days of delivery. If anything arrives damaged, send a photo and we’ll replace it free. Want me to start a request?`, 700);
    setQuick(['Talk to a human', 'Track my order']);
    return;
  }
  if (/(pay|payment|paynow|grabpay|paypal|card|alipay|wechat)/.test(t)) {
    await botSay(`💳 We accept <b>PayNow, Visa, Mastercard, GrabPay, PayPal, Apple Pay, Google Pay, WeChat Pay & Alipay</b> — all secured via HitPay and synced through Shopify checkout. Prices are in <b>SGD</b>.`, 650);
    setQuick(['Track my order', 'Shipping info']);
    return;
  }
  if (/(view full|full details)/.test(t)) {
    const last = Orders.latest();
    await botSay(`Here you go — the full timeline with every scan & timestamp: <a href="${link('track.html' + (last ? '?id=' + last.id : ''))}" style="color:var(--blue);font-weight:700">Open order tracking →</a>`, 550);
    setQuick(['Shipping info', 'Talk to a human']);
    return;
  }
  if (/(continue shopping)/.test(t)) {
    await botSay(`Happy browsing! 🛍️ <a href="${link('shop.html')}" style="color:var(--blue);font-weight:700">Take me to the shop →</a>`, 450);
    setQuick(['Track my order', 'Best sellers']);
    return;
  }
  if (/(try again)/.test(t)) {
    await botSay(`Sure — type your order number below (it looks like <b>BM-123456</b>).`, 450);
    return;
  }
  if (/(brand|bhk|uniqman|funcare|holika|authentic|genuine)/.test(t)) {
    await botSay(`⭐ We’re the official Singapore distributor for <b>BHK’s</b> (65 products) & <b>UNIQMAN</b> (19). Every item is 100% authentic. Explore all <a href="${link('brands.html')}" style="color:var(--blue);font-weight:700">brands here</a>.`, 700);
    setQuick(['Track my order', 'Best sellers']);
    return;
  }
  if (/(human|agent|person|help|contact|call|talk)/.test(t)) {
    await botSay(`👩‍💻 Of course! Reach our team at <b><a href="mailto:${CONFIG.email}" style="color:var(--blue)">${CONFIG.email}</a></b> or WhatsApp <b>${CONFIG.phone}</b>. We reply within a few hours (Mon–Sat).`, 650);
    setQuick(['Track my order', 'Shipping info']);
    return;
  }
  if (/(hi|hello|hey|kumusta|good)/.test(t)) {
    await botSay(`Hello! 😊 How can I help — tracking an order, shipping, or finding a product?`, 500);
    setQuick(['Track my order', 'Shipping & delivery', 'Browse brands']);
    return;
  }
  if (/(don.t have|no number|lost|forgot)/.test(t)) {
    await botSay(`No worries! Your order number is in your confirmation email & on the order confirmation page after checkout. If you placed it here, I can auto-detect it once you’re logged in.`, 700);
    setQuick(['Continue shopping', 'Talk to a human']);
    return;
  }
  if (/(best|seller|popular|recommend|shop|browse|buy)/.test(t)) {
    await botSay(`🛍️ Our best sellers right now are BHK’s Collagen & Lutein and UNIQMAN Maca. <a href="${link('shop.html')}" style="color:var(--blue);font-weight:700">Browse the full shop →</a>`, 650);
    setQuick(['Track my order', 'Shipping info']);
    return;
  }
  await botSay(`I can help with <b>order tracking</b>, shipping, payments, returns & product questions. Try one of these:`, 550);
  setQuick(['Track my order', 'Shipping & delivery', 'Returns', 'Talk to a human']);
}
async function trackInChat(id) {
  const o = Orders.get(id);
  if (!o) {
    await botSay(`Hmm, I couldn’t find <b>${esc(id)}</b> in our Shopify records. Please double-check the number, or it may take a few minutes to sync after checkout.`, 700);
    setQuick(['Try again', 'Talk to a human']);
    return;
  }
  const st = orderStatus(o);
  const steps = st.steps.map(s => `<div class="mt-step ${s.state !== 'pending' ? 'done' : ''}"><span class="mt-i">${s.state !== 'pending' ? I.check : ''}</span>${s.label}${s.state === 'current' ? ' ← now' : ''}</div>`).join('');
  await botSay(`Here’s the live status for <div class="m-order"><div class="mo-num">${o.id}</div><div style="font-size:12px;color:var(--muted);margin:3px 0 2px">${o.items.length} item(s) • ${money(o.total)}</div><div style="font-weight:800;color:var(--ink);margin-top:4px">${st.current.label}</div><div class="mini-track">${steps}</div></div>`, 800);
  await botSay(`📦 ${st.current.desc}${st.idx < 4 ? `<br>Estimated delivery: <b>${o.items.length ? new Date(o.createdAt + STAGES[4].mins * 60000).toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'}) : ''}</b>` : ''}`, 700);
  setQuick(['View full details', 'Shipping info', 'Talk to a human']);
}

/* ================================================================
   PAGE INITS
   ================================================================ */
async function initHome() {
  const featured = DATA.products.filter(p => p.compare_at && p.compare_at > p.price).slice(0, 10);
  const best = DATA.products.slice(0, 10);
  const newest = [...DATA.products].slice(-10).reverse();
  const topCols = DATA.collections.filter(c => c.handle !== 'all' && c.image).sort((a, b) => b.count - a.count).slice(0, 8);
  fill('#homeCollections', topCols.map(collectionCard).join(''));
  fill('#homeBest', best.map(productCard).join(''));
  fill('#homeSale', (featured.length ? featured : best).map(productCard).join(''));
  fill('#homeNew', newest.map(productCard).join(''));
  const topBrands = DATA.vendors.slice(0, 10);
  fill('#homeBrands', topBrands.map(v => `<a href="${link('brand.html?vendor=' + encodeURIComponent(v))}" class="brand-chip">${esc(v)} <span class="bc-count">${DATA.byVendor[v].length}</span></a>`).join(''));
}

let shopState = { q: '', brands: new Set(), types: new Set(), sort: 'featured', max: null, page: 1, per: 24 };
async function initShop(preset) {
  preset = preset || {};
  if (param('q')) shopState.q = param('q');
  if (param('sort')) shopState.sort = param('sort');
  if (preset.vendor) shopState.brands.add(preset.vendor);
  buildShopFilters();
  renderShop();
  const si = $('#navSearch'); if (si && shopState.q) si.value = shopState.q;
}
function buildShopFilters() {
  const brandCounts = {}, typeCounts = {};
  DATA.products.forEach(p => { brandCounts[p.vendor] = (brandCounts[p.vendor] || 0) + 1; if (p.type) typeCounts[p.type] = (typeCounts[p.type] || 0) + 1; });
  const brands = Object.keys(brandCounts).sort((a, b) => brandCounts[b] - brandCounts[a]);
  const types = Object.keys(typeCounts).sort((a, b) => typeCounts[b] - typeCounts[a]);
  const box = $('#shopFilters'); if (!box) return;
  box.innerHTML = `
    <div class="filters-head"><h4 style="margin:0;font-size:15px">Filters</h4><button class="icon-btn" onclick="BM.toggleFilters()" aria-label="Close filters">${I.x}</button></div>`;
  box.innerHTML += `
    <div class="filter-group"><h4>Brand</h4><div class="filter-scroll">
      ${brands.map(v => `<label class="filter-opt"><input type="checkbox" ${shopState.brands.has(v) ? 'checked' : ''} onchange="BM.filter('brand','${v.replace(/'/g,"\\'")}',this.checked)"><span>${esc(v)}</span><span class="fo-count">${brandCounts[v]}</span></label>`).join('')}
    </div></div>
    <div class="filter-group"><h4>Category</h4><div class="filter-scroll">
      ${types.map(v => `<label class="filter-opt"><input type="checkbox" ${shopState.types.has(v) ? 'checked' : ''} onchange="BM.filter('type','${v.replace(/'/g,"\\'")}',this.checked)"><span>${esc(v)}</span><span class="fo-count">${typeCounts[v]}</span></label>`).join('')}
    </div></div>
    <div class="filter-group"><h4>Price</h4>
      <label class="filter-opt"><input type="radio" name="price" onchange="BM.priceFilter(null)" ${!shopState.max ? 'checked' : ''}><span>All prices</span></label>
      <label class="filter-opt"><input type="radio" name="price" onchange="BM.priceFilter(1000)"><span>Under ${money(1000)}</span></label>
      <label class="filter-opt"><input type="radio" name="price" onchange="BM.priceFilter(2000)"><span>${money(1000)} – ${money(2000)}</span></label>
      <label class="filter-opt"><input type="radio" name="price" onchange="BM.priceFilter(999999)" data-min="2000"><span>Over ${money(2000)}</span></label>
    </div>
    <button class="btn btn-outline btn-block btn-sm" onclick="BM.clearFilters()">Clear all filters</button>`;
}
function filteredProducts() {
  let list = DATA.products.slice();
  if (shopState.q) { const q = shopState.q.toLowerCase(); list = list.filter(p => (p.title + ' ' + p.vendor + ' ' + p.type + ' ' + (p.tags || []).join(' ')).toLowerCase().includes(q)); }
  if (shopState.brands.size) list = list.filter(p => shopState.brands.has(p.vendor));
  if (shopState.types.size) list = list.filter(p => shopState.types.has(p.type));
  if (shopState.max) list = list.filter(p => p.price <= shopState.max && (shopState.max !== 999999 || p.price > 2000));
  switch (shopState.sort) {
    case 'price-asc': list.sort((a, b) => a.price - b.price); break;
    case 'price-desc': list.sort((a, b) => b.price - a.price); break;
    case 'name': list.sort((a, b) => a.title.localeCompare(b.title)); break;
    case 'sale': list = list.filter(p => p.compare_at > p.price).concat(list.filter(p => !(p.compare_at > p.price))); break;
    case 'new': list.reverse(); break;
  }
  return list;
}
function renderShop() {
  const list = filteredProducts();
  const grid = $('#shopGrid'); if (!grid) return;
  const shown = list.slice(0, shopState.page * shopState.per);
  grid.innerHTML = shown.length ? shown.map(productCard).join('') : `<div class="empty" style="grid-column:1/-1">${I.search}<h3>No products found</h3><p>Try adjusting your filters or search.</p></div>`;
  fill('#shopCount', `<b>${list.length}</b> product${list.length !== 1 ? 's' : ''}`);
  const more = $('#loadMore'); if (more) more.style.display = shown.length < list.length ? 'inline-flex' : 'none';
  renderActiveFilters();
  const sel = $('#sortSelect'); if (sel) sel.value = shopState.sort;
}
function renderActiveFilters() {
  const wrap = $('#activeFilters'); if (!wrap) return;
  const chips = [];
  shopState.brands.forEach(b => chips.push(`<span class="chip-x">${esc(b)}<button onclick="BM.filter('brand','${b.replace(/'/g,"\\'")}',false)">${I.x}</button></span>`));
  shopState.types.forEach(t => chips.push(`<span class="chip-x">${esc(t)}<button onclick="BM.filter('type','${t.replace(/'/g,"\\'")}',false)">${I.x}</button></span>`));
  if (shopState.q) chips.push(`<span class="chip-x">"${esc(shopState.q)}"<button onclick="BM.clearSearch()">${I.x}</button></span>`);
  wrap.innerHTML = chips.join('');
}

async function initCollection() {
  const h = param('handle');
  const c = DATA.collections.find(x => x.handle === h);
  if (!c) { location.href = link('collections.html'); return; }
  fill('#colTitle', esc(c.title));
  fill('#colDesc', esc(c.desc || `Explore our curated ${c.title.toLowerCase()} selection.`));
  fill('#colCrumb', esc(c.title));
  const handles = new Set(c.products);
  const list = DATA.products.filter(p => handles.has(p.handle));
  fill('#colCount', `<b>${list.length}</b> products`);
  fill('#colGrid', list.map(productCard).join(''));
  document.title = c.title + " | Blue Moon Secret's Chamber";
}

async function initCollections() {
  const cols = DATA.collections.filter(c => c.handle !== 'all');
  fill('#colsGrid', cols.map(collectionCard).join(''));
}

const BRAND_LOGOS = { "HAIR+": 'assets/img/brands/hairplus-logo.jpg', "BHK's": 'assets/img/brands/bhks-banner.jpg' };
async function initBrands() {
  const grid = $('#brandsGrid');
  grid.innerHTML = DATA.vendors.map(v => {
    const items = DATA.byVendor[v];
    const img = BRAND_LOGOS[v] || items[0].images[0];
    return `<a href="${link('brand.html?vendor=' + encodeURIComponent(v))}" class="pcard" style="text-decoration:none">
      <div class="pcard-media"><img src="${link(img)}" alt="${esc(v)}" loading="lazy" style="${BRAND_LOGOS[v] ? 'object-fit:cover;padding:0' : ''}"></div>
      <div class="pcard-body" style="text-align:center;align-items:center">
        <h3 style="font-size:17px;margin-bottom:4px">${esc(v)}</h3>
        <div class="pcard-brand" style="color:var(--muted)">${items.length} product${items.length !== 1 ? 's' : ''}</div>
        <span class="btn btn-outline btn-sm" style="margin-top:12px">Shop ${esc(v)} ${I.arrow}</span>
      </div></a>`;
  }).join('');
}

async function initBrand() {
  const v = param('vendor');
  const items = DATA.byVendor[v];
  if (!items) { location.href = link('brands.html'); return; }
  fill('#brandName', esc(v));
  fill('#brandCrumb', esc(v));
  fill('#brandCount', `<b>${items.length}</b> products`);
  fill('#brandGrid', items.map(productCard).join(''));
  document.title = v + " | Blue Moon Secret's Chamber";
}

let pdpState = { product: null, variant: null, img: 0 };
async function initProduct() {
  const h = param('handle');
  const p = DATA.byHandle[h];
  if (!p) { location.href = link('shop.html'); return; }
  pdpState.product = p; pdpState.variant = p.variants[0];
  document.title = cleanTitle(p.title) + " | Blue Moon";
  const onSale = p.compare_at && p.compare_at > p.price;
  const rating = (4 + (p.id % 10) / 10).toFixed(1);
  const reviews = 20 + (p.id % 180);
  $('#pdp').innerHTML = `
    <div class="pdp-gallery">
      <div class="pdp-main"><img id="pdpMain" src="${link(p.images[0])}" alt="${esc(p.title)}"></div>
      <div class="pdp-thumbs">${p.images.map((im, i) => `<div class="pdp-thumb ${i === 0 ? 'active' : ''}" onclick="BM.pdpImg(${i})"><img src="${link(im)}" alt=""></div>`).join('')}</div>
    </div>
    <div class="pdp-info">
      <div class="pdp-brand">${esc(p.vendor)}</div>
      <h1>${esc(cleanTitle(p.title))}</h1>
      <div class="pdp-rating"><span class="stars">★★★★★</span> <b style="color:var(--ink)">${rating}</b> <span>• ${reviews} reviews</span> <span>• ${p.available ? '<span style="color:var(--ok);font-weight:700">In stock</span>' : '<span style="color:var(--sale)">Sold out</span>'}</span></div>
      <div class="pdp-price"><span class="now" id="pdpPrice">${money(p.price)}</span>${onSale ? `<span class="was">${money(p.compare_at)}</span><span class="save">Save ${money(p.compare_at - p.price)}</span>` : ''}</div>
      <p class="pdp-desc">${esc(p.desc || 'Premium quality wellness product, authentic and carefully sourced by Blue Moon Secret’s Chamber.')}</p>
      ${p.variants.length > 1 ? `<div class="pdp-variants"><label>Option</label><div class="variant-opts" id="variantOpts">
        ${p.variants.map((v, i) => `<button class="variant-opt ${i === 0 ? 'active' : ''} ${!v.available ? 'disabled' : ''}" ${!v.available ? 'disabled' : ''} onclick="BM.pickVariant(${i},this)">${esc(v.title)}</button>`).join('')}
      </div></div>` : ''}
      <div class="pdp-actions">
        <div class="qty-box"><button onclick="BM.pdpQty(-1)">−</button><input type="text" id="pdpQty" value="1" readonly><button onclick="BM.pdpQty(1)">+</button></div>
        <button class="btn btn-primary" style="flex:1" onclick="BM.pdpAdd()" ${!p.available ? 'disabled' : ''}>${I.cart} ${p.available ? 'Add to Cart' : 'Sold Out'}</button>
        <button class="btn btn-outline pcard-wish-lg ${Wish.has(p.handle) ? 'on' : ''}" onclick="BM.wish(this,'${p.handle}')" aria-label="Wishlist" style="padding:13px 15px">${I.heart}</button>
      </div>
      <button class="btn btn-gold btn-block" onclick="BM.pdpAdd(true)" ${!p.available ? 'disabled' : ''} style="margin-bottom:22px">Buy it Now — Fast Checkout</button>
      <div class="pdp-meta">
        <div>${I.check}<span class="k">Authentic</span> 100% genuine — official SG distributor</div>
        <div>${I.truck}<span class="k">Shipping</span> Free SG shipping over ${money(CONFIG.freeShip)} • ships worldwide</div>
        <div>${I.shield}<span class="k">Secure</span> HitPay checkout • PayNow, GrabPay, cards, PayPal</div>
        ${p.type ? `<div>${I.leaf}<span class="k">Category</span> ${esc(p.type)}</div>` : ''}
      </div>
    </div>`;
  // related
  const related = DATA.byVendor[p.vendor].filter(x => x.handle !== p.handle).slice(0, 5);
  const pool = related.length >= 5 ? related : related.concat(DATA.products.filter(x => x.type === p.type && x.handle !== p.handle).slice(0, 5)).slice(0, 5);
  fill('#pdpRelated', pool.map(productCard).join(''));
}

async function initCartPage() {
  const wrap = $('#cartPage');
  if (!Cart.items.length) {
    wrap.innerHTML = `<div class="empty" style="grid-column:1/-1">${I.cart}<h3 style="margin:10px 0">Your cart is empty</h3><p style="margin-bottom:22px">Time to explore the Chamber.</p><a href="${link('shop.html')}" class="btn btn-primary btn-lg">Shop Now ${I.arrow}</a></div>`;
    return;
  }
  wrap.innerHTML = `
    <div class="cart-list" id="cartList"></div>
    <div class="cart-summary">
      <h3>Order Summary</h3>
      <div class="summary-row"><span>Subtotal</span><span id="csSub"></span></div>
      <div class="summary-row" id="csDiscRow" style="color:var(--ok);display:none"><span id="csDiscLabel">Discount</span><span id="csDisc"></span></div>
      <div class="summary-row"><span>Shipping</span><span id="csShip"></span></div>
      <div class="coupon"><input type="text" id="couponInput" placeholder="Discount code (try BLUEMOON10)"><button class="btn btn-outline btn-sm" onclick="BM.applyCoupon()">Apply</button></div>
      <div class="summary-row total"><span>Total</span><span id="csTotal"></span></div>
      <a href="${link('checkout.html')}" class="btn btn-gold btn-block btn-lg" style="margin-top:14px">Proceed to Checkout ${I.arrow}</a>
      <a href="${link('shop.html')}" class="btn btn-ghost btn-block" style="margin-top:8px">Continue Shopping</a>
      <div style="margin-top:16px;font-size:12px;color:var(--muted);text-align:center">🔒 Secure checkout • Encrypted payment</div>
    </div>`;
  renderCartPage();
}
function renderCartPage() {
  const list = $('#cartList'); if (!list) return;
  if (!Cart.items.length) { initCartPage(); return; }
  list.innerHTML = Cart.items.map(ci).join('');
  fill('#csSub', money(Cart.subtotal()));
  fill('#csShip', Cart.shipping() === 0 ? 'FREE' : money(Cart.shipping()));
  fill('#csTotal', money(Cart.total()));
  const dr = $('#csDiscRow');
  if (dr) {
    const d = Cart.discount();
    dr.style.display = d ? 'flex' : 'none';
    if (d) { fill('#csDiscLabel', `Discount (${Cart.coupon()})`); fill('#csDisc', '−' + money(d)); }
  }
}

async function initCheckout() {
  const wrap = $('#checkoutPage');
  if (!Cart.items.length) { location.href = link('shop.html'); return; }
  wrap.innerHTML = `
    <form id="coForm" onsubmit="return BM.placeOrder(event)">
      <div class="form-card"><h3><span class="step">1</span> Contact</h3>
        <div class="field full"><label>Email address</label><input type="email" name="email" required placeholder="you@email.com"></div>
        <div class="field full"><label>Phone</label><input type="tel" name="phone" required placeholder="+65 9XXX XXXX"></div>
      </div>
      <div class="form-card"><h3><span class="step">2</span> Shipping Address</h3>
        <div class="form-grid">
          <div class="field"><label>First name</label><input name="fname" required></div>
          <div class="field"><label>Last name</label><input name="lname" required></div>
          <div class="field full"><label>Street address</label><input name="address" required></div>
          <div class="field"><label>City</label><input name="city" required></div>
          <div class="field"><label>Postal code</label><input name="zip" required></div>
          <div class="field full"><label>Notes (optional)</label><textarea name="notes" rows="2" placeholder="Delivery instructions…"></textarea></div>
        </div>
      </div>
      <div class="form-card"><h3><span class="step">3</span> Payment</h3>
        <label class="pay-opt active"><input type="radio" name="pay" value="PayNow" checked><div><div class="po-title">PayNow</div><div class="po-sub">Scan QR — instant, no fees (SG)</div></div></label>
        <label class="pay-opt"><input type="radio" name="pay" value="Card"><div><div class="po-title">Credit / Debit Card</div><div class="po-sub">Visa, Mastercard, Amex — via HitPay</div></div></label>
        <label class="pay-opt"><input type="radio" name="pay" value="GrabPay"><div><div class="po-title">GrabPay / Apple Pay / Google Pay</div><div class="po-sub">Pay securely via e-wallet</div></div></label>
        <label class="pay-opt"><input type="radio" name="pay" value="PayPal"><div><div class="po-title">PayPal</div><div class="po-sub">No PayPal account needed</div></div></label>
        <img src="${link('assets/img/payment-banner.jpg')}" alt="Accepted payment methods" style="width:100%;border-radius:10px;margin-top:6px" loading="lazy">
      </div>
      <button class="btn btn-gold btn-block btn-lg" type="submit">Place Order • ${money(Cart.total())}</button>
      <p style="text-align:center;font-size:12px;color:var(--muted);margin-top:12px">This is a demo store — no real payment is processed.</p>
    </form>
    <div class="cart-summary" style="position:sticky;top:80px">
      <h3>Your Order</h3>
      <div id="coItems"></div>
      <div class="summary-row" style="margin-top:14px"><span>Subtotal</span><span>${money(Cart.subtotal())}</span></div>
      ${Cart.discount() ? `<div class="summary-row" style="color:var(--ok)"><span>Discount (${Cart.coupon()})</span><span>−${money(Cart.discount())}</span></div>` : ''}
      <div class="summary-row"><span>Shipping</span><span>${Cart.shipping() === 0 ? 'FREE' : money(Cart.shipping())}</span></div>
      <div class="summary-row total"><span>Total</span><span>${money(Cart.total())}</span></div>
    </div>`;
  fill('#coItems', Cart.items.map(i => `<div class="mini-item"><div class="mi-img"><img src="${link(i.img)}" alt=""><span class="mi-q">${i.qty}</span></div><div style="flex:1;min-width:0"><div class="ci-title" style="font-size:12.5px">${esc(cleanTitle(i.title))}</div>${i.variant ? `<div class="ci-variant">${esc(i.variant)}</div>` : ''}<div style="font-weight:700;font-size:13px;margin-top:3px">${money(i.price * i.qty)}</div></div></div>`).join(''));
  $$('.pay-opt').forEach(o => o.addEventListener('click', () => { $$('.pay-opt').forEach(x => x.classList.remove('active')); o.classList.add('active'); }));
}

async function initTrack() {
  const wrap = $('#trackPage');
  const orders = Orders.all();
  const pre = param('id');
  wrap.innerHTML = `
    <div class="order-box" style="margin-bottom:26px">
      <h3 style="margin-bottom:8px">Track your order</h3>
      <p style="margin-bottom:18px;color:var(--muted)">Enter your order number (e.g. BM-123456) to see live status, synced with our Shopify store.</p>
      <form onsubmit="return BM.doTrack(event)" style="display:flex;gap:10px;flex-wrap:wrap">
        <input type="text" id="trackInput" placeholder="BM-123456" value="${pre ? esc(pre) : ''}" style="flex:1;min-width:200px;padding:13px 16px;border:1.5px solid var(--line-2);border-radius:10px">
        <button class="btn btn-primary" type="submit">Track ${I.arrow}</button>
      </form>
      ${orders.length ? `<div style="margin-top:16px;font-size:13px;color:var(--muted)">Your recent orders: ${orders.slice().reverse().map(o => `<a onclick="BM.fillTrack('${o.id}')" style="color:var(--blue);font-weight:700;cursor:pointer;margin-right:10px">${o.id}</a>`).join('')}</div>` : ''}
    </div>
    <div id="trackResult"></div>`;
  if (pre) doTrackId(pre);
  else if (orders.length) doTrackId(orders[orders.length - 1].id);
}
function doTrackId(id) {
  const o = Orders.get(id);
  const res = $('#trackResult');
  if (!o) { res.innerHTML = `<div class="order-box empty">${I.box}<h3>Order not found</h3><p>We couldn’t find <b>${esc(id)}</b>. Check the number, or it may still be syncing.</p></div>`; return; }
  const st = orderStatus(o);
  res.innerHTML = `<div class="order-box">
    <div class="order-hd">
      <div><div style="font-size:12px;color:var(--muted);font-weight:700;text-transform:uppercase;letter-spacing:.08em">Order</div><div class="order-num">${o.id}</div><div style="font-size:12.5px;color:var(--muted);margin-top:4px">Placed ${fmtDate(new Date(o.createdAt))}</div></div>
      <div class="order-status-pill">${st.current.label}</div>
    </div>
    <div class="track-timeline">
      ${st.steps.map(s => `<div class="track-step ${s.state}">
        <div class="ts-dot">${s.state === 'done' ? I.check : s.icon}</div>
        <div class="ts-body"><h4>${s.label}</h4><p>${s.desc}</p>${s.state !== 'pending' ? `<p style="color:var(--ink);font-weight:600;margin-top:2px">${fmtDate(s.at)}</p>` : `<p>Estimated ${fmtDate(s.at)}</p>`}</div>
      </div>`).join('')}
    </div>
    <div style="margin-top:26px;border-top:1px solid var(--line);padding-top:20px">
      <h4 style="margin-bottom:14px">Items (${o.items.length})</h4>
      ${o.items.map(i => `<div class="mini-item"><div class="mi-img"><img src="${link(i.img)}"><span class="mi-q">${i.qty}</span></div><div style="flex:1"><div style="font-size:13px;font-weight:600;color:var(--ink)">${esc(cleanTitle(i.title))}</div><div style="font-size:12px;color:var(--muted)">${esc(i.brand)}</div></div><div style="font-weight:700">${money(i.price * i.qty)}</div></div>`).join('')}
      <div class="summary-row total" style="margin-top:14px"><span>Total</span><span>${money(o.total)}</span></div>
    </div>
    <div style="margin-top:18px;text-align:center"><button class="btn btn-outline" onclick="BM.openChat()">${I.chat} Ask Luna about this order</button></div>
  </div>`;
}

async function initConfirm() {
  const id = param('id');
  const o = Orders.get(id) || Orders.latest();
  const wrap = $('#confirmPage');
  if (!o) { wrap.innerHTML = `<div class="empty">${I.box}<h3>No order found</h3><a href="${link('shop.html')}" class="btn btn-primary" style="margin-top:16px">Shop Now</a></div>`; return; }
  wrap.innerHTML = `
    <div style="text-align:center;max-width:560px;margin:0 auto 34px">
      <div style="width:76px;height:76px;border-radius:50%;background:var(--ok);color:#fff;display:flex;align-items:center;justify-content:center;margin:0 auto 20px;box-shadow:0 12px 30px rgba(47,158,111,.4)"><span style="width:38px;height:38px">${I.check}</span></div>
      <h1 style="font-size:32px;margin-bottom:10px">Thank you${o.customer && o.customer.fname ? ', ' + esc(o.customer.fname) : ''}! 🌙</h1>
      <p style="color:var(--body);font-size:16px">Your order <b>${o.id}</b> is confirmed and synced to our Shopify store. A confirmation email is on its way to <b>${esc(o.customer ? o.customer.email : '')}</b>.</p>
    </div>
    <div id="trackResult"></div>
    <div style="text-align:center;margin-top:26px;display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
      <a href="${link('track.html?id=' + o.id)}" class="btn btn-primary">${I.truck} Track this order</a>
      <a href="${link('shop.html')}" class="btn btn-outline">Continue Shopping</a>
    </div>`;
  renderConfirmTimeline(o);
}
function renderConfirmTimeline(o) {
  const st = orderStatus(o);
  $('#trackResult').innerHTML = `<div class="order-box"><div class="order-hd"><div><div style="font-size:12px;color:var(--muted);font-weight:700;text-transform:uppercase;letter-spacing:.08em">Order</div><div class="order-num">${o.id}</div></div><div class="order-status-pill">${st.current.label}</div></div>
    <div class="track-timeline">${st.steps.map(s => `<div class="track-step ${s.state}"><div class="ts-dot">${s.state === 'done' ? I.check : s.icon}</div><div class="ts-body"><h4>${s.label}</h4><p>${s.desc}</p></div></div>`).join('')}</div></div>`;
}

/* ================================================================
   Public API (BM.*)
   ================================================================ */
window.BM = {
  quickAdd(handle, btn) { Cart.add(handle, null, 1); if (btn) { btn.classList.add('added'); btn.innerHTML = I.check; setTimeout(() => { btn.classList.remove('added'); btn.innerHTML = I.plus; }, 1200); } },
  openCart() { $('#cartDrawer').classList.add('open'); $('#overlay').classList.add('open'); document.body.style.overflow = 'hidden'; renderDrawer(); },
  closeCart() { $('#cartDrawer').classList.remove('open'); $('#overlay').classList.remove('open'); document.body.style.overflow = ''; },
  closeAll() { this.closeCart(); const f = $('#shopFilters')?.closest('.filters'); if (f) f.classList.remove('open'); },
  qty(key, d) { const it = Cart.items.find(i => i.key === key); if (it) Cart.setQty(key, it.qty + d); renderDrawer(); renderCartPage(); },
  removeItem(key) { Cart.remove(key); renderDrawer(); renderCartPage(); },
  wish(btn, h) { Wish.toggle(h); btn.classList.toggle('on'); toast(Wish.has(h) ? I.heart + ' Added to wishlist' : 'Removed from wishlist'); },
  doSearch(e) { e.preventDefault(); const v = $('#navSearch').value.trim(); location.href = link('shop.html') + (v ? '?q=' + encodeURIComponent(v) : ''); return false; },
  filter(kind, val, on) {
    const set = kind === 'brand' ? shopState.brands : shopState.types;
    on ? set.add(val) : set.delete(val); shopState.page = 1;
    buildShopFilters(); renderShop();
  },
  priceFilter(max) { shopState.max = max; shopState.page = 1; renderShop(); },
  clearFilters() { shopState.brands.clear(); shopState.types.clear(); shopState.max = null; shopState.q = ''; shopState.page = 1; buildShopFilters(); renderShop(); },
  clearSearch() { shopState.q = ''; renderShop(); },
  setSort(v) { shopState.sort = v; renderShop(); },
  loadMore() { shopState.page++; renderShop(); },
  toggleFilters() { $('.filters').classList.toggle('open'); $('#overlay').classList.toggle('open'); },
  pdpImg(i) { pdpState.img = i; $('#pdpMain').src = link(pdpState.product.images[i]); $$('.pdp-thumb').forEach((t, x) => t.classList.toggle('active', x === i)); },
  pickVariant(i, btn) { pdpState.variant = pdpState.product.variants[i]; $$('.variant-opt').forEach(b => b.classList.remove('active')); btn.classList.add('active'); const p = pdpState.product; const v = pdpState.variant; $('#pdpPrice').textContent = money(v.price); },
  pdpQty(d) { const el = $('#pdpQty'); el.value = Math.max(1, (+el.value || 1) + d); },
  pdpAdd(buyNow) { Cart.add(pdpState.product.handle, pdpState.variant.id, +$('#pdpQty').value || 1); buyNow ? location.href = link('checkout.html') : this.openCart(); },
  applyCoupon() {
    const inp = $('#couponInput'); const code = (inp ? inp.value : '').trim().toUpperCase();
    if (COUPONS[code]) {
      localStorage.setItem(KEY_COUPON, code);
      toast(I.check + ` Code ${code} applied — ${Math.round(COUPONS[code] * 100)}% off!`);
    } else {
      localStorage.removeItem(KEY_COUPON);
      toast('Invalid or expired code');
    }
    renderCartPage(); renderDrawer();
  },
  doMobileSearch(e) { e.preventDefault(); const v = $('#mobileSearch').value.trim(); this.toggleMobile(false); location.href = link('shop.html') + (v ? '?q=' + encodeURIComponent(v) : ''); return false; },
  placeOrder(e) {
    e.preventDefault();
    const f = e.target; const d = Object.fromEntries(new FormData(f).entries());
    const o = Orders.create(d);
    Cart.clear();
    localStorage.removeItem(KEY_COUPON);
    location.href = link('order-confirmation.html?id=' + o.id);
    return false;
  },
  doTrack(e) { e.preventDefault(); doTrackId($('#trackInput').value); return false; },
  fillTrack(id) { $('#trackInput').value = id; doTrackId(id); },
  newsletter(e) { e.preventDefault(); e.target.reset(); toast(I.check + ' You’re in! Welcome to the circle 🌙'); return false; },
  toggleMobile(on) { $('#mobileMenu').classList.toggle('open', on); },
  // chatbot
  toggleChat() { const p = $('#chatPanel'), f = $('#chatFab'); const open = p.classList.toggle('open'); f.classList.toggle('open', open); if (open) { $('#chatDot').style.display = 'none'; chatGreet(); $('#chatInput').focus(); } },
  openChat() { const p = $('#chatPanel'); if (!p.classList.contains('open')) this.toggleChat(); },
  chatSend(e) { e.preventDefault(); const inp = $('#chatInput'); const v = inp.value.trim(); if (!v) return false; userSay(v); inp.value = ''; chatHandle(v); return false; },
  chatQuick(q) { userSay(q); chatHandle(q); }
};

/* ---------------- Shared helpers ---------------- */
function fill(sel, html) { const el = $(sel); if (el) el.innerHTML = html; }
function syncChrome() {
  const c = Cart.count();
  const badge = $('#cartCount'); if (badge) { badge.textContent = c; badge.classList.toggle('show', c > 0); }
  const dc = $('#drawerCount'); if (dc) dc.textContent = c;
}
let toastTimer;
function toast(html) {
  const wrap = $('#toastWrap'); if (!wrap) return;
  const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = html;
  wrap.appendChild(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 300); }, 2200);
}
function revealOnScroll() {
  const els = $$('.reveal');
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  const io = new IntersectionObserver(ent => ent.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  els.forEach(e => io.observe(e));
}

/* ---------------- Boot ---------------- */
document.addEventListener('DOMContentLoaded', async () => {
  renderHeader(); renderChrome(); renderFooter();
  syncChrome();
  try { await loadData(); } catch (e) { console.error('Data load failed', e); }
  const page = document.body.dataset.page;
  const inits = { home: initHome, shop: initShop, collections: initCollections, collection: initCollection, brands: initBrands, brand: initBrand, product: initProduct, cart: initCartPage, checkout: initCheckout, track: initTrack, confirm: initConfirm };
  if (inits[page]) { try { await inits[page](); } catch (e) { console.error('Page init failed', page, e); } }
  revealOnScroll();
});

})();
