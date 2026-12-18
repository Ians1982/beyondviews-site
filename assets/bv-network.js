(function () {
  if (window.__BV_NETWORK_LOADED__) return;
  window.__BV_NETWORK_LOADED__ = true;

  var currentPath = location.pathname.replace(/\/+$/, "");
  var currentSlug = (currentPath.split("/c/")[1] || "").split("/")[0].toLowerCase();

  var ACCENTS = {
    "norfolkgarden": { main: "#4ade80", soft: "rgba(74,222,128,.16)", border: "rgba(74,222,128,.35)", text: "#86efac" },
    "woodsyswoodshop": { main: "#fb923c", soft: "rgba(251,146,60,.16)", border: "rgba(251,146,60,.35)", text: "#fdba74" },
    "adventures-of-ian": { main: "#38bdf8", soft: "rgba(56,189,248,.16)", border: "rgba(56,189,248,.35)", text: "#7dd3fc" }
  };
  var PALETTE = [
    ACCENTS["adventures-of-ian"],
    ACCENTS["norfolkgarden"],
    ACCENTS["woodsyswoodshop"],
    { main: "#c084fc", soft: "rgba(192,132,252,.16)", border: "rgba(192,132,252,.35)", text: "#e9d5ff" },
    { main: "#2dd4bf", soft: "rgba(45,212,191,.16)", border: "rgba(45,212,191,.35)", text: "#99f6e4" }
  ];
  var hash = 0;
  for (var i = 0; i < currentSlug.length; i++) hash = (hash * 31 + currentSlug.charCodeAt(i)) >>> 0;
  var theme = ACCENTS[currentSlug] || PALETTE[hash % PALETTE.length];

  var style = document.createElement("style");
  style.textContent = [
    ":root{--bv-acc:" + theme.main + ";--bv-acc-soft:" + theme.soft + ";--bv-acc-border:" + theme.border + ";--bv-acc-text:" + theme.text + "}",
    "body > header:first-of-type, body > .topbar:first-of-type, body > nav:first-of-type{display:none!important}",
    "",
    "@media(min-width:960px){body.bv-has-rail:not(.rail-docked){padding-left:208px!important}}",
    "aside.bv-rail{position:fixed!important;top:0!important;left:0!important;bottom:0!important;width:208px!important;z-index:90!important;background:rgba(9,13,22,.97)!important;backdrop-filter:blur(12px);border-right:1px solid rgba(148,163,184,.18);padding:14px 12px;display:flex!important;flex-direction:column;gap:12px;overflow-y:auto;font-family:Inter,system-ui,sans-serif;color:#f1f5f9}",
    ".bv-rail-brand{font-weight:800;font-size:.88rem;color:#f8fafc;text-decoration:none;display:flex;align-items:center;gap:7px;padding:7px 10px;border-radius:11px;background:linear-gradient(135deg,var(--bv-acc-soft),rgba(168,85,247,.14));border:1px solid var(--bv-acc-border)}",
    ".bv-rail-grp{display:flex;flex-direction:column;gap:4px}",
    ".bv-rail-lbl{font-size:.66rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#64748b;padding:4px 8px 2px}",
    ".bv-rail-link{font-size:.79rem;font-weight:600;color:#cbd5e1;text-decoration:none;padding:6px 10px;border-radius:9px;border:1px solid transparent;display:flex;align-items:center;justify-content:space-between;gap:6px;transition:all .14s ease}",
    ".bv-rail-link:hover{background:rgba(255,255,255,.05);border-color:rgba(148,163,184,.18);color:var(--bv-acc-text)}",
    ".bv-rail-link.active{background:var(--bv-acc-soft);border-color:var(--bv-acc-border);color:var(--bv-acc-text)}",
    ".bv-rail-foot{margin-top:auto;padding-top:8px;border-top:1px solid rgba(148,163,184,.14);display:flex;flex-direction:column;gap:6px}",
    ".bv-mob-bar{display:none}",
    "@media(max-width:959px){aside.bv-rail{display:none!important}.bv-mob-bar{display:flex;position:sticky;top:0;z-index:90;background:rgba(9,13,22,.95);backdrop-filter:blur(10px);border-bottom:1px solid var(--bv-acc-border);padding:8px 12px;gap:6px;overflow-x:auto;align-items:center;font-family:Inter,system-ui,sans-serif}}"
  ].join("\n");
  document.head.appendChild(style);
  var style2 = document.createElement("style");
  style2.textContent = [
    ".bv-net-pill{font-size:.75rem;font-weight:600;color:#cbd5e1;text-decoration:none;padding:4px 10px;border-radius:999px;background:rgba(255,255,255,.04);border:1px solid rgba(148,163,184,.2);white-space:nowrap;cursor:pointer;transition:all .14s ease}",
    ".bv-net-pill:hover{border-color:var(--bv-acc);color:var(--bv-acc-text)}",
    ".bv-net-pill-accent{background:var(--bv-acc-soft);border-color:var(--bv-acc-border);color:var(--bv-acc-text)}",
    ".bv-hero-upgraded{background:radial-gradient(circle at top right,var(--bv-acc-soft),transparent 58%),rgba(15,23,42,.92)!important;border-color:var(--bv-acc-border)!important;box-shadow:0 12px 32px rgba(2,6,23,.45)}",
    ".bv-featured-chip{display:inline-flex;align-items:center;gap:5px;font-size:.7rem;font-weight:700;padding:3px 9px;border-radius:999px;background:var(--bv-acc-soft);border:1px solid var(--bv-acc-border);color:var(--bv-acc-text);margin-left:8px;vertical-align:middle}",
    ".bv-net-sec{max-width:1120px;margin:26px auto 12px;padding:18px;border-radius:16px;background:linear-gradient(180deg,rgba(17,24,39,.94),rgba(11,17,30,.98));border:1px solid rgba(148,163,184,.2);font-family:Inter,system-ui,sans-serif;color:#f1f5f9}",
    ".bv-net-head{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;flex-wrap:wrap;margin-bottom:12px}",
    ".bv-net-title{margin:0;font-size:1.02rem;font-weight:700;color:#f8fafc}",
    ".bv-net-sub{margin:2px 0 0;font-size:.8rem;color:#94a3b8}",
    ".bv-net-controls{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px}",
    ".bv-net-search{flex:1 1 220px;min-width:180px;padding:8px 12px;border-radius:999px;border:1px solid rgba(148,163,184,.24);background:#090d16;color:#f8fafc;font-size:.82rem;outline:none}",
    ".bv-net-search:focus{border-color:var(--bv-acc)}",
    ".bv-net-tags{display:flex;gap:6px;flex-wrap:wrap}",
    ".bv-net-tag{padding:5px 11px;border-radius:999px;border:1px solid rgba(148,163,184,.2);background:rgba(255,255,255,.04);color:#cbd5e1;font-size:.75rem;font-weight:600;cursor:pointer}",
    ".bv-net-tag.active{background:var(--bv-acc);color:#06131f;border-color:var(--bv-acc)}",
    ".bv-net-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px}",
    ".bv-net-card{display:flex;flex-direction:column;justify-content:space-between;padding:12px 14px;border-radius:12px;background:rgba(15,23,42,.88);border:1px solid rgba(148,163,184,.16);text-decoration:none;color:inherit;transition:transform .14s ease,border-color .14s ease}",
    ".bv-net-card:hover{transform:translateY(-2px);border-color:var(--bv-acc)}",
    ".bv-net-card-top{display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px}",
    ".bv-net-name{font-weight:700;font-size:.88rem;color:#f8fafc}",
    ".bv-net-badge{font-size:.66rem;font-weight:700;padding:2px 7px;border-radius:999px;background:var(--bv-acc-soft);color:var(--bv-acc-text);text-transform:uppercase}",
    ".bv-net-handle{font-size:.75rem;color:var(--bv-acc-text);margin-bottom:5px}",
    ".bv-net-desc{font-size:.77rem;color:#94a3b8;line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}",
    ".bv-prevnext{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin-top:12px;padding-top:12px;border-top:1px solid rgba(148,163,184,.14)}",
    ".bv-net-empty{font-size:.82rem;color:#94a3b8;padding:10px 4px}"
  ].join("\n");
  document.head.appendChild(style2);

  var rail = document.createElement("aside");
  if (document.getElementById("sideNav") || window.location.pathname === "/") {
    document.body.classList.remove("bv-has-rail");
    return;
  }
  rail.className = "bv-rail";
  rail.innerHTML = [
    '<a class="bv-rail-brand" href="/">🧭 Beyond Views</a>',
    '<div class="bv-rail-grp"><div class="bv-rail-lbl">Platform</div><a class="bv-rail-link" href="/">Front Door</a><a class="bv-rail-link" href="/creators/">Creators Directory</a><a class="bv-rail-link" href="/videos/">All Videos</a><a class="bv-rail-link" href="/galleries/">Photo Galleries</a></div>',
    ((/^\/c\/[^/]+/.test(window.location.pathname) && currentSlug) ? ('<div class="bv-rail-grp"><div class="bv-rail-lbl">This Hub</div><a class="bv-rail-link" href="/c/' + currentSlug + '/">Hub Home</a><a class="bv-rail-link" href="/c/' + currentSlug + '/videos">Videos</a><a class="bv-rail-link" href="/c/' + currentSlug + '/gallery">Gallery</a><a class="bv-rail-link" href="/c/' + currentSlug + '/stats">Channel Stats 📊</a></div>') : ''),
    '<div class="bv-rail-grp" id="bvRailCreators"><div class="bv-rail-lbl">Creator Hubs</div></div>',
    '<div class="bv-rail-foot"><a class="bv-rail-link" href="#" id="bvTopBtn">↑ Back to Top</a><a class="bv-rail-link active" href="/creators/#plans">+ Get Your Hub</a></div>'
  ].join("");
  document.body.classList.add("bv-has-rail");
  document.body.insertBefore(rail, document.body.firstChild);

  var mob = document.createElement("div");
  mob.className = "bv-mob-bar";
  mob.innerHTML = '<a class="bv-net-pill bv-net-pill-accent" href="/">🧭 Beyond Views</a><a class="bv-net-pill" href="/creators/">Creators</a><a class="bv-net-pill" href="/c/" + (currentSlug || "adventures-of-ian") + "/stats">Stats 📊</a><a class="bv-net-pill" href="#bv-explore-creators">Switch ↓</a>';
  document.body.insertBefore(mob, rail.nextSibling);
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
    });
  }

  var h1 = document.querySelector("h1");
  var heroBox = h1 ? h1.closest("section, .hero, .card, div[class]") : null;
  if (heroBox) {
    heroBox.classList.add("bv-hero-upgraded");
    var handleEl = heroBox.querySelector("div, span, p");
    if (handleEl && !heroBox.querySelector(".bv-featured-chip")) {
      var vids = (window.CHANNEL_DATA && window.CHANNEL_DATA.videos) || window.VIDEOS || [];
      var chip = document.createElement("span");
      chip.className = "bv-featured-chip";
      chip.textContent = vids.length ? ("Featured · " + vids.length + " Indexed Videos") : "Featured on Beyond Views";
      handleEl.appendChild(chip);
    }
    var actionRow = heroBox.querySelector("div:last-of-type");
    if (actionRow) {
      if (/^\/c\/[^/]+/.test(window.location.pathname) && currentSlug && !document.getElementById("bvStatsBtn")) {
        var st = document.createElement("a");
        st.id = "bvStatsBtn";
        st.className = "bv-net-pill bv-net-pill-accent";
        st.href = "/c/" + currentSlug + "/stats.html";
        st.textContent = "Channel Stats 📊";
        actionRow.appendChild(st);
      }
      if (!document.getElementById("bvShareHubBtn")) {
        var shareBtn = document.createElement("button");
        shareBtn.type = "button";
        shareBtn.id = "bvShareHubBtn";
        shareBtn.className = "bv-net-pill";
        shareBtn.textContent = "Copy Hub Link";
        shareBtn.addEventListener("click", function () {
          var done = function () { shareBtn.textContent = "Link Copied!"; setTimeout(function () { shareBtn.textContent = "Copy Hub Link"; }, 1600); };
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(location.href).then(done);
        });
        actionRow.appendChild(shareBtn);
      }
    }
  }

  var section = document.createElement("section");
  section.id = "bv-explore-creators";
  section.className = "bv-net-sec";
  section.innerHTML = '<div class="bv-net-head"><div><h3 class="bv-net-title">Explore More Creators on Beyond Views</h3><p class="bv-net-sub">Search channels, filter by topic, or jump to the next creator hub.</p></div><a class="bv-net-pill" href="/creators/">Full Directory →</a></div><div class="bv-net-controls"><input type="search" class="bv-net-search" id="bvNetSearch" placeholder="Search creators, @handles, or topics…"><div class="bv-net-tags" id="bvNetTags"></div></div><div class="bv-net-grid" id="bvNetGrid"></div><div class="bv-prevnext" id="bvPrevNext"></div>';

  var stamp = document.querySelector(".bv-build-stamp"), footer = document.querySelector("footer");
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
    var q = (document.getElementById("bvNetSearch").value || "").trim().toLowerCase(), grid = document.getElementById("bvNetGrid");
    var filtered = allCreators.filter(function (c) {
      var slug = String(c.slug || "").toLowerCase();
      if (!slug || slug === "template" || slug === currentSlug) return false;
      var tags = inferTags(c);
      if (activeTag !== "All" && tags.indexOf(activeTag) === -1) return false;
      if (!q) return true;
      return [c.name, c.handle, slug, c.tagline, c.description, tags.join(" ")].join(" ").toLowerCase().indexOf(q) !== -1;
    });
    if (!filtered.length) { grid.innerHTML = '<div class="bv-net-empty">No matching creators found — try clearing the search or filter.</div>'; return; }
    grid.innerHTML = filtered.map(function (c) {
      var slug = String(c.slug || "").trim(), name = String(c.name || slug), handle = String(c.handle || "@" + slug), desc = String(c.tagline || c.description || ("Explore " + name + " on Beyond Views."));
      return '<a class="bv-net-card" href="../../c/' + encodeURIComponent(slug) + '/"><div><div class="bv-net-card-top"><span class="bv-net-name">' + esc(name) + '</span><span class="bv-net-badge">' + esc(inferTags(c)[0]) + '</span></div><div class="bv-net-handle">' + esc(handle) + '</div><div class="bv-net-desc">' + esc(desc) + '</div></div></a>';
    }).join("");
  }

  function initCreators(list) {
    allCreators = (Array.isArray(list) ? list : []).filter(function (c) { var s = String((c && c.slug) || "").toLowerCase(); return s && s !== "template"; });
    var railList = document.getElementById("bvRailCreators");
    if (railList) allCreators.forEach(function (c) {
      var s = String(c.slug || "").trim(), a = document.createElement("a");
      a.className = "bv-rail-link" + (s.toLowerCase() === currentSlug ? " active" : "");
      a.href = "../../c/" + encodeURIComponent(s) + "/";
      a.textContent = String(c.name || s);
      railList.appendChild(a);
    });
    var idx = allCreators.findIndex(function (c) { return String(c.slug || "").toLowerCase() === currentSlug; }), pn = document.getElementById("bvPrevNext");
    if (pn && allCreators.length > 1) {
      var prev = allCreators[(idx - 1 + allCreators.length) % allCreators.length], next = allCreators[(idx + 1) % allCreators.length];
      pn.innerHTML = '<a class="bv-net-card" href="../../c/' + encodeURIComponent(prev.slug) + '/"><span class="bv-net-handle">← Previous Creator</span><span class="bv-net-name">' + esc(prev.name || prev.slug) + '</span></a><a class="bv-net-card" href="../../c/' + encodeURIComponent(next.slug) + '/"><span class="bv-net-handle">Next Creator →</span><span class="bv-net-name">' + esc(next.name || next.slug) + '</span></a>';
    }
    var tagSet = { All: true };
    allCreators.forEach(function (c) { if (String(c.slug || "").toLowerCase() !== currentSlug) inferTags(c).forEach(function (t) { tagSet[t] = true; }); });
    var tagsEl = document.getElementById("bvNetTags");
    tagsEl.innerHTML = Object.keys(tagSet).map(function (t) { return '<button type="button" class="bv-net-tag' + (t === activeTag ? " active" : "") + '" data-tag="' + esc(t) + '">' + esc(t) + '</button>'; }).join("");
    tagsEl.querySelectorAll(".bv-net-tag").forEach(function (btn) { btn.addEventListener("click", function () { activeTag = btn.getAttribute("data-tag"); tagsEl.querySelectorAll(".bv-net-tag").forEach(function (b) { b.classList.toggle("active", b === btn); }); render(); }); });
    document.getElementById("bvNetSearch").addEventListener("input", render);
    render();
  }

  (function loadCreators() {
    var urls = ["/creators.js", "/creators/creators.js", "../../creators.js", "../../creators/creators.js"];
    function parseCreators(txt) {
      if (!txt) return null;
      try { if (txt.trim().startsWith("[")) return JSON.parse(txt.trim()); } catch (e) {}
      try {
        var res = (new Function(txt + "\n;return (typeof BV_CREATORS !== \"undefined\" ? BV_CREATORS : (window.BV_CREATORS || window.CREATORS || null));"))();
        if (Array.isArray(res)) return res;
      } catch (e) {}
      var m = txt.match(/\[[\s\S]*\]/);
      if (m) { try { var arr = (new Function("return (" + m[0] + ")"))(); if (Array.isArray(arr)) return arr; } catch (e) {} }
      return null;
    }
    (function next(idx) {
      if (idx >= urls.length) return;
      fetch(urls[idx], { cache: "no-cache" })
        .then(function (r) { if (!r.ok) throw 0; return r.text(); })
        .then(function (txt) { var list = parseCreators(txt); if (list && list.length) initCreators(list); else next(idx + 1); })
        .catch(function () { next(idx + 1); });
    })(0);
  })();
})();
(function () {
  function setMeta(attr, key, val) {
    if (!val) return;
    var el = document.querySelector('meta[' + attr + '="' + key + '"]');
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute("content", val);
  }
  function absUrl(u) {
    if (!u) return location.href;
    try { return new URL(u, location.origin + location.pathname).href; } catch (e) { return location.href; }
  }
  (location.pathname.indexOf("/c/") === 0 ? fetch("./creator.json", { cache: "no-cache" }) : Promise.reject(new Error("skip")))
    .then(function (r) { return r.ok ? r.json() : null; })
    .catch(function () { return null; })
    .then(function (c) {
      var title = (c && c.name) ? (c.name + " — Beyond Views") : (document.title || "Beyond Views");
      var desc = (c && (c.tagline || c.description)) || "Creator archive, video hub, and galleries on Beyond Views.";
      var img = absUrl((c && (c.banner || c.avatar || c.image)) || "/assets/logo-mark.svg");
      var url = location.href.split("#")[0];
      setMeta("property", "og:type", "website");
      setMeta("property", "og:site_name", "Beyond Views");
      setMeta("property", "og:title", title);
      setMeta("property", "og:description", desc);
      setMeta("property", "og:url", url);
      setMeta("property", "og:image", img);
      setMeta("name", "twitter:card", "summary_large_image");
      setMeta("name", "twitter:title", title);
      setMeta("name", "twitter:description", desc);
      setMeta("name", "twitter:image", img);
    });
})();
(function () {
  if (document.getElementById("bv-launch-list")) return;
  var box = document.createElement("section");
  box.id = "bv-launch-list";
  box.style.cssText = "max-width:960px;margin:28px auto 18px;padding:20px 22px;border-radius:16px;background:rgba(15,23,42,.92);border:1px solid rgba(56,189,248,.28);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;font-family:Inter,system-ui,sans-serif;color:#f1f5f9";
  box.innerHTML = [
    '<div style="max-width:440px">',
      '<div style="font-size:1rem;font-weight:700;color:#f8fafc;margin-bottom:4px">Not ready for a hub yet? Join the launch list.</div>',
      '<div style="font-size:.82rem;color:#94a3b8">Own your audience beyond the algorithm. Get founding creator updates and early invites. <a href="/terms/#uk-gdpr-privacy" style="color:#7dd3fc;text-decoration:underline">Privacy &amp; unsubscribe anytime</a>.</div>',
    '</div>',
    '<form id="bv-launch-form" action="https://buttondown.com/api/emails/embed-subscribe/beyondviews" method="post" style="display:flex;flex-wrap:wrap;gap:8px;flex:1;min-width:0;width:100%;max-width:470px">',
      '<input type="text" name="metadata__name" placeholder="Name or channel" style="flex:1;min-width:130px;padding:10px 12px;border-radius:10px;border:1px solid rgba(148,163,184,.3);background:#090d16;color:#f8fafc;font-size:16px">',
      '<input id="bv-launch-email" type="email" name="email" required placeholder="you@channel.com" style="flex:1.2;min-width:165px;padding:10px 12px;border-radius:10px;border:1px solid rgba(148,163,184,.3);background:#090d16;color:#f8fafc;font-size:16px">',
      '<input type="hidden" name="embed" value="1">',
      '<button type="submit" style="padding:10px 16px;border-radius:10px;border:0;background:#38bdf8;color:#082f49;font-weight:700;font-size:16px;cursor:pointer">Join List</button>',
    '</form>'
  ].join("");

  var anchor = document.querySelector("footer") || document.querySelector(".bv-build-stamp");
  if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(box, anchor);
  else document.body.appendChild(box);
})();
