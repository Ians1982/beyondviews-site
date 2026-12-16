(function () {
  "use strict";

  const STATS_ENDPOINT = "/api/creator-stats";
  let creatorData = null;

  function storageKey(slug) {
    return "bv_creator_token_" + slug;
  }

  function renderStatsPayload(stats) {
    document.getElementById("stat-views").textContent = stats.totalViews;
    document.getElementById("stat-plays").textContent = stats.videoPlays;
    document.getElementById("stat-galleries").textContent = stats.galleryViews;
    document.getElementById("stat-outbound").textContent = stats.outboundClicks;

    const pagesBody = document.getElementById("stats-pages-body");
    pagesBody.innerHTML = "";
    Object.keys(stats.byPage || {}).forEach(function (pageName) {
      const tr = document.createElement("tr");
      const td1 = document.createElement("td");
      td1.textContent = pageName;
      const td2 = document.createElement("td");
      td2.textContent = stats.byPage[pageName];
      tr.appendChild(td1);
      tr.appendChild(td2);
      pagesBody.appendChild(tr);
    });

    const videosBody = document.getElementById("stats-videos-body");
    videosBody.innerHTML = "";
    (stats.topVideos || []).forEach(function (v) {
      const tr = document.createElement("tr");
      const td1 = document.createElement("td");
      td1.textContent = v.title;
      const td2 = document.createElement("td");
      td2.textContent = v.plays;
      tr.appendChild(td1);
      tr.appendChild(td2);
      videosBody.appendChild(tr);
    });
  }

  function buildDemoPreviewStats(data) {
    const firstVideoTitle =
      (data.featuredVideo && data.featuredVideo.title) || "Featured Hub Video";
    return {
      totalViews: data.slug === "adventures-of-ian" ? 640 : 290,
      videoPlays: data.slug === "adventures-of-ian" ? 215 : 95,
      galleryViews: data.slug === "adventures-of-ian" ? 128 : 112,
      outboundClicks: data.slug === "adventures-of-ian" ? 74 : 31,
      byPage:
        data.slug === "adventures-of-ian"
          ? { home: 185, videos: 280, gallery: 110, about: 42, contact: 23 }
          : { home: 88, videos: 64, gallery: 118, about: 12, contact: 8 },
      topVideos: [{ title: firstVideoTitle, plays: data.slug === "adventures-of-ian" ? 84 : 41 }]
    };
  }

  function loadLiveStats(slug, token, range) {
    const status = document.getElementById("stats-status");
    status.textContent = "Loading aggregated stats...";

    fetch(
      STATS_ENDPOINT +
        "?creator=" +
        encodeURIComponent(slug) +
        "&range=" +
        encodeURIComponent(range),
      {
        headers: { Authorization: "Bearer " + token }
      }
    )
      .then(function (res) {
        if (!res.ok) throw new Error("Unauthorized or stats endpoint not connected yet");
        return res.json();
      })
      .then(function (payload) {
        sessionStorage.setItem(storageKey(slug), token);
        document.getElementById("stats-dashboard").style.display = "block";
        status.textContent = "Showing consented aggregated stats (" + range + ").";
        renderStatsPayload(payload);
      })
      .catch(function () {
        status.textContent =
          "Worker stats endpoint returned unauthorized or offline — click 'Load Sample Preview' below to inspect the creator layout.";
      });
  }

  fetch("creator.json")
    .then(function (r) {
      return r.json();
    })
    .then(function (data) {
      creatorData = data;
      document.title = data.name + " — Private Creator Stats | Beyond Views";
      document.getElementById("stats-title").textContent =
        data.name + " — Private Creator Stats";

      const unlockBtn = document.getElementById("unlock-stats-btn");
      const sampleBtn = document.getElementById("sample-stats-btn");
      const rangeSelect = document.getElementById("stats-range");
      const tokenInput = document.getElementById("creator-token-input");

      const saved = sessionStorage.getItem(storageKey(data.slug));
      if (saved) {
        tokenInput.value = saved;
        loadLiveStats(data.slug, saved, rangeSelect.value);
      }

      unlockBtn.addEventListener("click", function () {
        const token = tokenInput.value.trim();
        if (!token) return;
        loadLiveStats(data.slug, token, rangeSelect.value);
      });

      rangeSelect.addEventListener("change", function () {
        const token = tokenInput.value.trim();
        if (token) loadLiveStats(data.slug, token, rangeSelect.value);
      });

      sampleBtn.addEventListener("click", function () {
        document.getElementById("stats-dashboard").style.display = "block";
        document.getElementById("stats-status").textContent =
          "Preview mode: sample aggregated counts shown for layout review.";
        renderStatsPayload(buildDemoPreviewStats(creatorData));
      });
    });
})();
