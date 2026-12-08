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

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }

  function templateCard(item, index) {
    const paid = item.access === "paid";
    const accessLabel = paid ? "Paid" : "Free";
    const action = paid
      ? (item.purchaseUrl
          ? '<a class="button button-primary template-action" href="' + escapeHtml(item.purchaseUrl) + '" target="_blank" rel="noopener">View template <span aria-hidden="true">→</span></a>'
          : '<span class="template-unavailable" aria-disabled="true">Purchase details soon</span>')
      : '<a class="button button-primary template-action" href="' + escapeHtml(item.file) + '" download>Download PowerPoint <span aria-hidden="true">↓</span></a>';
    const price = paid && item.priceLabel ? '<span class="template-price">' + escapeHtml(item.priceLabel) + '</span>' : "";

    return '<article class="template-card" data-template-id="' + escapeHtml(item.id) + '">' +
      '<div class="template-art template-art-' + ((index % 3) + 1) + '" aria-hidden="true">' +
        '<span class="art-orbit art-orbit-one"></span><span class="art-orbit art-orbit-two"></span>' +
        '<span class="art-monogram">' + escapeHtml(item.category.slice(0, 1).toUpperCase()) + '</span>' +
        '<span class="art-mark">SLIDEVERSE<br>DESIGNS</span>' +
      '</div>' +
      '<div class="template-card-body">' +
        '<div class="template-meta"><span class="category-tag">' + escapeHtml(item.category) + '</span><span class="access-tag access-' + (paid ? 'paid' : 'free') + '">' + accessLabel + '</span></div>' +
        '<h3>' + escapeHtml(item.title) + '</h3>' +
        '<p class="template-format">' + escapeHtml(item.format || "Presentation template") + price + '</p>' +
        action +
      '</div>' +
    '</article>';
  }

  function render() {
    const query = search.value.trim().toLowerCase();
    const selectedCategory = category.value;
    const shown = templates.filter(function (item) {
      const matchesAccess = selectedAccess === "all" || item.access === selectedAccess;
      const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
      const matchesQuery = (item.title + " " + item.category + " " + (item.format || "")).toLowerCase().includes(query);
      return matchesAccess && matchesCategory && matchesQuery;
    });

    grid.innerHTML = shown.map(function (item) { return templateCard(item, templates.indexOf(item)); }).join("");
    empty.hidden = shown.length > 0;
    count.textContent = shown.length + (shown.length === 1 ? " template" : " templates");
  }

  Array.from(new Set(templates.map(function (item) { return item.category; }))).sort().forEach(function (name) {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    category.appendChild(option);
  });

  filters.forEach(function (button) {
    button.addEventListener("click", function () {
      selectedAccess = button.dataset.access;
      filters.forEach(function (item) {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      render();
    });
  });
  search.addEventListener("input", render);
  category.addEventListener("change", render);

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  function setMenu(open) {
    navLinks.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  }
  menuToggle.addEventListener("click", function () { setMenu(!navLinks.classList.contains("open")); });
  navLinks.querySelectorAll("a").forEach(function (link) { link.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (event) { if (event.key === "Escape") setMenu(false); });
  window.addEventListener("resize", function () { if (window.innerWidth > 900) setMenu(false); });
  window.addEventListener("scroll", function () {
    document.getElementById("siteHeader").classList.toggle("scrolled", window.scrollY > 20);
  }, { passive: true });
  document.getElementById("year").textContent = String(new Date().getFullYear());

  render();
}());
