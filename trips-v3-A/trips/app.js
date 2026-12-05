/* Trips v3 — photos only, scrapbook collage.
   Shuffle on load + Shuffle pill. Lightbox. No hero, no footer, no text
   beyond the top bar and the scrapbook place-name tiles.
   Scrapbook tiles: place names interspersed in the masonry on the home
   page only, ~1 per 8-10 photos, each place at most once per shuffle.
   Tapping one filters to that place. */
const THEME_KEY = 'r2-theme';
function applyTheme() {
  document.documentElement.dataset.theme =
    localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark';
  const btn = document.querySelector('[data-theme-toggle]');
  if (btn) btn.setAttribute('aria-label',
    document.documentElement.dataset.theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
}
function toggleTheme() {
  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  localStorage.setItem(THEME_KEY, next);
  applyTheme();
}
function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const RATIO_POOL = [['9x16', 0.30], ['3x4', 0.22], ['1x1', 0.22], ['4x5', 0.16], ['16x9', 0.10]];
function pickRatio() {
  let r = Math.random(), acc = 0;
  for (const [name, w] of RATIO_POOL) { acc += w; if (r <= acc) return name; }
  return '3x4';
}
function esc(s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }

let DATA = null, activePlace = null, shown = [];
const PAGE_PLACE = document.body.dataset.place || null;

/* Six quiet font treatments, rotated per tile. No bright colours. */
const SCRAP_FONTS = ['scrap-a', 'scrap-b', 'scrap-c', 'scrap-d', 'scrap-e', 'scrap-f'];
const SCRAP_INKS = ['ink-champagne', 'ink-teal', 'ink-pale', 'ink-muted'];

function scrapTileHTML(place, i) {
  const font = SCRAP_FONTS[(i + Math.floor(Math.random() * SCRAP_FONTS.length)) % SCRAP_FONTS.length];
  const ink = SCRAP_INKS[Math.floor(Math.random() * SCRAP_INKS.length)];
  const blob = Math.random() < 0.5 ? ' blob' : '';
  const blobTone = blob ? (Math.random() < 0.5 ? ' blob-frost' : ' blob-champagne') : '';
  const rot = (Math.random() * 8 - 4).toFixed(1);
  /* Long names get smaller type so they stay scrapbook-sized, not banner-sized. */
  const long = place.name.length > 22;
  const size = long
    ? (18 + Math.random() * 4).toFixed(1)
    : (22 + Math.random() * 12).toFixed(1);
  return `<div class="scrap ${font} ${ink}${blob}${blobTone}" data-place="${esc(place.slug)}" ` +
    `style="font-size:${size}px;--rot:${rot}deg" role="button" tabindex="0" ` +
    `aria-label="${esc(place.name)} — show only this place">${esc(place.name)}</div>`;
}

function tileHTML(it) {
  const ratio = pickRatio();
  const c = it.crops[ratio];
  return `<figure class="tile" data-id="${esc(it.id)}"><picture>` +
    `<source type="image/webp" srcset="${esc(c.webp)}">` +
    `<img src="${esc(c.jpg)}" alt="${esc(it.place_name)}" loading="lazy" width="${c.w}" height="${c.h}"></picture></figure>`;
}

function render() {
  const grid = document.getElementById('masonry');
  let list = DATA.items.slice();
  if (PAGE_PLACE) list = list.filter(i => i.place === PAGE_PLACE);
  else if (activePlace) list = list.filter(i => i.place === activePlace);
  shuffle(list);
  shown = list;
  let html = list.map(tileHTML);
  /* Home, unfiltered only: intersperse ~12 scrapbook place-name tiles. */
  if (!PAGE_PLACE && !activePlace) {
    const places = shuffle(DATA.places.slice()).slice(0, 12);
    places.forEach((place, k) => {
      /* Roughly one text tile per 8-10 photos, at a random spot. */
      const pos = Math.min(html.length, Math.floor((k + 1) * (html.length / 13) + Math.random() * 5));
      html.splice(pos, 0, scrapTileHTML(place, k));
    });
  }
  grid.innerHTML = html.join('');
}

function setPlace(slug) {
  if (PAGE_PLACE) { /* on a place page, a scrap tile navigates */
    location.href = slug ? `./${slug}/` : '../';
    return;
  }
  activePlace = slug || null;
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* lightbox — photo only */
let lbIndex = 0;
function openLightbox(id) {
  const idx = shown.findIndex(i => i.id === id);
  if (idx < 0) return;
  lbIndex = idx;
  showLb();
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function showLb() {
  const it = shown[lbIndex];
  const c = it.crops['9x16'];
  const img = document.getElementById('lb-img');
  img.src = c.jpg;
  img.alt = it.place_name;
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}
function stepLb(d) {
  lbIndex = (lbIndex + d + shown.length) % shown.length;
  showLb();
}

async function init() {
  applyTheme();
  document.querySelectorAll('[data-theme-toggle]').forEach(b => b.addEventListener('click', toggleTheme));
  const res = await fetch(DATA_URL);
  DATA = await res.json();
  render();
  const sh = document.getElementById('shuffle');
  if (sh) sh.addEventListener('click', render);
  document.getElementById('masonry').addEventListener('click', e => {
    const s = e.target.closest('.scrap');
    if (s) { setPlace(s.dataset.place || null); return; }
    const t = e.target.closest('.tile');
    if (t) openLightbox(t.dataset.id);
  });
  document.getElementById('masonry').addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('scrap')) {
      e.preventDefault();
      setPlace(e.target.dataset.place || null);
    }
  });
  document.getElementById('lightbox').addEventListener('click', e => {
    if (e.target.id === 'lightbox' || e.target.id === 'lb-close') closeLightbox();
    if (e.target.id === 'lb-prev') { e.stopPropagation(); stepLb(-1); }
    if (e.target.id === 'lb-next') { e.stopPropagation(); stepLb(1); }
  });
  document.addEventListener('keydown', e => {
    if (!document.getElementById('lightbox').classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLb(-1);
    if (e.key === 'ArrowRight') stepLb(1);
  });
}
document.addEventListener('DOMContentLoaded', init);
