(function () {
  if (!/\/stats(\.html)?\/?$/i.test(location.pathname) || window.__BV_STATS_LOADED__) return;
  window.__BV_STATS_LOADED__ = true;

  var style = document.createElement("style");
  style.textContent = [
    ".bv-st-wrap{max-width:1120px;margin:18px auto 24px;padding:0 16px;font-family:Inter,system-ui,sans-serif;color:#f1f5f9}",
    ".bv-st-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-bottom:18px}",
    ".bv-st-kpi{padding:16px 18px;border-radius:16px;background:radial-gradient(circle at top right,var(--bv-acc-soft,rgba(56,189,248,.15)),transparent 65%),rgba(15,23,42,.92);border:1px solid var(--bv-acc-border,rgba(56,189,248,.3))}",
    ".bv-st-kpi-lbl{font-size:.72rem;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:#94a3b8;margin-bottom:6px}",
    ".bv-st-kpi-val{font-size:1.65rem;font-weight:800;color:#f8fafc;line-height:1.1}",
    ".bv-st-kpi-sub{font-size:.76rem;color:var(--bv-acc-text,#7dd3fc);margin-top:5px}",
    ".bv-st-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:14px;margin-bottom:18px}",
    ".bv-st-panel{padding:18px;border-radius:16px;background:rgba(15,23,42,.92);border:1px solid rgba(148,163,184,.18)}",
    ".bv-st-h{margin:0 0 4px;font-size:1rem;font-weight:700;color:#f8fafc}",
    ".bv-st-sub{margin:0 0 14px;font-size:.78rem;color:#94a3b8}",
    ".bv-st-row{margin-bottom:11px}",
    ".bv-st-row-top{display:flex;justify-content:space-between;gap:10px;font-size:.8rem;margin-bottom:4px}",
    ".bv-st-row-title{color:#e2e8f0;font-weight:600;text-decoration:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".bv-st-row-title:hover{color:var(--bv-acc-text,#38bdf8)}",
    ".bv-st-row-num{color:var(--bv-acc-text,#7dd3fc);font-weight:700;white-space:nowrap}",
    ".bv-st-bar-bg{height:8px;border-radius:999px;background:rgba(148,163,184,.14);overflow:hidden}",
    ".bv-st-bar{height:100%;border-radius:999px;background:linear-gradient(90deg,var(--bv-acc,#38bdf8),#a855f7)}",
    ".bv-st-yr-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:8px}",
    ".bv-st-yr{padding:10px 12px;border-radius:12px;background:rgba(9,13,22,.75);border:1px solid rgba(148,163,184,.16)}",
    ".bv-st-yr-y{font-size:.76rem;font-weight:700;color:var(--bv-acc-text,#7dd3fc)}",
    ".bv-st-yr-c{font-size:1.1rem;font-weight:800;color:#f8fafc;margin:2px 0}",
    ".bv-st-yr-v{font-size:.72rem;color:#94a3b8}"
  ].join("\n");
  document.head.appendChild(style);
  function fmt(n) { return Number(n || 0).toLocaleString("en-GB"); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m];
    });
  }

  var creatorName = "";
  function hideTokenBox() {
    document.querySelectorAll("main .section.card, main .card").forEach(function (el) {
      if (el.querySelector("#creator-token-input") || el.querySelector("#unlock-stats-btn") || /Private Creator Stats/i.test(el.textContent || "")) {
        el.style.display = "none";
      }
    });
  }

  function renderIfReady() {
    var vids = Array.isArray(window.VIDEOS) ? window.VIDEOS : (window.CHANNEL_DATA && Array.isArray(window.CHANNEL_DATA.videos) ? window.CHANNEL_DATA.videos : []);
    if (!vids.length || document.querySelector(".bv-st-wrap")) return false;
    hideTokenBox();

    var totalViews = 0, topVid = vids[0], byGroup = {};
    vids.forEach(function (v) {
      var views = Number(v.views || v.viewCount || v.plays || 0) || 0;
      totalViews += views;
      if (views > (Number(topVid.views || topVid.viewCount || topVid.plays || 0) || 0)) topVid = v;
      var raw = String(v.publishedAt || v.date || v.uploaded || v.published || "");
      var ym = raw.match(/(20\d{2})/);
      var grp = ym ? ym[1] : (v.short ? "Shorts" : "Archive");
      if (!byGroup[grp]) byGroup[grp] = { count: 0, views: 0 };
      byGroup[grp].count += 1;
      byGroup[grp].views += views;
    });

    var avgViews = Math.round(totalViews / vids.length);
    var sorted = vids.slice().sort(function (a, b) {
      return (Number(b.views || b.viewCount || b.plays || 0) || 0) - (Number(a.views || a.viewCount || a.plays || 0) || 0);
    }).slice(0, 8);
    var maxViews = Math.max(1, Number(sorted[0].views || sorted[0].viewCount || sorted[0].plays || 1) || 1);

    var wrap = document.createElement("div");
    wrap.className = "bv-st-wrap";
    wrap.innerHTML = [
      '<div class="bv-st-kpis">',
        '<div class="bv-st-kpi"><div class="bv-st-kpi-lbl">Indexed Videos</div><div class="bv-st-kpi-val">' + fmt(vids.length) + '</div><div class="bv-st-kpi-sub">100% searchable on Beyond Views</div></div>',
        '<div class="bv-st-kpi"><div class="bv-st-kpi-lbl">Combined Views</div><div class="bv-st-kpi-val">' + fmt(totalViews) + '</div><div class="bv-st-kpi-sub">Across full archive</div></div>',
        '<div class="bv-st-kpi"><div class="bv-st-kpi-lbl">Average Per Video</div><div class="bv-st-kpi-val">' + fmt(avgViews) + '</div><div class="bv-st-kpi-sub">Views per indexed film</div></div>',
        '<div class="bv-st-kpi"><div class="bv-st-kpi-lbl">Top Performing Film</div><div class="bv-st-kpi-val">' + fmt(topVid.views || topVid.viewCount || topVid.plays || 0) + '</div><div class="bv-st-kpi-sub">' + esc(String(topVid.title || "Featured").slice(0, 38)) + '</div></div>',
      '</div>',
      '<div class="bv-st-grid">',
        '<div class="bv-st-panel"><h3 class="bv-st-h">Top Performing Videos</h3><p class="bv-st-sub">Most-watched films in ' + esc(creatorName || "this") + ' archive.</p>' +
          sorted.map(function (v) {
            var vw = Number(v.views || v.viewCount || v.plays || 0) || 0;
            var pct = Math.max(6, Math.round((vw / maxViews) * 100));
            var url = v.id ? ("https://www.youtube.com/watch?v=" + encodeURIComponent(v.id)) : "./videos.html";
            return '<div class="bv-st-row"><div class="bv-st-row-top"><a class="bv-st-row-title" href="' + url + '" target="_blank" rel="noopener">' + esc(v.title || "Video") + '</a><span class="bv-st-row-num">' + fmt(vw) + ' views</span></div><div class="bv-st-bar-bg"><div class="bv-st-bar" style="width:' + pct + '%"></div></div></div>';
          }).join("") +
        '</div>',
        '<div class="bv-st-panel"><h3 class="bv-st-h">Archive Breakdown</h3><p class="bv-st-sub">Evergreen visibility beyond the YouTube algorithm.</p><div class="bv-st-yr-grid">' +
          Object.keys(byGroup).sort().reverse().map(function (g) {
            return '<div class="bv-st-yr"><div class="bv-st-yr-y">' + esc(g) + '</div><div class="bv-st-yr-c">' + fmt(byGroup[g].count) + ' videos</div><div class="bv-st-yr-v">' + fmt(byGroup[g].views) + ' views</div></div>';
          }).join("") +
        '</div></div>',
      '</div>'
    ].join("");

    var anchor = document.querySelector("#bv-explore-creators") || document.querySelector("footer") || document.querySelector(".bv-build-stamp");
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(wrap, anchor);
    else document.body.appendChild(wrap);
    return true;
  }

  hideTokenBox();
  (location.pathname.indexOf("/c/") === 0 ? fetch("./creator.json", { cache: "no-cache" }) : Promise.reject(new Error("skip"))).then(function (r) { return r.json(); }).then(function (d) {
    if (d && d.name) { creatorName = d.name; document.title = d.name + " — Channel Stats | Beyond Views"; }
  }).catch(function () {});

  if (!renderIfReady()) {
    var ds = document.createElement("script");
    ds.src = "./data.js";
    ds.onload = renderIfReady;
    document.head.appendChild(ds);
  }
})();
(function () {
  function fixZeroViews() {
    document.querySelectorAll(".bv-st-yr-v").forEach(function (el) {
      if ((el.textContent || "").trim() === "0 views") el.textContent = "Short-form clips";
    });
  }
  setTimeout(fixZeroViews, 150);
  setTimeout(fixZeroViews, 700);
})();
