(function () {
  var C = window.SITE_CONFIG, P = window.PRODUCTS, CATS = window.CATEGORIES, G = window.GALLERY;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var digits = function (p) { return p.replace(/\D/g, ""); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var norm = function (s) { return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); };

  function waLink(msg) { return "https://wa.me/" + digits(C.phoneMain) + "?text=" + encodeURIComponent(msg); }
  function productMsg(p) { return C.productWhatsAppMessage.replace("{produit}", p.name); }

  /* Config -> DOM */
  $$("[data-config]").forEach(function (el) { var v = C[el.dataset.config]; if (v) el.textContent = v; });
  $$(".js-phone1").forEach(function (a) { a.textContent = C.phoneMain; a.href = "tel:+" + digits(C.phoneMain); });
  $$(".js-phone2").forEach(function (a) { a.textContent = C.phoneSecond; a.href = "tel:+" + digits(C.phoneSecond); });
  $$(".js-wa").forEach(function (a) { a.href = waLink(C.generalWhatsAppMessage); a.target = "_blank"; a.rel = "noopener"; });
  $("#year").textContent = new Date().getFullYear();
  var q = encodeURIComponent(C.name + " " + C.address + " " + C.city);
  $(".js-maplink").href = "https://www.google.com/maps/search/?api=1&query=" + q;
  if (C.mapEmbedUrl) {
    $("#map").innerHTML = '<iframe src="' + esc(C.mapEmbedUrl) + '" title="Carte du magasin" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>';
  }

  /* Categories */
  var state = { cat: "all", q: "", sort: "default" };
  $("#catGrid").innerHTML = CATS.map(function (c) {
    return '<a class="cat-card reveal" href="#catalogue" data-cat="' + c.id + '"><img src="' + c.image + '" alt="' + esc(c.alt) + '" loading="lazy"><div class="cat-info"><h3>' + esc(c.name) + '</h3><span>Voir les produits</span></div></a>';
  }).join("");

  /* Filters */
  function renderChips() {
    var all = [{ id: "all", name: "Tous" }].concat(CATS);
    $("#filters").innerHTML = all.map(function (c) {
      return '<button type="button" class="chip' + (state.cat === c.id ? " on" : "") + '" data-cat="' + c.id + '" aria-pressed="' + (state.cat === c.id) + '">' + esc(c.name) + "</button>";
    }).join("");
  }

  function catName(id) { var c = CATS.filter(function (x) { return x.id === id; })[0]; return c ? c.name : ""; }

  function renderProducts() {
    var q = norm(state.q.trim());
    var list = P.filter(function (p) {
      return (state.cat === "all" || p.category === state.cat) && (!q || norm(p.name).indexOf(q) > -1);
    });
    if (state.sort === "name") list.sort(function (a, b) { return a.name.localeCompare(b.name, "fr"); });
    if (state.sort === "asc" || state.sort === "desc") {
      var d = state.sort === "asc" ? 1 : -1;
      list.sort(function (a, b) {
        if (a.price == null && b.price == null) return 0;
        if (a.price == null) return 1;
        if (b.price == null) return -1;
        return (a.price - b.price) * d;
      });
    }
    $("#prodGrid").innerHTML = list.map(function (p, i) {
      var price = p.price != null ? p.price.toLocaleString("fr-FR") + " " + C.currency : C.priceLabel;
      var av = p.available === true ? "Disponible" : p.available === false ? "Indisponible" : "Disponibilité à confirmer";
      return '<article class="prod" style="animation-delay:' + Math.min(i, 8) * 40 + 'ms"><div class="prod-img"><img src="' + p.image + '" alt="' + esc(p.name) + '" loading="lazy"></div><div class="prod-body"><span class="tag">' + esc(catName(p.category)) + "</span><h3>" + esc(p.name) + "</h3><p>" + esc(p.description) + '</p><span class="price">' + price + '</span><span class="avail">' + av + '</span><a class="btn" target="_blank" rel="noopener" href="' + waLink(productMsg(p)) + '">Commander sur WhatsApp</a></div></article>';
    }).join("");
    $("#count").textContent = list.length + (list.length > 1 ? " produits" : " produit");
    $("#empty").hidden = list.length > 0;
    $$(".prod img").forEach(function (im) { im.onerror = function () { im.onerror = null; im.style.visibility = "hidden"; }; });
  }

  function setCat(id) { state.cat = id; renderChips(); renderProducts(); }
  $("#filters").addEventListener("click", function (e) { var b = e.target.closest(".chip"); if (b) setCat(b.dataset.cat); });
  $("#catGrid").addEventListener("click", function (e) { var a = e.target.closest(".cat-card"); if (a) setCat(a.dataset.cat); });
  $("#search").addEventListener("input", function (e) { state.q = e.target.value; renderProducts(); });
  $("#sort").addEventListener("change", function (e) { state.sort = e.target.value; renderProducts(); });
  $("#reset").addEventListener("click", function () { state = { cat: "all", q: "", sort: "default" }; $("#search").value = ""; $("#sort").value = "default"; renderChips(); renderProducts(); });
  renderChips(); renderProducts();

  /* Gallery */
  $("#gallery").innerHTML = G.map(function (g) {
    return '<figure class="reveal ' + (g.size || "") + '"><img src="' + g.image + '" alt="' + esc(g.alt) + '" loading="lazy"></figure>';
  }).join("");

  /* Header + menu */
  var header = $("#header"), burger = $("#burger"), menu = $("#menu");
  function onScroll() { header.classList.toggle("solid", window.scrollY > 40); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  function closeMenu() { menu.classList.remove("open"); header.classList.remove("menu-open"); burger.setAttribute("aria-expanded", "false"); burger.setAttribute("aria-label", "Ouvrir le menu"); }
  burger.addEventListener("click", function () {
    var open = menu.classList.toggle("open");
    header.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
  });
  $$("#menu a").forEach(function (a) { a.addEventListener("click", closeMenu); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

  /* Reveal + active link */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: .12 });
    $$(".reveal").forEach(function (el) { io.observe(el); });
    var links = $$('.menu ul a');
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) links.forEach(function (l) { l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id); }); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["accueil", "categories", "catalogue", "apropos", "contact"].forEach(function (id) { so.observe(document.getElementById(id)); });
  } else { $$(".reveal").forEach(function (el) { el.classList.add("in"); }); }
})();

