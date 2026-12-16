(function () {
  "use strict";

  const PAGE_ID = document.body.dataset.page || "home";
  const ANALYTICS_ENDPOINT = "/api/track";

  function hasAnalyticsConsent() {
    try {
      return localStorage.getItem("bv_analytics_consent") === "granted";
    } catch (_) {
      return false;
    }
  }

  function trackEvent(slug, type, itemId) {
    if (!hasAnalyticsConsent() || !slug) return;
    const payload = JSON.stringify({
      creator: slug,
      type: type,
      item: itemId || "",
      page: PAGE_ID
    });
    if (navigator.sendBeacon) {
      navigator.sendBeacon(ANALYTICS_ENDPOINT, payload);
    } else {
      fetch(ANALYTICS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true
      }).catch(function () {});
    }
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function createVideoCard(video, slug) {
    const card = el("article", "card");
    const frame = el("div", "video-frame");
    const iframe = document.createElement("iframe");
    iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(video.youtubeId);
    iframe.title = video.title || "YouTube video";
    iframe.loading = "lazy";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    frame.appendChild(iframe);

    const meta = el("div", "video-meta");
    if (video.date) {
      meta.appendChild(el("span", "badge", video.date));
    }
    meta.appendChild(el("h3", "", video.title));
    if (video.notes) {
      meta.appendChild(el("p", "", video.notes));
    }

    const watchLink = el("a", "btn", "Watch on YouTube");
    watchLink.href = "https://www.youtube.com/watch?v=" + encodeURIComponent(video.youtubeId);
    watchLink.target = "_blank";
    watchLink.rel = "noopener noreferrer";
    watchLink.style.marginTop = "0.75rem";
    watchLink.addEventListener("click", function () {
      trackEvent(slug, "video_play", video.youtubeId);
    });

    card.appendChild(frame);
    card.appendChild(meta);
    card.appendChild(watchLink);
    return card;
  }

  function setupLightbox() {
    const box = el("div", "lightbox");
    const inner = el("div", "lightbox-inner");
    const img = document.createElement("img");
    img.alt = "";
    const caption = el("p", "lightbox-caption");
    const closeBtn = el("button", "btn", "Close");
    closeBtn.type = "button";
    closeBtn.style.marginTop = "0.75rem";

    closeBtn.addEventListener("click", function () {
      box.classList.remove("open");
    });
    box.addEventListener("click", function (e) {
      if (e.target === box) box.classList.remove("open");
    });

    inner.appendChild(img);
    inner.appendChild(caption);
    inner.appendChild(closeBtn);
    box.appendChild(inner);
    document.body.appendChild(box);

    return function openLightbox(src, text) {
      img.src = src;
      img.alt = text || "";
      caption.textContent = text || "";
      box.classList.add("open");
    };
  }

  function renderHeader(data) {
    document.title = data.name + " | Beyond Views";

    const bannerEl = document.getElementById("hub-banner");
    if (bannerEl) {
      if (data.banner) {
        bannerEl.src = data.banner;
        bannerEl.alt = data.name + " banner";
      } else {
        bannerEl.style.display = "none";
      }
    }

    const avatarEl = document.getElementById("hub-avatar");
    if (avatarEl) {
      if (data.avatar) {
        avatarEl.src = data.avatar;
        avatarEl.alt = data.name;
      } else {
        avatarEl.style.display = "none";
      }
    }

    const titleEl = document.getElementById("hub-name");
    if (titleEl) titleEl.textContent = data.name;

    const tagEl = document.getElementById("hub-tagline");
    if (tagEl) tagEl.textContent = data.tagline || "";

    const actionsEl = document.getElementById("hub-actions");
    if (actionsEl && data.socials) {
      actionsEl.innerHTML = "";
      if (data.socials.youtube) {
        const yt = el("a", "btn btn-primary", "YouTube Channel");
        yt.href = data.socials.youtube;
        yt.target = "_blank";
        yt.rel = "noopener noreferrer";
        yt.addEventListener("click", function () {
          trackEvent(data.slug, "outbound_click", "youtube");
        });
        actionsEl.appendChild(yt);
      }
      if (data.socials.secondChannel) {
        const sc = el("a", "btn", data.socials.secondChannelLabel || "Second Channel");
        sc.href = data.socials.secondChannel;
        sc.addEventListener("click", function () {
          trackEvent(data.slug, "outbound_click", "second_channel");
        });
        actionsEl.appendChild(sc);
      }
    }

    const navEl = document.getElementById("hub-nav");
    if (navEl && Array.isArray(data.nav)) {
      navEl.innerHTML = "";
      data.nav.forEach(function (item) {
        const link = el("a", item.id === PAGE_ID ? "active" : "", item.label);
        link.href = item.href;
        navEl.appendChild(link);
      });
    }

    const footerName = document.getElementById("footer-creator");
    if (footerName) footerName.textContent = data.name;
  }

  function renderHome(data, openLightbox) {
    const featSlot = document.getElementById("featured-video");
    if (featSlot && data.featuredVideo) {
      featSlot.innerHTML = "";
      featSlot.appendChild(
        createVideoCard(
          {
            youtubeId: data.featuredVideo.youtubeId,
            title: data.featuredVideo.title,
            notes: data.featuredVideo.summary,
            date: "Featured"
          },
          data.slug
        )
      );
    }

    const seriesSlot = document.getElementById("home-series");
    if (seriesSlot && Array.isArray(data.series)) {
      seriesSlot.innerHTML = "";
      data.series.slice(0, 3).forEach(function (s) {
        const card = el("article", "card");
        card.appendChild(el("span", "badge", s.videos.length + " videos"));
        card.appendChild(el("h3", "", s.title));
        card.appendChild(el("p", "", s.description || ""));
        const link = el("a", "btn", "Browse Series");
        link.href = "videos.html#" + encodeURIComponent(s.id);
        card.appendChild(link);
        seriesSlot.appendChild(card);
      });
    }

    const gallerySlot = document.getElementById("home-gallery");
    if (gallerySlot && Array.isArray(data.galleries) && data.galleries.length > 0) {
      gallerySlot.innerHTML = "";
      const previewPhotos = data.galleries[0].photos.slice(0, 3);
      previewPhotos.forEach(function (p) {
        const fig = el("figure", "card photo-card");
        const img = document.createElement("img");
        img.src = p.src;
        img.alt = p.caption || "";
        img.loading = "lazy";
        img.addEventListener("click", function () {
          trackEvent(data.slug, "gallery_view", data.galleries[0].id);
          openLightbox(p.src, p.caption);
        });
        const cap = el("figcaption", "", p.caption || "");
        fig.appendChild(img);
        fig.appendChild(cap);
        gallerySlot.appendChild(fig);
      });
    }
  }

  function renderVideos(data) {
    const filterBar = document.getElementById("series-filters");
    const container = document.getElementById("videos-list");
    if (!container || !Array.isArray(data.series)) return;

    function draw(selectedId) {
      container.innerHTML = "";
      data.series
        .filter(function (s) {
          return selectedId === "all" || s.id === selectedId;
        })
        .forEach(function (s) {
          const sec = el("section", "section");
          sec.id = s.id;
          const head = el("div", "section-header");
          head.appendChild(el("h2", "", s.title));
          if (s.description) head.appendChild(el("span", "badge", s.description));
          sec.appendChild(head);

          const grid = el("div", "grid-2");
          s.videos.forEach(function (v) {
            grid.appendChild(createVideoCard(v, data.slug));
          });
          sec.appendChild(grid);
          container.appendChild(sec);
        });
    }

    if (filterBar) {
      filterBar.innerHTML = "";
      const allBtn = el("button", "btn btn-primary", "All Series");
      allBtn.type = "button";
      allBtn.addEventListener("click", function () {
        draw("all");
      });
      filterBar.appendChild(allBtn);

      data.series.forEach(function (s) {
        const b = el("button", "btn", s.title);
        b.type = "button";
        b.addEventListener("click", function () {
          draw(s.id);
        });
        filterBar.appendChild(b);
      });
    }

    draw("all");
  }

  function renderGallery(data, openLightbox) {
    const container = document.getElementById("gallery-list");
    if (!container || !Array.isArray(data.galleries)) return;

    container.innerHTML = "";
    data.galleries.forEach(function (album) {
      const sec = el("section", "section");
      sec.id = album.id;
      const head = el("div", "section-header");
      head.appendChild(el("h2", "", album.title));
      if (album.description) {
        const p = el("p", "", album.description);
        p.style.color = "var(--muted)";
        p.style.margin = "0 0 1rem";
        sec.appendChild(head);
        sec.appendChild(p);
      } else {
        sec.appendChild(head);
      }

      const grid = el("div", "grid-3");
      album.photos.forEach(function (photo) {
        const fig = el("figure", "card photo-card");
        const img = document.createElement("img");
        img.src = photo.src;
        img.alt = photo.caption || album.title;
        img.loading = "lazy";
        img.addEventListener("click", function () {
          trackEvent(data.slug, "gallery_view", album.id);
          openLightbox(photo.src, photo.caption);
        });
        fig.appendChild(img);
        fig.appendChild(el("figcaption", "", photo.caption || ""));
        grid.appendChild(fig);
      });

      sec.appendChild(grid);
      container.appendChild(sec);
    });
  }

  function renderAbout(data) {
    const bioEl = document.getElementById("about-bio");
    const gearEl = document.getElementById("about-gear");
    const highlightsEl = document.getElementById("about-highlights");

    if (bioEl && data.about && Array.isArray(data.about.paragraphs)) {
      bioEl.innerHTML = "";
      data.about.paragraphs.forEach(function (text) {
        bioEl.appendChild(el("p", "", text));
      });
    }

    if (gearEl && data.about && Array.isArray(data.about.setup)) {
      gearEl.innerHTML = "";
      data.about.setup.forEach(function (item) {
        const li = el("li", "", item);
        li.style.marginBottom = "0.45rem";
        gearEl.appendChild(li);
      });
    }

    if (highlightsEl && data.about && Array.isArray(data.about.highlights)) {
      highlightsEl.innerHTML = "";
      data.about.highlights.forEach(function (h) {
        const card = el("div", "card");
        card.appendChild(el("h3", "", h.title));
        card.appendChild(el("p", "", h.detail));
        highlightsEl.appendChild(card);
      });
    }
  }

  function renderContact(data) {
    const noteEl = document.getElementById("contact-note");
    const linksEl = document.getElementById("contact-links");
    if (noteEl && data.contact) {
      noteEl.textContent = data.contact.note || "";
    }
    if (linksEl && data.contact && Array.isArray(data.contact.channels)) {
      linksEl.innerHTML = "";
      data.contact.channels.forEach(function (ch) {
        const card = el("div", "card");
        card.appendChild(el("h3", "", ch.label));
        card.appendChild(el("p", "", ch.detail));
        if (ch.href) {
          const a = el("a", "btn", ch.actionLabel || "Open");
          a.href = ch.href;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          card.appendChild(a);
        }
        linksEl.appendChild(card);
      });
    }
  }

  fetch("creator.json")
    .then(function (res) {
      if (!res.ok) throw new Error("Failed to load creator.json");
      return res.json();
    })
    .then(function (data) {
      renderHeader(data);
      const openLightbox = setupLightbox();
      if (PAGE_ID === "home") renderHome(data, openLightbox);
      if (PAGE_ID === "videos") renderVideos(data);
      if (PAGE_ID === "gallery") renderGallery(data, openLightbox);
      if (PAGE_ID === "about") renderAbout(data);
      if (PAGE_ID === "contact") renderContact(data);
      trackEvent(data.slug, "page_view", PAGE_ID);
    })
    .catch(function (err) {
      console.error(err);
    });
})();
