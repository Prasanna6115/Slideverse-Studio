(function () {
  "use strict";
  const templates = Array.isArray(window.SLIDEVERSE_TEMPLATES) ? window.SLIDEVERSE_TEMPLATES : [];
  const grid = document.getElementById("templateGrid");
  const empty = document.getElementById("catalogEmpty");
  const search = document.getElementById("templateSearch");
  const category = document.getElementById("categoryFilter");
  const count = document.getElementById("catalogCount");
  const filters = Array.from(document.querySelectorAll("[data-access]"));
  let selectedAccess = "all";
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function card(item, index) {
    const paid = item.access === "paid";
    const action = paid
      ? '<span class="template-unavailable" aria-disabled="true">Premium access coming soon</span>'
      : '<a class="button button-primary template-action" href="' + esc(item.file) + '" download>Download PowerPoint <span aria-hidden="true">↓</span></a>';
    const price = paid && item.price ? '<span class="template-price">₹' + esc(item.price) + '</span>' : "";
    const slides = Array.isArray(item.thumbnails) ? item.thumbnails : [];
    const thumbnail = slides.length
      ? '<button class="template-mini-preview" type="button" data-preview="' + esc(item.id) + '" aria-label="Preview ' + esc(item.title) + '">' +
          '<img class="template-mini-slide" src="' + esc(slides[0]) + '" alt="Slide 1 of ' + esc(item.title) + '" loading="lazy">' +
          '<span class="mini-preview-hint">Click to preview <span aria-hidden="true">↗</span></span>' +
          '<span class="mini-slide-count">' + slides.length + ' slides</span></button>'
      : '<button class="template-mini-preview template-mini-placeholder" type="button" data-preview="' + esc(item.id) + '"><span class="art-monogram">' + esc((item.category || "S").slice(0,1).toUpperCase()) + '</span><span class="mini-preview-hint">Click to preview ↗</span></button>';
    return '<article class="template-card" data-template-id="' + esc(item.id) + '">' +
      thumbnail +
      '<div class="template-card-body">' +
        '<div class="template-meta"><span class="category-tag">' + esc(item.category) + '</span><span class="access-tag access-' + (paid ? 'paid' : 'free') + '">' + (paid ? 'Premium' : 'Free') + '</span></div>' +
        '<h3>' + esc(item.title) + '</h3>' +
        '<p class="template-format">' + esc(item.format || "Presentation template") + (item.slides ? ' · ' + esc(item.slides) + ' slides' : '') + price + '</p>' +
        '<button class="button button-secondary template-action preview-trigger" type="button" data-preview="' + esc(item.id) + '">Preview presentation <span aria-hidden="true">↗</span></button>' +
        action +
      '</div></article>';
  }
  function render() {
    const q = search.value.trim().toLowerCase(), c = category.value;
    const shown = templates.filter(t => (selectedAccess === "all" || t.access === selectedAccess) &&
      (c === "all" || t.category === c) &&
      ((t.title + " " + t.category + " " + (t.format || "")).toLowerCase().includes(q)));
    grid.innerHTML = shown.map(t => card(t, templates.indexOf(t))).join("");
    empty.hidden = shown.length > 0;
    count.textContent = shown.length + (shown.length === 1 ? " template" : " templates");
    grid.querySelectorAll("[data-preview]").forEach(b => b.addEventListener("click", () => openPreview(b.dataset.preview)));
    grid.querySelectorAll(".template-mini-preview").forEach(button => {
      const item = templates.find(t => t.id === button.dataset.preview);
      const img = button.querySelector(".template-mini-slide");
      if (!item || !img || !Array.isArray(item.thumbnails) || item.thumbnails.length < 2) return;
      let slide = 0, timer = null;
      const stop = () => { if (timer) { clearInterval(timer); timer = null; } };
      const advance = () => { slide = (slide + 1) % item.thumbnails.length; img.src = item.thumbnails[slide]; img.alt = "Slide " + (slide + 1) + " of " + item.title; };
      const start = () => { stop(); timer = setInterval(advance, 1800); };
      start();
      button.addEventListener("mouseenter", stop);
      button.addEventListener("mouseleave", start);
      button.addEventListener("focus", stop);
      button.addEventListener("blur", start);
    });
  }
  function refreshCategories() {
    category.innerHTML = '<option value="all">All categories</option>';
    [...new Set(templates.map(t => t.category))].sort().forEach(n => {
      const o = document.createElement("option"); o.value = n; o.textContent = n; category.appendChild(o);
    });
  }

  // Preview the original .pptx file using Microsoft's online PowerPoint viewer.
  const modal = document.createElement("div");
  modal.className = "slide-preview-modal";
  modal.hidden = true;
  modal.innerHTML = '<div class="slide-preview-backdrop" data-close></div>' +
    '<section class="slide-preview-dialog pptx-preview-dialog" role="dialog" aria-modal="true" aria-label="PowerPoint presentation preview">' +
    '<header><div><p class="eyebrow">SLIDEVERSE · LIVE PRESENTATION PREVIEW</p><h2 class="preview-title"></h2><p class="preview-help">The original PowerPoint file is being opened in the online viewer.</p></div>' +
    '<button class="preview-close" type="button" aria-label="Close preview">×</button></header>' +
    '<div class="pptx-viewer-wrap"><div class="pptx-loading">Loading PowerPoint preview…</div><iframe class="pptx-viewer" title="PowerPoint presentation preview" allowfullscreen></iframe></div>' +
    '<p class="preview-fallback">If the preview does not load, <a class="pptx-open-link" target="_blank" rel="noopener">open the PowerPoint file in a new tab</a>.</p>' +
    '</section>';
  document.body.appendChild(modal);
  function openPreview(id) {
    const item = templates.find(t => t.id === id);
    if (!item) return;
    const fileUrl = new URL(item.file, document.baseURI).href;
    const viewerUrl = "https://view.officeapps.live.com/op/embed.aspx?src=" + encodeURIComponent(fileUrl);
    modal.querySelector(".preview-title").textContent = item.title;
    modal.querySelector(".pptx-open-link").href = fileUrl;
    const frame = modal.querySelector(".pptx-viewer");
    frame.src = viewerUrl;
    modal.hidden = false;
    document.body.classList.add("preview-open");
  }
  function closePreview() {
    modal.hidden = true;
    modal.querySelector(".pptx-viewer").src = "about:blank";
    document.body.classList.remove("preview-open");
  }
  modal.querySelector(".preview-close").addEventListener("click", closePreview);
  modal.querySelector("[data-close]").addEventListener("click", closePreview);
  document.addEventListener("keydown", e => { if (!modal.hidden && e.key === "Escape") closePreview(); });

  filters.forEach(b => b.addEventListener("click", () => {
    selectedAccess = b.dataset.access;
    filters.forEach(x => { const active = x === b; x.classList.toggle("is-active", active); x.setAttribute("aria-pressed", String(active)); });
    render();
  }));
  search.addEventListener("input", render);
  category.addEventListener("change", render);
  const toggle = document.getElementById("menuToggle"), links = document.getElementById("navLinks");
  function setMenu(open) { links.classList.toggle("open", open); document.body.classList.toggle("menu-open", open); toggle.setAttribute("aria-expanded", String(open)); toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation"); }
  toggle.addEventListener("click", () => setMenu(!links.classList.contains("open")));
  links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
  window.addEventListener("resize", () => { if (innerWidth > 900) setMenu(false); });
  window.addEventListener("scroll", () => document.getElementById("siteHeader").classList.toggle("scrolled", scrollY > 20), { passive: true });
  document.getElementById("year").textContent = String(new Date().getFullYear());
  refreshCategories(); render();
}());