/* Kaumudi e-paper viewer.
   One page image at a time, big Previous / Next page buttons,
   a Pages grid of thumbnails, tap-to-zoom on the page image.
   Language toggle translates ALL UI text (header, date, buttons, counter,
   hint, grid title, page names, footer). Default is Malayalam.
   No external links anywhere on the site. */
(function () {
  var LANG_KEY = "kk-lang";
  var EN_MONTHS = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"];

  var data = null;
  var current = 0;
  var lang = "ml";
  try { lang = localStorage.getItem(LANG_KEY) || "ml"; } catch (e) {}

  var viewer = document.getElementById("viewer");
  var gridView = document.getElementById("grid");
  var pageTitle = document.getElementById("pageTitle");
  var pageWrap = document.getElementById("pageWrap");
  var pageImg = document.getElementById("pageImg");
  var counter = document.getElementById("counter");
  var prevBtn = document.getElementById("prevBtn");
  var nextBtn = document.getElementById("nextBtn");
  var pagesBtn = document.getElementById("pagesBtn");
  var backBtn = document.getElementById("backBtn");
  var langBtn = document.getElementById("langBtn");
  var editionDate = document.getElementById("editionDate");
  var thumbGrid = document.getElementById("thumbGrid");

  function t(ml, en) { return lang === "en" ? en : ml; }

  // "FRONT PAGE" -> "Front Page" (pages.json stores English names in caps).
  function titleCase(s) {
    return s.toLowerCase().replace(/(^|\s)\S/g, function (c) { return c.toUpperCase(); });
  }

  // Edition date: Malayalam string from pages.json, or "5 December 2026".
  function renderDate() {
    if (!data) return;
    if (lang === "en") {
      var parts = data.edition_date.split("-");
      var y = parseInt(parts[0], 10), m = parseInt(parts[1], 10), d = parseInt(parts[2], 10);
      editionDate.textContent = d + " " + EN_MONTHS[m - 1] + " " + y;
    } else {
      editionDate.textContent = data.edition_date_ml;
    }
  }

  function applyLang() {
    document.documentElement.lang = lang === "en" ? "en" : "ml";
    document.querySelectorAll("[data-ml]").forEach(function (el) {
      var v = el.getAttribute(lang === "en" ? "data-en" : "data-ml");
      if (v !== null) el.textContent = v;
    });
    // Small discreet toggle: shows the language you can switch TO.
    langBtn.textContent = lang === "en" ? "മല" : "EN";
    renderDate();
    renderCounter();
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
  }

  function pageName(p) { return lang === "en" ? titleCase(p.name_en) : p.name_ml; }

  function renderCounter() {
    if (!data) return;
    counter.textContent = lang === "en"
      ? "Page " + (current + 1) + " of " + data.pages.length
      : "പേജ് " + (current + 1) + " / " + data.pages.length;
  }

  function showPage(i) {
    if (!data) return;
    current = Math.max(0, Math.min(i, data.pages.length - 1));
    var p = data.pages[current];
    pageWrap.classList.remove("zoomed");
    pageImg.setAttribute("src", p.image);
    pageImg.setAttribute("alt", pageName(p));
    pageTitle.textContent = pageName(p);
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === data.pages.length - 1;
    renderCounter();
    gridView.hidden = true;
    viewer.hidden = false;
    window.scrollTo(0, 0);
    // Preload the next page so Next feels instant.
    if (current + 1 < data.pages.length) {
      var pre = new Image();
      pre.src = data.pages[current + 1].image;
    }
  }

  function showGrid() {
    viewer.hidden = true;
    gridView.hidden = false;
    window.scrollTo(0, 0);
  }

  function buildGrid() {
    thumbGrid.innerHTML = "";
    data.pages.forEach(function (p, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "thumb";
      var img = document.createElement("img");
      img.src = p.thumb;
      img.alt = pageName(p);
      img.loading = "lazy";
      img.setAttribute("referrerpolicy", "no-referrer");
      var name = document.createElement("div");
      name.className = "thumb-name";
      name.textContent = pageName(p);
      var num = document.createElement("div");
      num.className = "thumb-num";
      num.textContent = t("പേജ് ", "Page ") + p.num;
      b.appendChild(img);
      b.appendChild(name);
      b.appendChild(num);
      b.addEventListener("click", function () { showPage(i); });
      thumbGrid.appendChild(b);
    });
  }

  prevBtn.addEventListener("click", function () { showPage(current - 1); });
  nextBtn.addEventListener("click", function () { showPage(current + 1); });
  pagesBtn.addEventListener("click", showGrid);
  backBtn.addEventListener("click", function () { showPage(current); });
  langBtn.addEventListener("click", function () {
    lang = lang === "ml" ? "en" : "ml";
    applyLang();
    if (data) {
      pageTitle.textContent = pageName(data.pages[current]);
      buildGrid();
    }
  });
  // Tap the page image to toggle a zoomed view (pinch-zoom also works).
  pageImg.addEventListener("click", function () {
    pageWrap.classList.toggle("zoomed");
  });

  fetch("./pages.json").then(function (r) { return r.json(); }).then(function (d) {
    data = d;
    buildGrid();
    applyLang();
    showPage(0);
  }).catch(function () {
    pageTitle.textContent = t("പേജുകൾ ലോഡ് ചെയ്യാൻ കഴിഞ്ഞില്ല", "Pages could not be loaded");
  });
})();
