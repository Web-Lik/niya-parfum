/* ============================================================================
   NIYA PARFUM — APPLICATION (Vite · Vanilla JS · CSS)
   Une page, FR par défaut, AR en RTL. Panier réel (localStorage), tiroir
   latéral, barre d'achat collante, commande WhatsApp pré-remplie.
   ========================================================================== */

import '@fontsource/cormorant-garamond/latin-300.css';
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-300-italic.css';
import '@fontsource/cormorant-garamond/latin-400-italic.css';
import '@fontsource/manrope/latin-400.css';
import '@fontsource/manrope/latin-500.css';
import '@fontsource/manrope/latin-600.css';
import '@fontsource/amiri/arabic-400.css';
import '@fontsource/amiri/arabic-700.css';
import '@fontsource/aref-ruqaa/arabic-400.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-400.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-500.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-600.css';
import './tokens.css';
import './style.css';

import { initLang, getLang, setLang, applyDir, t } from './lang.js';
import {
  BRAND,
  PRICING,
  UI,
  PRODUCTS,
  COFFRET,
  ATELIER,
  TRANSPARENCY,
  MAISON,
  JOURNAL,
  REVIEWS,
  FOOTER,
  AGENCY,
  WA,
} from './data.js';

initLang();
applyDir();

const root = document.getElementById('app');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (!reducedMotion.matches) document.documentElement.classList.add('has-motion');

const CART_KEY = 'niya-parfum-cart';
const YEAR = new Date().getFullYear();

/* ============================================================================
   OUTILS
   ========================================================================== */

function esc(value = '') {
  return String(value).replace(/[&<>"']/g, (char) => {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return map[char];
  });
}

function fmt(amount) {
  return `${amount} ${t(BRAND.currency)}`;
}

function sizeLabel(size) {
  return `${size} ${getLang() === 'ar' ? 'مل' : 'ml'}`;
}

function priceForSize(size) {
  return size === '50' ? PRICING.ml50 : PRICING.ml30;
}

function waLink(message) {
  return `https://wa.me/${BRAND.whatsappRaw}?text=${encodeURIComponent(message)}`;
}

function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
}

/* Icônes SVG inline */
const ICON = {
  bag: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 8h14l1 12H4L5 8Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
  arrow: '<svg class="icon icon--arrow" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  close: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  menu: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 8h16M4 16h16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  plus: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  minus: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
  wa: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.3-1.2A8.5 8.5 0 1 0 12 3.5Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M8.9 8.3c.2-.4.4-.4.6-.4h.4c.2 0 .4 0 .5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.5c-.1.2-.2.3 0 .6a6.6 6.6 0 0 0 2.8 2.6c.3.1.5.1.6-.1l.6-.7c.2-.2.4-.2.6-.1l1.6.8c.3.1.3.3.3.5 0 .7-.3 1.4-.8 1.8-.5.4-1.2.5-1.9.4-1.1-.2-2.8-.8-4.3-2.2-1.3-1.2-2.2-2.7-2.5-3.8-.2-.7-.1-1.6.2-2.1Z" fill="currentColor"/></svg>',
};

/* ============================================================================
   ÉTAT
   ========================================================================== */

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item) => item && typeof item === 'object')
      .map((item) => {
        if (item.id === 'coffret') {
          return { id: 'coffret', size: null, qty: Math.min(99, Math.max(1, Number(item.qty) || 1)) };
        }
        const known = PRODUCTS.some((p) => p.id === item.id);
        if (!known || (item.size !== '30' && item.size !== '50')) return null;
        return { id: item.id, size: item.size, qty: Math.min(99, Math.max(1, Number(item.qty) || 1)) };
      })
      .filter(Boolean);
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(state.cart));
  } catch {
    /* stockage indisponible */
  }
}

const state = {
  cart: loadCart(),
  sizes: Object.fromEntries(PRODUCTS.map((p) => [p.id, '30'])),
  active: PRODUCTS[0].id,
  stickyQty: 1,
  drawerOpen: false,
  menuOpen: false,
};

let lastFocus = null;
let heroIO = null;
let headerScrollHandler = null;
let endSwitch = null;
let els = {};

function lineKey(item) {
  return item.id === 'coffret' ? 'coffret' : `${item.id}:${item.size}`;
}

function resolveLine(item) {
  if (item.id === 'coffret') {
    return {
      key: 'coffret',
      id: 'coffret',
      size: null,
      qty: item.qty,
      name: t(COFFRET.name),
      sizeText: '',
      unit: PRICING.coffret,
      total: PRICING.coffret * item.qty,
    };
  }
  const product = PRODUCTS.find((p) => p.id === item.id);
  if (!product) return null;
  const unit = priceForSize(item.size);
  return {
    key: lineKey(item),
    id: product.id,
    size: item.size,
    qty: item.qty,
    name: t(product.name),
    sizeText: sizeLabel(item.size),
    unit,
    total: unit * item.qty,
  };
}

function cartLines() {
  return state.cart.map(resolveLine).filter(Boolean);
}

function cartCount() {
  return state.cart.reduce((sum, item) => sum + item.qty, 0);
}

function cartSubtotal() {
  return cartLines().reduce((sum, line) => sum + line.total, 0);
}

/* ============================================================================
   PANIER
   ========================================================================== */

function announce(message) {
  const live = root.querySelector('[data-live]');
  if (!live) return;
  live.textContent = '';
  window.setTimeout(() => {
    live.textContent = message;
  }, 60);
}

function addToCart(id, size, qty = 1) {
  const key = id === 'coffret' ? 'coffret' : `${id}:${size}`;
  const existing = state.cart.find((item) => lineKey(item) === key);
  if (existing) {
    existing.qty = Math.min(99, existing.qty + qty);
  } else {
    state.cart.push({ id, size: id === 'coffret' ? null : size, qty });
  }
  saveCart();
  updateCartUI();
  const line = resolveLine({ id, size: id === 'coffret' ? null : size, qty });
  if (line) {
    const sep = getLang() === 'ar' ? ' ' : ' ';
    announce(`${line.name}${line.sizeText ? sep + line.sizeText : ''} — ${t(UI.added)}`);
  }
}

function changeQty(key, delta, action) {
  const item = state.cart.find((entry) => lineKey(entry) === key);
  if (!item) return;
  item.qty = Math.min(99, item.qty + delta);
  if (item.qty <= 0) {
    state.cart = state.cart.filter((entry) => lineKey(entry) !== key);
  }
  saveCart();
  updateCartUI();
  // garde le focus au clavier dans le tiroir après re-rendu
  if (els.drawer) {
    const redo = els.drawer.querySelector(`[data-action="${action}"][data-key="${key}"]`);
    if (redo) redo.focus();
    else {
      const next = els.drawer.querySelector('[data-action="cart-inc"], [data-action="close-cart"]');
      if (next) next.focus();
    }
  }
}

function removeLine(key) {
  state.cart = state.cart.filter((entry) => lineKey(entry) !== key);
  saveCart();
  updateCartUI();
  if (els.drawer) {
    const next = els.drawer.querySelector('[data-action="cart-inc"], [data-action="close-cart"]');
    if (next) next.focus();
  }
}

function orderMessage() {
  const ar = getLang() === 'ar';
  const lines = cartLines();
  const head = ar ? 'مرحبًا نية بارفان،\nأرغب في طلب:' : 'Bonjour Niya Parfum,\nJe souhaite commander :';
  const rows = lines.map((line) => {
    const label = `${line.name}${line.sizeText ? ` ${line.sizeText}` : ''}`;
    return `- ${label} × ${line.qty} : ${fmt(line.total)}`;
  });
  const total = ar ? `المجموع: ${fmt(cartSubtotal())}` : `Total : ${fmt(cartSubtotal())}`;
  const tail = ar
    ? 'أرجو تأكيد التوفّر وطريقة التوصيل.'
    : 'Merci de me confirmer la disponibilité et la livraison.';
  return [head, ...rows, total, tail].join('\n');
}

function checkout() {
  if (!state.cart.length) return;
  window.open(waLink(orderMessage()), '_blank', 'noopener,noreferrer');
}

/* ============================================================================
   GABARITS HTML
   ========================================================================== */

function renderHeader() {
  const lang = getLang();
  const navItems = [
    { href: '#parfums', label: UI.navParfums, num: '01' },
    { href: '#atelier', label: UI.navAtelier, num: '03' },
    { href: '#maison', label: UI.navMaison, num: '05' },
    { href: '#journal', label: UI.navJournal, num: '06' },
  ];
  const mobileItems = [
    { href: '#parfums', label: UI.navParfums, num: '01' },
    { href: '#coffret', label: UI.navCoffret, num: '02' },
    { href: '#atelier', label: UI.navAtelier, num: '03' },
    { href: '#maison', label: UI.navMaison, num: '05' },
    { href: '#journal', label: UI.navJournal, num: '06' },
  ];

  return `
    <header class="site-header" data-header>
      <div class="container header__inner">
        <a class="brand" href="#top" dir="ltr" aria-label="${esc(t(UI.brandHome))}">
          <span class="brand__word">
            <span class="brand__name">NIYA</span>
            <span class="brand__sub">PARFUM</span>
          </span>
          <span class="brand__ar" lang="ar" aria-hidden="true">نية</span>
        </a>

        <nav class="site-nav" aria-label="${esc(t(UI.mainNav))}">
          <ul>
            ${navItems.map((item) => `<li><a href="${item.href}">${esc(t(item.label))}</a></li>`).join('')}
          </ul>
        </nav>

        <div class="header__tools">
          <div class="lang" role="group" aria-label="${esc(t(UI.langGroup))}">
            <button type="button" class="lang__btn${lang === 'fr' ? ' is-active' : ''}" data-action="lang" data-lang="fr" lang="fr" aria-pressed="${lang === 'fr'}">FR</button>
            <button type="button" class="lang__btn${lang === 'ar' ? ' is-active' : ''}" data-action="lang" data-lang="ar" lang="ar" aria-pressed="${lang === 'ar'}">AR</button>
          </div>
          <button type="button" class="cart-btn" data-action="open-cart" aria-haspopup="dialog" aria-controls="cartDrawer" aria-label="${esc(t(UI.openCart))} (${cartCount()})">
            ${ICON.bag}
            <span class="cart-btn__label">${esc(t(UI.cart))}</span>
            <span class="cart-count" data-cart-count aria-hidden="true">${cartCount()}</span>
          </button>
          <button type="button" class="menu-btn" data-action="toggle-menu" aria-expanded="false" aria-controls="mobileMenu" aria-label="${esc(t(UI.menu))}">
            ${ICON.menu}
          </button>
        </div>
      </div>
    </header>

    <div class="mobile-menu" id="mobileMenu" data-menu aria-hidden="true">
      <nav aria-label="${esc(t(UI.mainNav))}">
        <ul>
          ${mobileItems
            .map(
              (item) =>
                `<li><a class="menu-link" href="${item.href}" data-action="close-menu">${esc(t(item.label))}<span aria-hidden="true">${item.num}</span></a></li>`
            )
            .join('')}
        </ul>
      </nav>
      <div class="mobile-menu__foot">
        <a href="${BRAND.instagramUrl}" target="_blank" rel="noopener noreferrer" dir="ltr">${BRAND.instagramHandle}</a>
        <a href="${waLink(t(WA.hello))}" target="_blank" rel="noopener noreferrer" dir="ltr">WhatsApp ${BRAND.whatsappDisplay}</a>
      </div>
    </div>
  `;
}

function renderHero() {
  return `
    <section class="hero" id="hero" aria-labelledby="heroTitle">
      <div class="container hero__grid">
        <div class="hero__copy">
          <p class="label hero__label rise" style="--d:0ms">${esc(t(UI.heroLabel))}</p>
          <h1 class="hero__title rise" id="heroTitle" style="--d:90ms">${t(UI.heroTitle)}</h1>
          <p class="hero__lead rise" style="--d:180ms">${esc(t(UI.heroCopy))}</p>
          <div class="hero__actions rise" style="--d:270ms">
            <a class="btn btn--dark" href="#parfums">${esc(t(UI.heroCta1))}${ICON.arrow}</a>
            <a class="btn btn--ghost" href="#atelier">${esc(t(UI.heroCta2))}</a>
          </div>
        </div>
        <figure class="hero__media rise" style="--d:200ms">
          <div class="media media--hero">
            <img src="./images/hero-bottle.jpg" alt="${esc(t(UI.heroAlt))}" width="880" height="1184" fetchpriority="high" decoding="async" />
          </div>
          <figcaption class="hero__caption">
            <span>${esc(t(UI.heroCaption))}</span>
            <span class="hero__ar" lang="ar" dir="rtl" aria-hidden="true">نية</span>
          </figcaption>
        </figure>
      </div>
    </section>
  `;
}

function renderInterlude() {
  return `
    <section class="interlude" aria-label="Niya Parfum">
      <div class="container interlude__inner reveal">
        <p class="interlude__ar" lang="ar" dir="rtl">لكل عطر قصة</p>
        <p class="interlude__sub">${esc(t(UI.interlude))}</p>
      </div>
    </section>
  `;
}

function renderProductCard(product, index) {
  const size = state.sizes[product.id];
  const price = priceForSize(size);
  return `
    <article class="card reveal" data-product-card="${product.id}" style="--d:${index * 100}ms" aria-labelledby="product-${product.id}">
      <div class="media card__media">
        <img src="./images/${product.image}" alt="${esc(t(product.alt))}" width="${product.w}" height="${product.h}" loading="lazy" decoding="async" />
      </div>
      <div class="card__body">
        <p class="card__meta">
          <span class="card__num">${product.num}</span>
          <span class="card__sep" aria-hidden="true"></span>
          <span>${esc(t(product.place))} · ${esc(t(product.family))}</span>
        </p>
        <h3 class="card__name" id="product-${product.id}">${esc(t(product.name))}</h3>
        <p class="card__story">${esc(t(product.story))}</p>
        <dl class="notes">
          <div class="notes__row"><dt>${esc(t(UI.noteTop))}</dt><dd>${esc(t(product.notes.top))}</dd></div>
          <div class="notes__row"><dt>${esc(t(UI.noteHeart))}</dt><dd>${esc(t(product.notes.heart))}</dd></div>
          <div class="notes__row"><dt>${esc(t(UI.noteBase))}</dt><dd>${esc(t(product.notes.base))}</dd></div>
        </dl>
        <div class="card__buy">
          <div class="sizes" role="group" aria-label="${esc(t(UI.sizeAria))} — ${esc(t(product.name))}">
            ${['30', '50']
              .map(
                (option) =>
                  `<button type="button" class="size-btn${option === size ? ' is-active' : ''}" data-action="card-size" data-product="${product.id}" data-size="${option}" aria-pressed="${option === size}">${sizeLabel(option)}</button>`
              )
              .join('')}
          </div>
          <p class="card__price" data-card-price="${product.id}">${fmt(price)}</p>
        </div>
        <button type="button" class="btn btn--dark btn--block" data-action="card-add" data-product="${product.id}">
          <span>${esc(t(UI.addToCart))}</span>
          <span class="btn__price" data-card-btn-price="${product.id}">· ${fmt(price)}</span>
        </button>
      </div>
    </article>
  `;
}

function renderParfums() {
  return `
    <section class="section parfums" id="parfums" aria-labelledby="parfumsTitle">
      <div class="container">
        <header class="section-head">
          <p class="label reveal">${esc(t(UI.parfumsLabel))}</p>
          <h2 class="section-title reveal" id="parfumsTitle" style="--d:60ms">${esc(t(UI.parfumsTitle))}</h2>
          <p class="section-lead reveal" style="--d:120ms">${esc(t(UI.parfumsLead))}</p>
        </header>
        <div class="cards">
          ${PRODUCTS.map((product, index) => renderProductCard(product, index)).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderCoffret() {
  return `
    <section class="section section--band coffret" id="coffret" aria-labelledby="coffretTitle">
      <div class="container coffret__grid">
        <div class="coffret__copy">
          <p class="label reveal">${esc(t(UI.coffretLabel))}</p>
          <h2 class="section-title reveal" id="coffretTitle" style="--d:60ms">${esc(t(UI.coffretTitle))}</h2>
          <p class="section-lead reveal" style="--d:120ms">${esc(t(UI.coffretCopy))}</p>
          <button type="button" class="btn btn--dark reveal" style="--d:180ms" data-action="add-coffret">
            ${esc(t(UI.coffretCta))}${ICON.arrow}
          </button>
          <p class="fine reveal" style="--d:220ms">${esc(t(UI.coffretNote))}</p>
        </div>
        <aside class="ticket reveal" style="--d:120ms" aria-label="${esc(t(COFFRET.name))}">
          <p class="ticket__kicker">${esc(t(UI.coffretIncludes))}</p>
          <ol class="ticket__list">
            ${PRODUCTS.map(
              (product) => `
              <li>
                <span class="ticket__num">${product.num}</span>
                <span class="ticket__name">${esc(t(product.name))}</span>
                <span class="ticket__size">${sizeLabel('30')}</span>
              </li>`
            ).join('')}
          </ol>
          <div class="ticket__total">
            <p class="ticket__count">3 × ${sizeLabel('30')}</p>
            <p class="ticket__price">${fmt(PRICING.coffret)}</p>
            <p class="ticket__old">${esc(t(UI.coffretInstead))}</p>
          </div>
        </aside>
      </div>
    </section>
  `;
}

function renderAtelier() {
  return `
    <section class="section atelier" id="atelier" aria-labelledby="atelierTitle">
      <div class="container atelier__grid">
        <figure class="atelier__media reveal">
          <div class="media media--tall">
            <img src="./images/dark-smoke.jpg" alt="${esc(t(UI.atelierAlt))}" width="880" height="1184" loading="lazy" decoding="async" />
          </div>
        </figure>
        <div class="atelier__content">
          <p class="label reveal">${esc(t(UI.atelierLabel))}</p>
          <h2 class="section-title reveal" id="atelierTitle" style="--d:60ms">${esc(t(UI.atelierTitle))}</h2>
          <p class="atelier__kicker reveal" style="--d:100ms">${esc(t(UI.atelierKicker))}</p>
          <p class="atelier__copy reveal" style="--d:140ms">${esc(t(UI.atelierCopy))}</p>
          <ol class="steps">
            ${ATELIER.steps
              .map(
                (step, index) => `
              <li class="step reveal" style="--d:${index * 90}ms">
                <span class="step__num" aria-hidden="true">${step.num}</span>
                <div class="step__body">
                  <h3 class="step__title">${esc(t(step.title))}</h3>
                  <p class="step__desc">${esc(t(step.desc))}</p>
                </div>
              </li>`
              )
              .join('')}
          </ol>
          <div class="atelier__foot reveal">
            <p class="atelier__price">
              <strong>${fmt(PRICING.atelier)}</strong>
              <span>${esc(t(UI.atelierPriceNote))}</span>
            </p>
            <a class="btn btn--light" href="${waLink(t(WA.atelier))}" target="_blank" rel="noopener noreferrer">
              ${ICON.wa}<span>${esc(t(UI.atelierCta))}</span>
            </a>
          </div>
          <p class="atelier__next reveal">
            <strong>${esc(t(UI.atelierNext))}</strong><br />
            <span>${esc(t(UI.atelierBooking))}</span>
          </p>
        </div>
      </div>
    </section>
  `;
}

function renderTransparence() {
  return `
    <section class="section transparence" id="transparence" aria-labelledby="transTitle">
      <div class="container">
        <header class="section-head">
          <p class="label reveal">${esc(t(UI.transLabel))}</p>
          <h2 class="section-title reveal" id="transTitle" style="--d:60ms">${esc(t(UI.transTitle))}</h2>
        </header>
        <ol class="truth">
          ${TRANSPARENCY.map(
            (item, index) => `
            <li class="truth__row reveal" style="--d:${index * 60}ms">
              <span class="truth__num" aria-hidden="true">${item.num}</span>
              <h3 class="truth__title">${esc(t(item.title))}</h3>
              <p class="truth__desc">${esc(t(item.desc))}</p>
            </li>`
          ).join('')}
        </ol>
      </div>
    </section>
  `;
}

function renderMaison() {
  return `
    <section class="section maison" id="maison" aria-labelledby="maisonTitle">
      <div class="container maison__grid">
        <figure class="maison__media reveal">
          <div class="media media--tall">
            <img src="./images/friouato-cave.jpg" alt="${esc(t(UI.maisonAlt))}" width="880" height="1184" loading="lazy" decoding="async" />
          </div>
          <figcaption>${esc(t(UI.maisonCaption))}</figcaption>
        </figure>
        <div class="maison__copy">
          <p class="label reveal">${esc(t(UI.maisonLabel))}</p>
          <h2 class="section-title reveal" id="maisonTitle" style="--d:60ms">${esc(t(UI.maisonTitle))}</h2>
          ${MAISON.paragraphs
            .map(
              (paragraph, index) =>
                `<p class="maison__p${index === 0 ? ' maison__p--lead' : ''} reveal" style="--d:${100 + index * 60}ms">${esc(t(paragraph))}</p>`
            )
            .join('')}
          <ul class="maison__facts reveal">
            <li>
              <span class="fact__k">${esc(t(UI.founderLabel))}</span>
              <span class="fact__v">${esc(t(BRAND.founder))}</span>
            </li>
            <li>
              <span class="fact__k">Instagram</span>
              <span class="fact__v"><a href="${BRAND.instagramUrl}" target="_blank" rel="noopener noreferrer" dir="ltr">${BRAND.instagramHandle}</a> · ${esc(t(BRAND.followers))}</span>
            </li>
            <li>
              <span class="fact__k">${esc(t(UI.supportedLabel))}</span>
              <span class="fact__v" dir="ltr">${BRAND.supporters.map(esc).join(' · ')}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  `;
}

function renderJournal() {
  return `
    <section class="section section--band journal" id="journal" aria-labelledby="journalTitle">
      <div class="container">
        <header class="section-head">
          <p class="label reveal">${esc(t(UI.journalLabel))}</p>
          <h2 class="section-title reveal" id="journalTitle" style="--d:60ms">${esc(t(UI.journalTitle))}</h2>
        </header>
        <div class="guides">
          ${JOURNAL.map(
            (guide, index) => `
            <details class="guide reveal" style="--d:${index * 90}ms">
              <summary class="guide__summary">
                <span class="guide__meta">${esc(t(UI.guideMeta))}</span>
                <span class="guide__title">${esc(t(guide.title))}</span>
                <span class="guide__toggle" aria-hidden="true">${ICON.plus}</span>
              </summary>
              <div class="guide__body">
                ${guide.body.map((paragraph) => `<p>${esc(t(paragraph))}</p>`).join('')}
              </div>
            </details>`
          ).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderAvis() {
  return `
    <section class="section avis" id="avis" aria-labelledby="avisTitle">
      <div class="container">
        <header class="section-head">
          <p class="label reveal">${esc(t(UI.reviewsLabel))}</p>
          <h2 class="section-title reveal" id="avisTitle" style="--d:60ms">${esc(t(UI.reviewsTitle))}</h2>
          <p class="fine reveal" style="--d:100ms">${esc(t(UI.reviewsNote))}</p>
        </header>
        <div class="quotes">
          ${REVIEWS.map(
            (review, index) => `
            <figure class="quote reveal" style="--d:${index * 90}ms">
              <blockquote><p>« ${esc(t(review.quote))} »</p></blockquote>
              <figcaption>
                <span class="quote__name" dir="auto">${esc(t(review.name))}</span>
                <span class="quote__role">${esc(t(review.role))}</span>
              </figcaption>
            </figure>`
          ).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderFooter() {
  const year = YEAR;
  const links = [
    { href: '#parfums', label: UI.navParfums },
    { href: '#coffret', label: UI.navCoffret },
    { href: '#atelier', label: UI.navAtelier },
    { href: '#maison', label: UI.navMaison },
    { href: '#journal', label: UI.navJournal },
  ];
  return `
    <footer class="site-footer" aria-label="${esc(t(UI.footerNavLabel))}">
      <div class="container">
        <div class="footer__grid">
          <div class="footer__brand">
            <p class="footer__word" dir="ltr" aria-hidden="true">
              <span class="footer__name">NIYA</span>
              <span class="footer__sub">PARFUM</span>
            </p>
            <p class="footer__tag">${esc(t(FOOTER.tagline))}</p>
            <p class="footer__ar" lang="ar" dir="rtl" aria-hidden="true">نية</p>
          </div>
          <nav class="footer__nav" aria-label="${esc(t(UI.footerNav))}">
            <h2 class="footer__h">${esc(t(UI.footerNav))}</h2>
            <ul>
              ${links.map((link) => `<li><a href="${link.href}">${esc(t(link.label))}</a></li>`).join('')}
            </ul>
          </nav>
          <div class="footer__contact">
            <h2 class="footer__h">${esc(t(UI.footerContact))}</h2>
            <ul>
              <li>
                <span class="footer__k">WhatsApp</span>
                <a href="${waLink(t(WA.hello))}" target="_blank" rel="noopener noreferrer" dir="ltr">${BRAND.whatsappDisplay}</a>
              </li>
              <li>
                <span class="footer__k">Instagram</span>
                <a href="${BRAND.instagramUrl}" target="_blank" rel="noopener noreferrer" dir="ltr">${BRAND.instagramHandle}</a>
              </li>
              <li>
                <span class="footer__k">${esc(t(UI.footerCityLabel))}</span>
                <span>${esc(t(BRAND.city))}, ${esc(t(BRAND.country))}</span>
              </li>
            </ul>
          </div>
        </div>
        <div class="footer__bottom">
          <p class="footer__legal">© ${year} ${esc(t(FOOTER.legal))}</p>
          <div class="footer__credit">
            <img src="./images/weblik-logo.png" alt="Web Lik" width="32" height="32" loading="lazy" />
            <span>Site de démonstration</span>
          </div>
        </div>
      </div>
    </footer>
  `;
}

function renderSticky() {
  const product = PRODUCTS.find((p) => p.id === state.active) || PRODUCTS[0];
  const size = state.sizes[product.id];
  const price = priceForSize(size);
  return `
    <div class="sticky-buy" data-sticky role="region" aria-label="${esc(t(UI.stickyAria))}">
      <p class="sticky__name">
        <span class="sticky__num" data-sticky-num>${product.num}</span>
        <span data-sticky-name>${esc(t(product.name))}</span>
      </p>
      <div class="sizes sizes--sm" role="group" aria-label="${esc(t(UI.sizeAria))} — ${esc(t(product.name))}">
        ${['30', '50']
          .map(
            (option) =>
              `<button type="button" class="size-btn${option === size ? ' is-active' : ''}" data-action="sticky-size" data-size="${option}" aria-pressed="${option === size}">${sizeLabel(option)}</button>`
          )
          .join('')}
      </div>
      <div class="qty" role="group" aria-label="${esc(t(UI.qtyAria))}">
        <button type="button" class="qty__btn" data-action="sticky-qty" data-step="-1" aria-label="${esc(t(UI.qtyLess))}">${ICON.minus}</button>
        <span class="qty__val" data-sticky-qty>${state.stickyQty}</span>
        <button type="button" class="qty__btn" data-action="sticky-qty" data-step="1" aria-label="${esc(t(UI.qtyMore))}">${ICON.plus}</button>
      </div>
      <button type="button" class="btn btn--dark sticky__add" data-action="sticky-add">
        <span>${esc(t(UI.add))}</span>
        <span class="btn__price" data-sticky-price>· ${fmt(price)}</span>
      </button>
    </div>
  `;
}

/* Bouton agence Web Lik : pastille flottante indépendante, place fixe en CSS. */
function renderAgency() {
  const href = `https://wa.me/${AGENCY.whatsappRaw}?text=${encodeURIComponent(AGENCY.message)}`;
  return `
    <a class="agency" data-agency href="${href}" target="_blank" rel="noopener noreferrer">
      <span class="agency__dot" aria-hidden="true"></span>
      <span class="agency__label">${esc(t(AGENCY.label))}</span>
    </a>
  `;
}

function renderDrawer() {
  return `
    <div class="scrim" data-scrim data-action="close-cart" aria-hidden="true"></div>
    <aside class="drawer" id="cartDrawer" data-drawer role="dialog" aria-modal="true" aria-labelledby="cartTitle" aria-hidden="true">
      <header class="drawer__head">
        <h2 class="drawer__title" id="cartTitle">${esc(t(UI.cartTitle))}</h2>
        <button type="button" class="icon-btn" data-action="close-cart" aria-label="${esc(t(UI.closeCart))}">${ICON.close}</button>
      </header>
      <div class="drawer__body" data-cart-body></div>
      <footer class="drawer__foot">
        <div class="drawer__sum">
          <span>${esc(t(UI.subtotal))}</span>
          <strong data-cart-total>${fmt(cartSubtotal())}</strong>
        </div>
        <button type="button" class="btn btn--dark btn--block" data-action="checkout" data-checkout>
          <span>${esc(t(UI.checkout))}</span>${ICON.wa}
        </button>
        <p class="drawer__note">${esc(t(UI.checkoutNote))}</p>
      </footer>
    </aside>
  `;
}

function buildApp() {
  return `
    <a class="skip-link" href="#parfums">${esc(t(UI.skip))}</a>
    ${renderHeader()}
    <main id="main">
      ${renderHero()}
      ${renderInterlude()}
      ${renderParfums()}
      ${renderCoffret()}
      ${renderAtelier()}
      ${renderTransparence()}
      ${renderMaison()}
      ${renderJournal()}
      ${renderAvis()}
    </main>
    ${renderFooter()}
    ${renderSticky()}
    ${renderAgency()}
    ${renderDrawer()}
    <div class="sr-only" role="status" aria-live="polite" data-live></div>
  `;
}

/* ============================================================================
   MISES À JOUR CIBLÉES
   ========================================================================== */

function renderCartBody() {
  const lines = cartLines();
  if (!lines.length) {
    return `
      <div class="cart-empty">
        <p class="cart-empty__title">${esc(t(UI.emptyTitle))}</p>
        <p class="cart-empty__text">${esc(t(UI.emptyText))}</p>
        <button type="button" class="btn btn--ghost" data-action="browse">${esc(t(UI.browse))}</button>
      </div>`;
  }
  return `
    <ul class="cart-list">
      ${lines
        .map(
          (line) => `
        <li class="cart-item" data-line="${line.key}">
          <div class="cart-item__info">
            <p class="cart-item__name">${esc(line.name)}${line.sizeText ? ` <span class="cart-item__size" dir="ltr">${esc(line.sizeText)}</span>` : ''}</p>
            <p class="cart-item__unit">${fmt(line.unit)}</p>
            <div class="cart-item__ctrl">
              <div class="qty qty--sm" role="group" aria-label="${esc(t(UI.qtyAria))} — ${esc(line.name)}">
                <button type="button" class="qty__btn" data-action="cart-dec" data-key="${line.key}" aria-label="${esc(t(UI.qtyLessItem))} ${esc(line.name)}">${ICON.minus}</button>
                <span class="qty__val">${line.qty}</span>
                <button type="button" class="qty__btn" data-action="cart-inc" data-key="${line.key}" aria-label="${esc(t(UI.qtyMoreItem))} ${esc(line.name)}">${ICON.plus}</button>
              </div>
              <button type="button" class="text-btn" data-action="cart-remove" data-key="${line.key}" aria-label="${esc(t(UI.removeAria))} ${esc(line.name)}">${esc(t(UI.remove))}</button>
            </div>
          </div>
          <p class="cart-item__total">${fmt(line.total)}</p>
        </li>`
        )
        .join('')}
    </ul>
  `;
}

function updateCartUI() {
  const count = cartCount();
  root.querySelectorAll('[data-cart-count]').forEach((el) => {
    el.textContent = count;
  });
  root.querySelectorAll('[data-action="open-cart"]').forEach((el) => {
    el.setAttribute('aria-label', `${t(UI.openCart)} (${count})`);
  });
  if (els.cartBody) els.cartBody.innerHTML = renderCartBody();
  if (els.cartTotal) els.cartTotal.textContent = fmt(cartSubtotal());
  if (els.checkout) els.checkout.disabled = count === 0;
}

function updateSticky() {
  if (!els.sticky) return;
  const product = PRODUCTS.find((p) => p.id === state.active) || PRODUCTS[0];
  const size = state.sizes[product.id];
  const price = priceForSize(size);
  const nameEl = els.sticky.querySelector('[data-sticky-name]');
  const numEl = els.sticky.querySelector('[data-sticky-num]');
  const qtyEl = els.sticky.querySelector('[data-sticky-qty]');
  const priceEl = els.sticky.querySelector('[data-sticky-price]');
  if (nameEl) nameEl.textContent = t(product.name);
  if (numEl) numEl.textContent = product.num;
  if (qtyEl) qtyEl.textContent = state.stickyQty;
  if (priceEl) priceEl.textContent = `· ${fmt(price)}`;
  els.sticky.querySelectorAll('[data-action="sticky-size"]').forEach((btn) => {
    const on = btn.dataset.size === size;
    btn.classList.toggle('is-active', on);
    btn.setAttribute('aria-pressed', String(on));
  });
  const addBtn = els.sticky.querySelector('[data-action="sticky-add"]');
  if (addBtn) {
    addBtn.setAttribute(
      'aria-label',
      `${t(UI.add)} — ${t(product.name)} ${sizeLabel(size)} — ${fmt(price)}`
    );
  }
}

function updateCard(id) {
  const card = root.querySelector(`[data-product-card="${id}"]`);
  if (!card) return;
  const size = state.sizes[id];
  const price = priceForSize(size);
  card.querySelectorAll('[data-action="card-size"]').forEach((btn) => {
    const on = btn.dataset.size === size;
    btn.classList.toggle('is-active', on);
    btn.setAttribute('aria-pressed', String(on));
  });
  const priceEl = card.querySelector('[data-card-price]');
  if (priceEl) priceEl.textContent = fmt(price);
  const btnPrice = card.querySelector('[data-card-btn-price]');
  if (btnPrice) btnPrice.textContent = `· ${fmt(price)}`;
}

/* ============================================================================
   TIROIR PANIER & MENU MOBILE
   ========================================================================== */

function drawerFocusable() {
  if (!els.drawer) return [];
  return Array.from(
    els.drawer.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')
  ).filter((el) => el.offsetParent !== null);
}

function onDrawerKey(event) {
  if (event.key === 'Escape') {
    event.preventDefault();
    closeDrawer();
    return;
  }
  if (event.key !== 'Tab') return;
  const focusable = drawerFocusable();
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function openDrawer(opener) {
  if (!els.drawer) return;
  if (state.menuOpen) closeMenu(true);
  state.drawerOpen = true;
  lastFocus = opener || document.activeElement;
  els.drawer.classList.add('is-open');
  els.drawer.setAttribute('aria-hidden', 'false');
  els.drawer.removeAttribute('inert');
  if (els.scrim) els.scrim.classList.add('is-open');
  document.body.classList.add('drawer-open');
  document.addEventListener('keydown', onDrawerKey);
  const closeBtn = els.drawer.querySelector('.drawer__head [data-action="close-cart"]');
  window.requestAnimationFrame(() => {
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  });
}

function closeDrawer(silent = false) {
  if (!els.drawer || !state.drawerOpen) return;
  state.drawerOpen = false;
  els.drawer.classList.remove('is-open');
  els.drawer.setAttribute('aria-hidden', 'true');
  els.drawer.setAttribute('inert', '');
  if (els.scrim) els.scrim.classList.remove('is-open');
  document.body.classList.remove('drawer-open');
  document.removeEventListener('keydown', onDrawerKey);
  if (!silent && lastFocus && document.contains(lastFocus)) {
    lastFocus.focus({ preventScroll: true });
  }
}

function onMenuKey(event) {
  if (event.key === 'Escape') {
    event.preventDefault();
    closeMenu();
  }
}

function openMenu() {
  if (!els.menu || !els.menuBtn) return;
  state.menuOpen = true;
  els.menu.classList.add('is-open');
  els.menu.setAttribute('aria-hidden', 'false');
  els.menuBtn.setAttribute('aria-expanded', 'true');
  els.menuBtn.setAttribute('aria-label', t(UI.closeMenu));
  document.body.classList.add('menu-open');
  document.addEventListener('keydown', onMenuKey);
  const firstLink = els.menu.querySelector('a');
  if (firstLink) firstLink.focus({ preventScroll: true });
}

function closeMenu(silent = false) {
  if (!els.menu || !els.menuBtn || !state.menuOpen) return;
  state.menuOpen = false;
  els.menu.classList.remove('is-open');
  els.menu.setAttribute('aria-hidden', 'true');
  els.menuBtn.setAttribute('aria-expanded', 'false');
  els.menuBtn.setAttribute('aria-label', t(UI.menu));
  document.body.classList.remove('menu-open');
  document.removeEventListener('keydown', onMenuKey);
  if (!silent) els.menuBtn.focus({ preventScroll: true });
}

/* ============================================================================
   MOUVEMENT AU SCROLL
   ========================================================================== */

function initReveal(instant = false) {
  const items = root.querySelectorAll('.reveal');
  if (reducedMotion.matches || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'));
    return;
  }
  if (instant) {
    // Après un changement de langue : ce qui est à l'écran ou au-dessus reste visible.
    items.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('is-in');
    });
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.06 }
  );
  items.forEach((el) => {
    if (!el.classList.contains('is-in')) io.observe(el);
  });
}

function initHeroWatch() {
  if (heroIO) {
    heroIO.disconnect();
    heroIO = null;
  }
  if (!els.sticky) return;
  const hero = root.querySelector('#hero');
  if (!hero || !('IntersectionObserver' in window)) {
    els.sticky.classList.add('is-visible');
    return;
  }
  heroIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        els.sticky.classList.toggle('is-visible', !entry.isIntersecting);
      });
    },
    { threshold: 0 }
  );
  heroIO.observe(hero);
}

function initHeaderState() {
  if (headerScrollHandler) window.removeEventListener('scroll', headerScrollHandler);
  const header = root.querySelector('[data-header]');
  if (!header) return;
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  headerScrollHandler = onScroll;
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ============================================================================
   RENDU DE LA PAGE
   ========================================================================== */

/* Repère le bloc de contenu au bord haut de l'écran avant un changement de
   langue. On garde ce bloc précis en place, pas seulement sa section : entre
   le français et l'arabe, la hauteur des textes situés au-dessus de la lecture
   change, et une section épinglée par son haut laisse le contenu visible
   glisser de plusieurs dizaines de pixels. */
const ANCHOR_SELECTOR =
  'main h1, main h2, main h3, main p, main li, main summary, main details,' +
  ' main figure, main img, main blockquote, main figcaption, main dd,' +
  ' main .btn, main .label, main .ticket, main .fine,' +
  ' .site-footer h2, .site-footer p, .site-footer li, .site-footer .footer__word,' +
  ' .site-footer .footer__bottom';

/* Chemin stable dans #app : le contenu change de langue, pas la structure. */
function nodePath(el) {
  const parts = [];
  while (el && el !== root) {
    const parent = el.parentElement;
    if (!parent) return null;
    parts.unshift(Array.prototype.indexOf.call(parent.children, el));
    el = parent;
  }
  return parts;
}

function nodeAtPath(parts) {
  let el = root;
  for (const index of parts) {
    if (!el) return null;
    el = el.children[index];
  }
  return el || null;
}

/* Position de mise en page, sans l'animation d'apparition (translateY). */
function layoutTop(el) {
  let y = 0;
  let node = el;
  while (node) {
    y += node.offsetTop;
    node = node.offsetParent;
  }
  return y;
}

function captureScrollAnchor() {
  // Ligne de lecture : juste sous l'en-tête fixe. Ce qui est au-dessus est
  // caché par l'en-tête et ne doit pas servir de repère.
  const header = root.querySelector('[data-header]');
  const line = header ? Math.max(0, header.getBoundingClientRect().bottom) : 0;
  let over = null; // bloc visible qui traverse la ligne (le plus précis)
  let under = null; // sinon, premier bloc sous la ligne (ligne dans un vide)
  root.querySelectorAll(ANCHOR_SELECTOR).forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    // Un bloc presque entièrement caché par l'en-tête (simple liseré) ne
    // sert pas de repère : on prend le premier bloc vraiment visible.
    const visible = rect.bottom - Math.max(rect.top, line);
    if (rect.top <= line && visible >= Math.min(16, rect.height)) {
      over = el;
    } else if (!under && rect.top > line) {
      under = el;
    }
  });
  const el = over || under;
  const path = el ? nodePath(el) : null;
  if (!path) return null;
  return { path, offset: layoutTop(el) - window.scrollY };
}

function renderPage({ skipEntry = false, anchor = null } = {}) {
  closeMenu(true);
  closeDrawer(true);

  const html = document.documentElement;
  if (skipEntry) html.classList.add('entry-done', 'is-switching');

  root.innerHTML = buildApp();

  els = {
    header: root.querySelector('[data-header]'),
    menu: root.querySelector('[data-menu]'),
    menuBtn: root.querySelector('[data-action="toggle-menu"]'),
    sticky: root.querySelector('[data-sticky]'),
    drawer: root.querySelector('[data-drawer]'),
    scrim: root.querySelector('[data-scrim]'),
    cartBody: root.querySelector('[data-cart-body]'),
    cartTotal: root.querySelector('[data-cart-total]'),
    checkout: root.querySelector('[data-checkout]'),
  };

  if (els.drawer) els.drawer.setAttribute('inert', '');

  initHeaderState();
  initReveal(skipEntry);
  initHeroWatch();
  updateCartUI();
  updateSticky();

  if (skipEntry) {
    // Garde la section lue dans le même cadre pendant que le nouveau texte et
    // les polices arabes se chargent (la hauteur de la page change).
    if (endSwitch) endSwitch();
    let stopped = false;
    let rafId = 0;
    const keep = () => {
      if (stopped || !anchor) return;
      const el = nodeAtPath(anchor.path);
      if (!el) return;
      const delta = el.getBoundingClientRect().top - anchor.offset;
      if (Math.abs(delta) > 0.5) window.scrollTo({ top: Math.max(0, window.scrollY + delta), behavior: 'instant' });
    };
    const start = performance.now();
    let lastHeight = -1;
    let stableSince = start;
    // Le lecteur reprend la main dès qu'il touche à la page ; un nouveau
    // changement de langue annule les corrections du précédent.
    const onFontsDone = () => {
      stableSince = performance.now();
    };
    const stop = () => {
      if (stopped) return;
      stopped = true;
      window.cancelAnimationFrame(rafId);
      ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach((ev) => window.removeEventListener(ev, stop));
      if (document.fonts && document.fonts.removeEventListener) {
        document.fonts.removeEventListener('loadingdone', onFontsDone);
      }
      html.classList.remove('is-switching');
      if (endSwitch === stop) endSwitch = null;
    };
    endSwitch = stop;
    ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach((ev) =>
      window.addEventListener(ev, stop, { once: true, passive: true })
    );
    // Corrige la position à chaque image : la mise en page bouge plusieurs
    // fois pendant l'échange des polices. On s'arrête quand les polices sont
    // chargées, que la hauteur de page ne bouge plus et qu'un délai est passé.
    if (document.fonts && document.fonts.addEventListener) {
      document.fonts.addEventListener('loadingdone', onFontsDone);
    }
    const tick = (now) => {
      if (stopped) return;
      keep();
      const h = document.documentElement.scrollHeight;
      if (h !== lastHeight) {
        lastHeight = h;
        stableSince = now;
      }
      const fontsBusy = document.fonts && document.fonts.status === 'loading';
      const settled = !fontsBusy && document.readyState === 'complete' && now - stableSince > 250;
      if (settled || now - start > 4000) {
        stop();
        return;
      }
      rafId = window.requestAnimationFrame(tick);
    };
    keep();
    rafId = window.requestAnimationFrame(tick);
  }
}

/* ============================================================================
   ÉVÉNEMENTS (délégation)
   ========================================================================== */

document.addEventListener('click', (event) => {
  const el = event.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;

  switch (action) {
    case 'lang': {
      const next = el.dataset.lang;
      if (next !== getLang()) {
        const anchor = captureScrollAnchor();
        setLang(next);
        applyDir();
        renderPage({ skipEntry: true, anchor });
        const btn = root.querySelector(`[data-action="lang"][data-lang="${next}"]`);
        // preventScroll: garde le lecteur sur sa section malgré le scroll fluide.
        if (btn) btn.focus({ preventScroll: true });
      }
      break;
    }
    case 'toggle-menu': {
      if (state.menuOpen) closeMenu();
      else openMenu();
      break;
    }
    case 'close-menu': {
      closeMenu(true);
      break;
    }
    case 'open-cart': {
      openDrawer(el);
      break;
    }
    case 'close-cart': {
      closeDrawer();
      break;
    }
    case 'browse': {
      closeDrawer(true);
      scrollToId('parfums');
      break;
    }
    case 'card-size': {
      const { product, size } = el.dataset;
      state.sizes[product] = size;
      state.active = product;
      state.stickyQty = 1;
      updateCard(product);
      updateSticky();
      break;
    }
    case 'card-add': {
      const product = el.dataset.product;
      state.active = product;
      addToCart(product, state.sizes[product], 1);
      state.stickyQty = 1;
      updateSticky();
      openDrawer(el);
      break;
    }
    case 'sticky-size': {
      state.sizes[state.active] = el.dataset.size;
      state.stickyQty = 1;
      updateCard(state.active);
      updateSticky();
      break;
    }
    case 'sticky-qty': {
      const step = Number(el.dataset.step) || 0;
      state.stickyQty = Math.min(20, Math.max(1, state.stickyQty + step));
      updateSticky();
      break;
    }
    case 'sticky-add': {
      addToCart(state.active, state.sizes[state.active], state.stickyQty);
      state.stickyQty = 1;
      updateSticky();
      openDrawer(el);
      break;
    }
    case 'add-coffret': {
      addToCart('coffret', null, 1);
      openDrawer(el);
      break;
    }
    case 'cart-inc': {
      changeQty(el.dataset.key, 1, 'cart-inc');
      break;
    }
    case 'cart-dec': {
      changeQty(el.dataset.key, -1, 'cart-dec');
      break;
    }
    case 'cart-remove': {
      removeLine(el.dataset.key);
      break;
    }
    case 'checkout': {
      checkout();
      break;
    }
    default:
      break;
  }
});

const desktopQuery = window.matchMedia('(min-width: 960px)');
if (typeof desktopQuery.addEventListener === 'function') {
  desktopQuery.addEventListener('change', (event) => {
    if (event.matches) closeMenu(true);
  });
}

/* Démarrage */
renderPage();
