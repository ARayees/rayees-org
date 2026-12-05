/* Kaumudi — text size + Malayalam/English navigation toggle only.
   Article headlines, summaries and body text always stay in Malayalam.
   Tapping a story opens an in-page reader (no external links anywhere).
   Photos zoom in place. Big Malayalam Next/Back buttons in the reader. */
(function () {
  var LANG_KEY = "kk-lang";
  var SIZE_KEY = "kk-textsize";

  function setLang(lang) {
    document.documentElement.lang = lang === "en" ? "en" : "ml";
    document.querySelectorAll("[data-ml]").forEach(function (el) {
      var v = el.getAttribute(lang === "en" ? "data-en" : "data-ml");
      if (v !== null) el.textContent = v;
    });
    var btn = document.querySelector(".lang-toggle");
    if (btn) {
      btn.textContent = lang === "en" ? "മലയാളം" : "English";
      btn.setAttribute("data-lang", lang);
    }
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
  }

  function setSize(size) {
    document.documentElement.setAttribute("data-textsize", size);
    document.querySelectorAll(".textsize button").forEach(function (b) {
      b.classList.toggle("on", b.getAttribute("data-size") === size);
    });
    try { localStorage.setItem(SIZE_KEY, size); } catch (e) {}
  }

  var lang = "ml", size = "normal";
  try {
    lang = localStorage.getItem(LANG_KEY) || "ml";
    size = localStorage.getItem(SIZE_KEY) || "normal";
  } catch (e) {}
  setLang(lang);
  setSize(size);

  var toggle = document.querySelector(".lang-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      setLang(toggle.getAttribute("data-lang") === "ml" ? "en" : "ml");
    });
  }
  document.querySelectorAll(".textsize button").forEach(function (b) {
    b.addEventListener("click", function () {
      setSize(b.getAttribute("data-size"));
    });
  });

  /* ---- In-page reader ---- */
  var section = window.KK_SECTION || "top";
  var newsPath = window.KK_NEWS || "news.json";
  var stories = null;   // stories for this section, from news.json
  var current = -1;

  var listView = document.getElementById("list-view");
  var reader = document.getElementById("reader");
  var readerImg = document.getElementById("reader-img");
  var readerTitle = document.getElementById("reader-title");
  var readerTime = document.getElementById("reader-time");
  var readerBody = document.getElementById("reader-body");
  var prevBtn = document.getElementById("reader-prev");
  var nextBtn = document.getElementById("reader-next");
  var backBtn = document.getElementById("reader-back");
  var zoom = document.getElementById("zoom");
  var zoomImg = document.getElementById("zoom-img");
  var zoomClose = document.getElementById("zoom-close");

  function loadStories(cb) {
    if (stories !== null) { cb(); return; }
    fetch(newsPath).then(function (r) { return r.json(); }).then(function (d) {
      stories = (d.sections && d.sections[section]) || [];
      cb();
    }).catch(function () { stories = []; cb(); });
  }

  /* Fallback story data from the card itself, if news.json is unavailable. */
  function cardData(idx) {
    var card = document.querySelector('.story[data-idx="' + idx + '"]');
    if (!card) return null;
    var img = card.querySelector(".photo img");
    return {
      title: (card.querySelector("h2") || {}).textContent || "",
      summary: (card.querySelector("p") || {}).textContent || "",
      image: img ? img.getAttribute("src") : "",
      time: (card.querySelector("time") || {}).textContent || "",
      body: []
    };
  }

  function showStory(idx) {
    loadStories(function () {
      var item = (stories && stories[idx]) || cardData(idx);
      if (!item) return;
      current = idx;
      readerImg.setAttribute("src", item.image || "");
      readerTitle.textContent = item.title || "";
      readerTime.textContent = item.time || "";
      readerBody.innerHTML = "";
      var paras = (item.body && item.body.length)
        ? item.body
        : (item.summary ? [item.summary] : []);
      paras.forEach(function (p) {
        var el = document.createElement("p");
        el.textContent = p;
        readerBody.appendChild(el);
      });
      var total = stories && stories.length
        ? stories.length
        : document.querySelectorAll(".story").length;
      prevBtn.disabled = idx <= 0;
      nextBtn.disabled = idx >= total - 1;
      listView.hidden = true;
      reader.hidden = false;
      window.scrollTo(0, 0);
    });
  }

  function closeReader() {
    reader.hidden = true;
    listView.hidden = false;
    if (current >= 0) {
      var card = document.querySelector('.story[data-idx="' + current + '"]');
      if (card && card.scrollIntoView) card.scrollIntoView({ block: "nearest" });
    }
    current = -1;
  }

  document.querySelectorAll(".story").forEach(function (card) {
    var idx = parseInt(card.getAttribute("data-idx"), 10);
    card.addEventListener("click", function () { showStory(idx); });
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        showStory(idx);
      }
    });
  });

  if (prevBtn) prevBtn.addEventListener("click", function () {
    if (current > 0) showStory(current - 1);
  });
  if (nextBtn) nextBtn.addEventListener("click", function () {
    showStory(current + 1);
  });
  if (backBtn) backBtn.addEventListener("click", closeReader);

  /* ---- Photo zoom in place ---- */
  if (readerImg) readerImg.addEventListener("click", function () {
    var src = readerImg.getAttribute("src");
    if (!src) return;
    zoomImg.setAttribute("src", src);
    zoom.hidden = false;
  });
  function closeZoom() {
    zoom.hidden = true;
    zoomImg.setAttribute("src", "");
  }
  if (zoomClose) zoomClose.addEventListener("click", closeZoom);
  if (zoom) zoom.addEventListener("click", function (e) {
    if (e.target === zoom) closeZoom();
  });
})();
