(function () {
  if (window.__BV_NETWORK_LOADED__) return;
  window.__BV_NETWORK_LOADED__ = true;

  var style = document.createElement("style");
  style.textContent = [
    "body > header:first-of-type, body > .topbar:first-of-type, body > nav:first-of-type{display:none!important}",
    ".bv-net-bar{position:sticky;top:0;z-index:50;background:rgba(9,13,22,.94);backdrop-filter:blur(12px);border-bottom:1px solid rgba(56,189,248,.22);padding:9px 16px;font-family:Inter,system-ui,sans-serif;color:#f1f5f9}",
    ".bv-net-inner{max-width:1160px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}",
    ".bv-net-left,.bv-net-right{display:flex;align-items:center;gap:6px;flex-wrap:wrap}",
    ".bv-net-brand{font-weight:800;font-size:.86rem;color:#f8fafc;text-decoration:none;display:inline-flex;align-items:center;gap:6px;padding:4px 11px;border-radius:999px;background:linear-gradient(135deg,rgba(56,189,248,.22),rgba(168,85,247,.18));border:1px solid rgba(56,189,248,.38)}",
    ".bv-net-pill{font-size:.76rem;font-weight:600;color:#cbd5e1;text-decoration:none;padding:4px 10px;border-radius:999px;background:rgba(255,255,255,.04);border:1px solid rgba(148,163,184,.18);transition:all .15s ease;cursor:pointer}",
    ".bv-net-pill:hover{border-color:#38bdf8;color:#38bdf8;background:rgba(56,189,248,.1)}",
    ".bv-net-pill-accent{background:rgba(56,189,248,.16);border-color:rgba(56,189,248,.38);color:#7dd3fc}",
    ".bv-hero-upgraded{background:radial-gradient(circle at top right,rgba(56,189,248,.16),transparent 55%),radial-gradient(circle at bottom left,rgba(251,146,60,.12),transparent 55%),rgba(15,23,42,.92)!important;border-color:rgba(56,189,248,.28)!important;box-shadow:0 12px 32px rgba(2,6,23,.45)}",
    ".bv-featured-chip{display:inline-flex;align-items:center;gap:5px;font-size:.7rem;font-weight:700;padding:3px 9px;border-radius:999px;background:rgba(56,189,248,.14);border:1px solid rgba(56,189,248,.32);color:#7dd3fc;margin-left:8px;vertical-align:middle}",
    ".bv-net-sec{max-width:1160px;margin:28px auto 12px;padding:18px;border-radius:16px;background:linear-gradient(180deg,rgba(17,24,39,.94),rgba(11,17,30,.98));border:1px solid rgba(148,163,184,.2);font-family:Inter,system-ui,sans-serif;color:#f1f5f9}",
    ".bv-net-head{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;flex-wrap:wrap;margin-bottom:12px}",
    ".bv-net-title{margin:0;font-size:1.02rem;font-weight:700;color:#f8fafc}",
    ".bv-net-sub{margin:2px 0 0;font-size:.8rem;color:#94a3b8}",
    ".bv-net-controls{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px}",
    ".bv-net-search{flex:1 1 220px;min-width:180px;padding:8px 12px;border-radius:999px;border:1px solid rgba(148,163,184,.24);background:#090d16;color:#f8fafc;font-size:.82rem;outline:none}",
    ".bv-net-search:focus{border-color:#38bdf8}",
    ".bv-net-tags{display:flex;gap:6px;flex-wrap:wrap}",
    ".bv-net-tag{padding:5px 11px;border-radius:999px;border:1px solid rgba(148,163,184,.2);background:rgba(255,255,255,.04);color:#cbd5e1;font-size:.75rem;font-weight:600;cursor:pointer}",
    ".bv-net-tag.active{background:#38bdf8;color:#06131f;border-color:#38bdf8}",
    ".bv-net-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px}",
    ".bv-net-card{display:flex;flex-direction:column;justify-content:space-between;padding:12px 14px;border-radius:12px;background:rgba(15,23,42,.88);border:1px solid rgba(148,163,184,.16);text-decoration:none;color:inherit;transition:transform .14s ease,border-color .14s ease}",
    ".bv-net-card:hover{transform:translateY(-2px);border-color:#38bdf8}",
    ".bv-net-card-top{display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px}",
    ".bv-net-name{font-weight:700;font-size:.88rem;color:#f8fafc}",
    ".bv-net-badge{font-size:.66rem;font-weight:700;padding:2px 7px;border-radius:999px;background:rgba(56,189,248,.14);color:#7dd3fc;text-transform:uppercase}",
    ".bv-net-handle{font-size:.75rem;color:#38bdf8;margin-bottom:5px}",
    ".bv-net-desc{font-size:.77rem;color:#94a3b8;line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}",
    ".bv-net-empty{font-size:.82rem;color:#94a3b8;padding:10px 4px}"
  ].join("\n");
  document.head.appendChild(style);

  var navBar = document.createElement("div");
  navBar.className = "bv-net-bar";
  navBar.innerHTML = [
    '<div class="bv-net-inner">',
      '<div class="bv-net-left">',
        '<a class="bv-net-brand" href="../../">🧭 Beyond Views</a>',
        '<a class="bv-net-pill" href="../../creators/">Creators</a>',
        '<a class="bv-net-pill" href="../../videos/">Videos</a>',
        '<a class="bv-net-pill" href="../../galleries/">Galleries</a>',
      '</div>',
      '<div class="bv-net-right">',
        '<a class="bv-net-pill bv-net-pill-accent" href="#bv-explore-creators">Explore Creators ↓</a>',
        '<a class="bv-net-pill" href="../../creators/#plans">Get Your Hub</a>',
      '</div>',
    '</div>'
  ].join("");
  document.body.insertBefore(navBar, document.body.firstChild);
  var currentPath = location.pathname.replace(/\/+$/, "");
  var currentSlug = (currentPath.split("/c/")[1] || "").split("/")[0].toLowerCase();

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
    });
  }

  // Upgrade the existing hero card in-place instead of adding a second box
  var h1 = document.querySelector("h1");
  var heroBox = h1 ? h1.closest("section, .hero, .card, div[class]") : null;
  if (heroBox) {
    heroBox.classList.add("bv-hero-upgraded");
    var handleEl = heroBox.querySelector("div, span, p");
    if (handleEl && !heroBox.querySelector(".bv-featured-chip")) {
      var chip = document.createElement("span");
      chip.className = "bv-featured-chip";
      chip.textContent = "Featured on Beyond Views";
      handleEl.appendChild(chip);
    }
    var actionRow = heroBox.querySelector("div:last-of-type");
    if (actionRow && !document.getElementById("bvShareHubBtn")) {
      var shareBtn = document.createElement("button");
      shareBtn.type = "button";
      shareBtn.id = "bvShareHubBtn";
      shareBtn.className = "bv-net-pill bv-net-pill-accent";
      shareBtn.textContent = "Copy Hub Link";
      shareBtn.addEventListener("click", function () {
        var done = function () {
          shareBtn.textContent = "Link Copied!";
          setTimeout(function () { shareBtn.textContent = "Copy Hub Link"; }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(location.href).then(done);
      });
      actionRow.appendChild(shareBtn);
    }
  }

  var section = document.createElement("section");
  section.id = "bv-explore-creators";
  section.className = "bv-net-sec";
  section.innerHTML = [
    '<div class="bv-net-head">',
      '<div><h3 class="bv-net-title">Explore More Creators on Beyond Views</h3><p class="bv-net-sub">Search channels, filter by topic, and jump straight into another creator hub.</p></div>',
      '<a class="bv-net-pill" href="../../creators/">Full Directory →</a>',
    '</div>',
    '<div class="bv-net-controls">',
      '<input type="search" class="bv-net-search" id="bvNetSearch" placeholder="Search creators, @handles, or topics…">',
      '<div class="bv-net-tags" id="bvNetTags"></div>',
    '</div>',
    '<div class="bv-net-grid" id="bvNetGrid"></div>'
  ].join("");

  var stamp = document.querySelector(".bv-build-stamp");
  var footer = document.querySelector("footer");
  if (footer && footer.parentNode) footer.parentNode.insertBefore(section, footer);
  else if (stamp && stamp.parentNode) stamp.parentNode.insertBefore(section, stamp);
  else document.body.appendChild(section);

  var activeTag = "All", allCreators = [];
  function inferTags(c) {
    var raw = [];
    if (Array.isArray(c.tags)) raw = raw.concat(c.tags);
    if (c.category) raw.push(c.category);
    if (c.niche) raw.push(c.niche);
    var t = ((c.name || "") + " " + (c.tagline || "") + " " + (c.description || "")).toLowerCase();
    if (!raw.length) {
      if (/travel|drive|tour|rail|mauritius|europe|island/.test(t)) raw.push("Travel");
      if (/wood|workshop|oak|craft|build|maker/.test(t)) raw.push("Workshop");
      if (/garden|wildlife|nature|plant|outdoor/.test(t)) raw.push("Nature & Garden");
    }
    return raw.length ? raw : ["Creator Hub"];
  }

  function render() {
    var q = (document.getElementById("bvNetSearch").value || "").trim().toLowerCase();
    var grid = document.getElementById("bvNetGrid");
    var filtered = allCreators.filter(function (c) {
      var slug = String(c.slug || "").toLowerCase();
      if (!slug || slug === "template" || slug === currentSlug) return false;
      var tags = inferTags(c);
      if (activeTag !== "All" && tags.indexOf(activeTag) === -1) return false;
      if (!q) return true;
      return [c.name, c.handle, slug, c.tagline, c.description, tags.join(" ")].join(" ").toLowerCase().indexOf(q) !== -1;
    });
    if (!filtered.length) {
      grid.innerHTML = '<div class="bv-net-empty">No matching creators found — try clearing the search or filter.</div>';
      return;
    }
    grid.innerHTML = filtered.map(function (c) {
      var slug = String(c.slug || "").trim(), name = String(c.name || slug), handle = String(c.handle || "@" + slug);
      var desc = String(c.tagline || c.description || ("Explore " + name + " on Beyond Views."));
      return '<a class="bv-net-card" href="../../c/' + encodeURIComponent(slug) + '/"><div><div class="bv-net-card-top"><span class="bv-net-name">' + esc(name) + '</span><span class="bv-net-badge">' + esc(inferTags(c)[0]) + '</span></div><div class="bv-net-handle">' + esc(handle) + '</div><div class="bv-net-desc">' + esc(desc) + '</div></div></a>';
    }).join("");
  }

  function initCreators(list) {
    allCreators = Array.isArray(list) ? list : [];
    var tagSet = { All: true };
    allCreators.forEach(function (c) {
      var slug = String(c.slug || "").toLowerCase();
      if (!slug || slug === "template" || slug === currentSlug) return;
      inferTags(c).forEach(function (t) { tagSet[t] = true; });
    });
    var tagsEl = document.getElementById("bvNetTags");
    tagsEl.innerHTML = Object.keys(tagSet).map(function (t) {
      return '<button type="button" class="bv-net-tag' + (t === activeTag ? " active" : "") + '" data-tag="' + esc(t) + '">' + esc(t) + '</button>';
    }).join("");
    tagsEl.querySelectorAll(".bv-net-tag").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeTag = btn.getAttribute("data-tag");
        tagsEl.querySelectorAll(".bv-net-tag").forEach(function (b) { b.classList.toggle("active", b === btn); });
        render();
      });
    });
    document.getElementById("bvNetSearch").addEventListener("input", render);
    render();
  }

  (function loadCreators(i) {
    var paths = ["../../creators.js", "../../creators/creators.js"];
    if (i >= paths.length) return;
    fetch(paths[i]).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (txt) {
      var m = txt.match(/\[[\s\S]*\]/);
      if (m) initCreators((new Function("return (" + m[0] + ")"))());
      else loadCreators(i + 1);
    }).catch(function () { loadCreators(i + 1); });
  })(0);
})();
