/* Trips v4 — photos only, short square grid.
   Home: 9 square photos (3x3), one fancy caption under each.
   Click a home photo -> its place page. Place pages: that place's
   photos only, click -> lightbox. Shuffle pill shows a small
   Apple-style orbiting-thumbnails animation, then a new random 9.
   No hero, no footer, no text beyond the top bar and the captions. */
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
function esc(s) { return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }

let DATA = null, shown = [];
const PAGE_PLACE = document.body.dataset.place || null;

/* One fancy caption style per place, fixed by slug so a place keeps
   its font. Six serif/sans treatments, four muted R2 inks. Straight
   text only — straight text only. */
const CAP_FONTS = ['cap-a', 'cap-b', 'cap-c', 'cap-d', 'cap-e', 'cap-f'];
const CAP_INKS = ['ink-champagne', 'ink-teal', 'ink-pale', 'ink-muted'];
function placeStyle(slug) {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  return CAP_FONTS[h % CAP_FONTS.length] + ' ' + CAP_INKS[(h >> 3) % CAP_INKS.length];
}

/* Sideways photos carry "rot": -90 in data.json; rotate the image
   back upright. Tiles are square 1:1, so a 90-degree turn keeps
   the tile square and the grid intact. */
function rotStyle(it) {
  return it.rot ? ` style="transform:rotate(${it.rot}deg)"` : '';
}

function tileHTML(it, i) {
  const c = it.crops['1x1'];
  const inner =
    `<span class="ph"><img src="${esc(c.jpg)}" alt="${esc(it.place_name)}" loading="lazy" width="${c.w}" height="${c.h}"${rotStyle(it)}></span>` +
    `<span class="cap ${placeStyle(it.place)}">${esc(it.place_name)}</span>`;
  if (PAGE_PLACE) {
    return `<figure class="tile" data-id="${esc(it.id)}" style="--d:${(i * 45).toFixed(0)}ms">${inner}</figure>`;
  }
  return `<figure class="tile" style="--d:${(i * 45).toFixed(0)}ms"><a class="tile-link" href="./${esc(it.place)}/" aria-label="${esc(it.place_name)}">${inner}</a></figure>`;
}

function pickNine() {
  return shuffle(DATA.items.slice()).slice(0, 9);
}

function render(list) {
  const grid = document.getElementById('masonry');
  shown = list;
  grid.innerHTML = list.map(tileHTML).join('');
}

/* Shuffle: a small quiet overlay — a ring of ~12 tiny thumbnails
   orbiting in the centre, popping in one by one — then the new
   grid fades in with a slight stagger. ~900ms total. */
function shuffleWithAnimation() {
  const veil = document.getElementById('shuffle-veil');
  const ring = document.getElementById('shuffle-ring');
  if (!veil || !ring || !DATA) { renderHomeOrPlace(); return; }
  const thumbs = shuffle(DATA.items.slice()).slice(0, 12);
  ring.innerHTML = thumbs.map((it, i) => {
    const angle = (i * 360 / thumbs.length).toFixed(1);
    const c = it.crops['1x1'];
    return `<img src="${esc(c.jpg)}" alt="" style="--a:${angle}deg;--d:${(i * 55).toFixed(0)}ms"${rotStyle(it)}>`;
  }).join('');
  veil.classList.add('show');
  document.body.style.overflow = 'hidden';
  setTimeout(() => {
    renderHomeOrPlace();
    veil.classList.remove('show');
    document.body.style.overflow = '';
  }, 950);
}

function renderHomeOrPlace() {
  let list;
  if (PAGE_PLACE) {
    list = shuffle(DATA.items.filter(i => i.place === PAGE_PLACE));
  } else {
    list = pickNine();
  }
  render(list);
  window.scrollTo(0, 0);
}

/* lightbox — place pages only, photo only */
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
  img.style.transform = it.rot ? `rotate(${it.rot}deg)` : '';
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
  renderHomeOrPlace();
  const sh = document.getElementById('shuffle');
  if (sh) sh.addEventListener('click', shuffleWithAnimation);
  document.getElementById('masonry').addEventListener('click', e => {
    if (!PAGE_PLACE) return; /* home: tiles are links to place pages */
    const t = e.target.closest('.tile');
    if (t) openLightbox(t.dataset.id);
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
