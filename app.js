(function(){
  // Orientation-Aware Left Navigation Rail
  var openNavBtn = document.getElementById('openSideNav');
  var railToggleBtn = document.getElementById('railToggleBtn');
  var navBackdrop = document.getElementById('navBackdrop');
  var RAIL_KEY = 'bv_rail_state_v1';

  function isLandscapeWide(){
    return window.innerWidth >= 960 && window.innerWidth > window.innerHeight;
  }

  function applyRailMode(){
    var pref = null;
    try { pref = localStorage.getItem(RAIL_KEY); } catch(e){}

    if (isLandscapeWide()){
      document.body.classList.remove('nav-open');
      document.body.classList.add('rail-docked');
      var mini = (pref === 'mini');
      document.body.classList.toggle('rail-mini', mini);
      railToggleBtn.textContent = mini ? '›' : '‹';
      railToggleBtn.title = mini ? 'Expand left navigation' : 'Minimize left navigation';
      openNavBtn.setAttribute('aria-expanded', mini ? 'false' : 'true');
    } else {
      document.body.classList.remove('rail-docked', 'rail-mini');
      railToggleBtn.textContent = '✕';
      railToggleBtn.title = 'Close navigation';
      openNavBtn.setAttribute('aria-expanded', document.body.classList.contains('nav-open') ? 'true' : 'false');
    }
  }

  openNavBtn.addEventListener('click', function(){
    if (isLandscapeWide()){
      var nextMini = !document.body.classList.contains('rail-mini');
      try { localStorage.setItem(RAIL_KEY, nextMini ? 'mini' : 'expanded'); } catch(e){}
      applyRailMode();
    } else {
      var nextOpen = !document.body.classList.contains('nav-open');
      document.body.classList.toggle('nav-open', nextOpen);
      openNavBtn.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
    }
  });

  railToggleBtn.addEventListener('click', function(){
    if (isLandscapeWide()){
      var nextMini = !document.body.classList.contains('rail-mini');
      try { localStorage.setItem(RAIL_KEY, nextMini ? 'mini' : 'expanded'); } catch(e){}
      applyRailMode();
    } else {
      document.body.classList.remove('nav-open');
      openNavBtn.setAttribute('aria-expanded', 'false');
    }
  });

  navBackdrop.addEventListener('click', function(){
    document.body.classList.remove('nav-open');
    openNavBtn.setAttribute('aria-expanded', 'false');
  });

  document.querySelectorAll('.side-jump').forEach(function(a){
    a.addEventListener('click', function(){
      if (!isLandscapeWide()){
        document.body.classList.remove('nav-open');
        openNavBtn.setAttribute('aria-expanded', 'false');
      }
    });
  });

  window.addEventListener('resize', applyRailMode);
  window.addEventListener('orientationchange', applyRailMode);
  applyRailMode();

  // Width toggle (defaults to 100% width)
  var widthBtn = document.getElementById('toggleWidthBtn');
  var widthLbl = document.getElementById('widthLbl');
  var WIDTH_KEY = 'bv_constrained_width_v1';
  function applyWidthPref(constrained){
    document.body.classList.toggle('constrained-width', constrained);
    if (widthLbl) widthLbl.textContent = constrained ? 'Width: Max 1240px' : 'Width: Full Screen';
  }
  var initialConstrained = false;
  try { initialConstrained = localStorage.getItem(WIDTH_KEY) === '1'; } catch(e){}
  applyWidthPref(initialConstrained);
  widthBtn.addEventListener('click', function(){
    var next = !document.body.classList.contains('constrained-width');
    try { localStorage.setItem(WIDTH_KEY, next ? '1' : '0'); } catch(e){}
    applyWidthPref(next);
  });

  document.getElementById('topFab').addEventListener('click', function(){
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Saved / Watchlist state
  var SAVED_KEY = 'bv_saved_videos_v1';
  var savedIds = [];
  try {
    savedIds = JSON.parse(localStorage.getItem(SAVED_KEY) || '[]');
    if(!Array.isArray(savedIds)) savedIds = [];
  } catch(e){ savedIds = []; }

  function persistSaved(){
    try { localStorage.setItem(SAVED_KEY, JSON.stringify(savedIds)); } catch(e){}
    updateSavedCounter();
  }
  function isSaved(id){ return savedIds.indexOf(id) !== -1; }
  function toggleSaved(id){
    var idx = savedIds.indexOf(id);
    if(idx === -1) savedIds.push(id);
    else savedIds.splice(idx, 1);
    persistSaved();
  }
  function updateSavedCounter(){
    var el = document.getElementById('savedQuickBtn');
    if(el) el.textContent = '★ Saved (' + savedIds.length + ')';
  }

  // Watch progress state
  var PROG_KEY = 'bv_watch_progress_v1';
  var watchProg = {};
  try { watchProg = JSON.parse(localStorage.getItem(PROG_KEY) || '{}') || {}; } catch(e){ watchProg = {}; }

  function saveWatchProg(){
    try { localStorage.setItem(PROG_KEY, JSON.stringify(watchProg)); } catch(e){}
    updateWatchedCounter();
  }
  function getVideoRecord(id){ return watchProg[id] || null; }
  function getVideoPct(v){
    var rec = watchProg[v.id];
    if(!rec) return 0;
    if(rec.done) return 100;
    return Math.max(0, Math.min(100, Math.round(rec.pct || 0)));
  }
  function isWatched(v){
    var rec = watchProg[v.id];
    return Boolean(rec && (rec.done || (rec.pct || 0) >= 90));
  }
  function setVideoProgress(id, pct, markDone, curSec){
    var prev = watchProg[id] || { pct: 0, sec: 0, done: false };
    var bounded = Math.max(0, Math.min(100, Math.round(pct || 0)));
    var nextPct = markDone ? 100 : Math.max(prev.pct || 0, bounded);
    watchProg[id] = {
      pct: nextPct,
      sec: typeof curSec === 'number' && curSec > 0 ? Math.round(curSec) : (prev.sec || 0),
      done: Boolean(markDone || nextPct >= 90)
    };
    saveWatchProg();
  }
  function toggleVideoWatched(id){
    var cur = watchProg[id];
    if(cur && (cur.done || (cur.pct || 0) >= 90)){
      delete watchProg[id];
      saveWatchProg();
    } else {
      setVideoProgress(id, 100, true);
    }
  }
  function updateWatchedCounter(){
    var count = VIDEOS.filter(function(v){ return isWatched(v); }).length;
    var el = document.getElementById('watchedQuickBtn');
    if(el) el.textContent = '✓ Watched (' + count + ')';
  }

  // Auto-hide top bar on scroll down; reveal on scroll up
  (function(){
    var topbar = document.querySelector('.topbar');
    if(!topbar) return;
    var lastY = window.scrollY || 0;
    var ticking = false;
    window.addEventListener('scroll', function(){
      if(ticking) return;
      ticking = true;
      requestAnimationFrame(function(){
        var y = window.scrollY || 0;
        if(y <= 60) topbar.classList.remove('topbar-hidden');
        else if(y > lastY + 8) topbar.classList.add('topbar-hidden');
        else if(y < lastY - 6) topbar.classList.remove('topbar-hidden');
        lastY = y;
        ticking = false;
      });
    }, { passive: true });
  })();

  document.getElementById('clearProgressBtn').addEventListener('click', function(){
    watchProg = {};
    saveWatchProg();
    if (!isLandscapeWide()) document.body.classList.remove('nav-open');
    renderPlaylists();
    if(window.BVFeedback) window.BVFeedback.init(function(){ render(); });
    render();
  });

  function fmt(n){ return Number(n||0).toLocaleString('en-GB'); }
  function fmtDate(iso){
    var p = (iso||'').split('-'); if(p.length!==3) return iso;
    var m=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return parseInt(p[2],10)+' '+m[parseInt(p[1],10)-1]+' '+p[0];
  }
  function esc(s){ return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function ytThumb(id, hi){ return 'https://i.ytimg.com/vi/'+id+'/'+(hi?'maxresdefault':'hqdefault')+'.jpg'; }

  // Render Creator Hubs from creators.js
  (function renderCreatorHubs(){
    var grid = document.getElementById('creatorsGrid');
    if(!grid) return;
    var list = (typeof CREATORS !== 'undefined' && Array.isArray(CREATORS)) ? CREATORS : [];
    var active = list.filter(function(c){
      return c && c.active !== false && c.slug && c.slug !== 'adventures-of-ian';
    });
    var cards = active.map(function(c){
      var cover = c.coverYtId ? ytThumb(c.coverYtId, false) : ytThumb('OyPZyYy5a1c', false);
      var handle = c.handle ? (c.handle.charAt(0) === '@' ? c.handle : '@' + c.handle) : '';
      return '<a class="creator-card" href="./c/' + encodeURIComponent(c.slug) + '/">'
        + '<div class="creator-media"><img src="' + esc(cover) + '" alt="' + esc(c.name || c.slug) + '" loading="lazy">'
        + '<span class="creator-tag">' + esc(c.category || 'Creator Hub') + '</span></div>'
        + '<div class="creator-body">'
        + '<div class="creator-name">' + esc(c.name || c.slug) + '</div>'
        + (handle ? '<div class="creator-handle">' + esc(handle) + '</div>' : '')
        + '<div class="creator-bio">' + esc(c.bio || 'Curated video archive and playlists on Beyond Views.') + '</div>'
        + '<div class="creator-cta">Open creator hub →</div>'
        + '</div></a>';
    });

    cards.push(
      '<a class="creator-card creator-join" href="./creators/">'
      + '<div class="creator-name">Explore All Creators or Apply</div>'
      + '<div class="creator-bio">Browse the full Beyond Views creator directory or submit your YouTube channel for a dedicated, distraction-free hub.</div>'
      + '<div class="creator-cta">Go to Creators Directory →</div>'
      + '</a>'
    );

    grid.innerHTML = cards.join('');
  })();

  var HUB_LIST = (typeof HUBS !== 'undefined' && Array.isArray(HUBS)) ? HUBS : [];
  var FEAT_IDS = (typeof FEATURED_IDS !== 'undefined' && Array.isArray(FEATURED_IDS)) ? FEATURED_IDS : [];

  VIDEOS.forEach(function(v){
    var tLow = (v.t || '').toLowerCase();
    v.hubs = [];
    HUB_LIST.forEach(function(h){
      var inPl = (v.pl || []).some(function(p){ return h.playlists.indexOf(p) !== -1; });
      var inKw = h.keywords.some(function(k){ return tLow.indexOf(k) !== -1; });
      if(inPl || inKw) v.hubs.push(h.slug);
    });
  });

  var VIDEO_BY_ID = {};
  VIDEOS.forEach(function(v){ VIDEO_BY_ID[v.id] = v; });
  var PL_BY_NAME = {};
  PLAYLISTS.forEach(function(p){ PL_BY_NAME[p.t] = p; });
  var PL_THUMB = {};
  VIDEOS.forEach(function(v){ (v.pl || []).forEach(function(n){ if(!PL_THUMB[n]) PL_THUMB[n] = v.id; }); });

  // Hero & Flagship Backdrop Setup (Platform Front Door)
  var heroImg = document.getElementById('heroImg');
  var flagshipImg = document.getElementById('flagshipImg');
  var heroPlayBtn = document.getElementById('heroPlayBtn');
  var featuredVidId = (typeof HERO_CONFIG !== 'undefined' && HERO_CONFIG.featuredVideoId) ? HERO_CONFIG.featuredVideoId : 'OyPZyYy5a1c';
  var featuredLabel = (typeof HERO_CONFIG !== 'undefined' && HERO_CONFIG.featuredVideoLabel) ? HERO_CONFIG.featuredVideoLabel : 'Watch Flagship Film';

  heroPlayBtn.textContent = "▶ " + featuredLabel;
  if(typeof HERO_CONFIG !== 'undefined' && HERO_CONFIG.heroImageUrl){
    heroImg.src = HERO_CONFIG.heroImageUrl;
    if(flagshipImg) flagshipImg.src = HERO_CONFIG.heroImageUrl;
  } else {
    heroImg.src = ytThumb(featuredVidId, true);
    heroImg.onerror = function(){ this.src = ytThumb(featuredVidId, false); };
    if(flagshipImg){
      flagshipImg.src = ytThumb(featuredVidId, true);
      flagshipImg.onerror = function(){ this.src = ytThumb(featuredVidId, false); };
    }
  }
  heroPlayBtn.addEventListener('click', function(){
    var v = VIDEO_BY_ID[featuredVidId];
    openVideoModal(featuredVidId, v ? v.t : featuredLabel);
  });

  function playRandomVideo(){
    if(!VIDEOS.length) return;
    if (!isLandscapeWide()) document.body.classList.remove('nav-open');
    var pick = VIDEOS[Math.floor(Math.random() * VIDEOS.length)];
    openVideoModal(pick.id, pick.t);
  }
  document.getElementById('topRandomBtn').addEventListener('click', playRandomVideo);
  document.getElementById('sideRandomBtn').addEventListener('click', playRandomVideo);

  // Stats mirrored into Top Bar Strip
  document.getElementById('sideArchiveCount').textContent = 'Flagship Archive (' + VIDEOS.length + ')';
  var longCount = VIDEOS.filter(function(v){ return !v.short; }).length;
  var totalViews = VIDEOS.reduce(function(acc, v){ return acc + (v.views||0); }, 0);
  var totalPhotos = GALLERIES.reduce(function(acc, g){ return acc + (g.photos ? g.photos.length : 0); }, 0);
  var creatorCount = (typeof CREATORS !== 'undefined' && Array.isArray(CREATORS))
    ? CREATORS.filter(function(c){ return c && c.active !== false; }).length
    : 1;
  var statItems = [
    { v: fmt(creatorCount), l: "creators" },
    { v: fmt(VIDEOS.length), l: "flagship items" },
    { v: fmt(longCount), l: "films" },
    { v: fmt(PLAYLISTS.length), l: "playlists" },
    { v: totalPhotos ? fmt(totalPhotos) : fmt(totalViews), l: totalPhotos ? "R2 photos" : "views" }
  ];
  document.getElementById('topbarStatsStrip').innerHTML = statItems.map(function(x){
    return '<span class="top-stat-pill"><strong>' + x.v + '</strong> ' + x.l + '</span>';
  }).join('');

  function photoUrl(folder, file, v){
    if(v==='thumb') return MEDIA_BASE+'/'+folder+'/thumb/'+file;
    if(v==='full') return MEDIA_BASE+'/'+folder+'/full/'+file;
    return MEDIA_BASE+'/'+folder+'/'+file;
  }

  function renderVideoCard(v, compact){
    var saved = isSaved(v.id);
    var watched = isWatched(v);
    var pct = getVideoPct(v);
    var progBar = pct > 0
      ? '<span class="prog-track" title="'+pct+'% watched"><span class="prog-fill" style="width:'+pct+'%"></span></span>'
      : '';

    var thumb = '<button type="button" class="thumb" data-play-id="'+esc(v.id)+'" data-play-title="'+esc(v.t)+'" aria-label="Play '+esc(v.t)+'">'
      + '<img src="'+ytThumb(v.id, false)+'" alt="'+esc(v.t)+'" loading="lazy" decoding="async">'
      + '<span class="play-overlay"><span class="play-circle">▶</span></span>'
      + (v.short ? '<span class="short-badge">Short</span>' : '')
      + '<span class="dur">'+esc(v.len)+'</span>'
      + progBar + '</button>';

    var actionBtns = '<div class="card-btns">'
      + '<button type="button" class="watch-btn '+(watched?'done':'')+'" data-done-id="'+esc(v.id)+'" title="'+(watched?'Watched — click to reset':'Mark as watched')+'" aria-pressed="'+(watched?'true':'false')+'">'+(watched?'✓ Watched':'✓')+'</button>'
      + '<button type="button" class="save-btn '+(saved?'saved':'')+'" data-save-id="'+esc(v.id)+'" title="'+(saved?'Remove from saved':'Save for later')+'" aria-pressed="'+(saved?'true':'false')+'">'+(saved?'★':'☆')+'</button>'
      + '</div>';

    var pctLabel = pct > 0 ? '<span>'+pct+'% watched</span>' : '';

    var plBlock = '';
    if(!compact){
      if(v.pl && v.pl.length){
        var chips = v.pl.map(function(n){
          var rec = PL_BY_NAME[n];
          var ext = rec ? '<a class="pl-ext" href="'+esc(rec.url)+'" target="_blank" rel="noopener noreferrer" title="Open playlist on YouTube">↗</a>' : '';
          return '<span class="pl-chip"><button type="button" class="pl-filter" data-pl="'+esc(n)+'">'+esc(n)+'</button>'+ext+'</span>';
        }).join('');
        plBlock = '<div class="pl-links"><div class="tags">'+chips+'</div></div>';
      } else {
        plBlock = '<div class="pl-links"><span class="no-pl">Standalone film</span></div>';
      }
    }

    return '<article class="vid">' + thumb
      + '<div class="vid-body">'
      + '<div class="vid-top-row"><button type="button" class="vid-title" data-play-id="'+esc(v.id)+'" data-play-title="'+esc(v.t)+'">'+esc(v.t)+'</button>'+actionBtns+'</div>'
      + '<div class="meta"><span>'+fmtDate(v.d)+'</span><span>'+fmt(v.views)+' views</span>'+pctLabel
      + '<a class="yt-direct" href="'+esc(v.url)+'" target="_blank" rel="noopener noreferrer">YouTube ↗</a></div>'
      + plBlock + '</div></article>';
  }

  // Destination Hubs
  var hubsGrid = document.getElementById('hubsGrid');
  var hubSelect = document.getElementById('hubFilter');

  HUB_LIST.forEach(function(h){
    var opt = document.createElement('option');
    opt.value = h.slug;
    opt.textContent = h.title;
    hubSelect.appendChild(opt);
  });

  hubsGrid.innerHTML = HUB_LIST.map(function(h){
    var count = VIDEOS.filter(function(v){ return v.hubs.indexOf(h.slug) !== -1; }).length;
    var gal = GALLERIES.find(function(g){ return g.hub === h.slug; });
    var cover = (gal && gal.photos && gal.photos.length)
      ? photoUrl(gal.folder, typeof gal.photos[0] === 'string' ? gal.photos[0] : gal.photos[0].file, 'thumb')
      : ytThumb(h.coverYtId, false);
    return '<button type="button" class="hub-card" data-hub-slug="'+esc(h.slug)+'">'
      + '<div class="hub-media"><img src="'+esc(cover)+'" alt="'+esc(h.title)+'" loading="lazy">'
      + '<span class="hub-pill">'+esc(h.badge)+'</span>'
      + '<span class="hub-count">'+count+' videos'+(gal && gal.photos && gal.photos.length ? ' · '+gal.photos.length+' photos' : '')+'</span></div>'
      + '<div class="hub-body"><div class="hub-title">'+esc(h.title)+'</div>'
      + '<div class="hub-sub">'+esc(h.subtitle)+'</div>'
      + '<div class="hub-cta">Open collection →</div></div></button>';
  }).join('');

  var hubDrawer = document.getElementById('hubDrawer');
  var activeHubSlug = null;

  function closeHubDrawer(fromPop){
    document.body.classList.remove('collection-mode');
    hubDrawer.classList.remove('open');
    activeHubSlug = null;
    document.querySelectorAll('.hub-card').forEach(function(c){ c.classList.remove('active-hub'); });
    if(!fromPop && location.hash.indexOf('#collection/') === 0){
      history.pushState(null, '', location.pathname + location.search);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openHubDrawer(slug, skipPush){
    var h = HUB_LIST.find(function(x){ return x.slug === slug; });
    if(!h) return;
    activeHubSlug = slug;
    document.querySelectorAll('.hub-card').forEach(function(c){
      c.classList.toggle('active-hub', c.getAttribute('data-hub-slug') === slug);
    });
    document.getElementById('drawerTitle').textContent = h.title;
    document.getElementById('drawerDesc').textContent = h.subtitle;

    var gal = GALLERIES.find(function(g){ return g.hub === slug; });
    var pBlock = document.getElementById('drawerPhotosBlock');
    if(gal && gal.photos && gal.photos.length){
      var fullLink = gal.fullAlbumUrl
        ? ' <a class="gal-ext" href="'+esc(gal.fullAlbumUrl)+'" target="_blank" rel="noopener noreferrer" style="margin-left:10px">Open full album ↗</a>'
        : '';
      pBlock.innerHTML = '<div style="font-weight:700;font-size:.92rem;margin-bottom:10px">Photo Gallery ('+gal.photos.length+' photos)'+fullLink+'</div>'
        + '<div class="gal-thumbs" style="grid-template-columns:repeat(auto-fill,minmax(140px,1fr))">'
        + gal.photos.map(function(item, idx){
            var fname = typeof item === 'string' ? item : item.file;
            return '<button type="button" class="gal-mini" data-open-gal="'+esc(gal.id)+'" data-photo-idx="'+idx+'"><img src="'+esc(photoUrl(gal.folder, fname, 'thumb'))+'" alt="" loading="lazy"></button>';
          }).join('')
        + '</div>';
    } else {
      pBlock.innerHTML = '';
    }

    var matched = VIDEOS.filter(function(v){ return v.hubs.indexOf(slug) !== -1; });
    var playAllBtn = document.getElementById('drawerPlayAllBtn');
    if(playAllBtn){
      playAllBtn.style.display = matched.length ? '' : 'none';
      playAllBtn.onclick = function(){
        if(!matched.length) return;
        playQueue = matched.map(function(v){ return { id: v.id, title: v.t }; });
        playQueueIndex = 0;
        playQueueLabel = h.title;
        playQueueAt(0);
      };
    }
    document.getElementById('drawerVideosGrid').innerHTML = matched.map(function(v){
      return renderVideoCard(v, false);
    }).join('');

    document.body.classList.add('collection-mode');
    hubDrawer.classList.add('open');
    if(!skipPush){
      history.pushState({ hub: slug }, '', '#collection/' + encodeURIComponent(slug));
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  hubsGrid.addEventListener('click', function(e){
    var card = e.target.closest('[data-hub-slug]');
    if(!card) return;
    openHubDrawer(card.getAttribute('data-hub-slug'));
  });

  document.getElementById('closeDrawerBtn').addEventListener('click', function(){
    closeHubDrawer(false);
  });

  window.addEventListener('popstate', function(){
    if(location.hash.indexOf('#collection/') === 0){
      var slug = decodeURIComponent(location.hash.slice('#collection/'.length));
      openHubDrawer(slug, true);
    } else if(document.body.classList.contains('collection-mode')){
      closeHubDrawer(true);
    }
  });

  if(location.hash.indexOf('#collection/') === 0){
    openHubDrawer(decodeURIComponent(location.hash.slice('#collection/'.length)), true);
  }

  document.getElementById('drawerFilterAllBtn').addEventListener('click', function(){
    if(!activeHubSlug) return;
    hubSelect.value = activeHubSlug;
    render();
    document.getElementById('archive').scrollIntoView({ behavior: 'smooth' });
  });

  // Featured Shelf
  var featVideos = FEAT_IDS.map(function(id){ return VIDEO_BY_ID[id]; }).filter(Boolean);
  document.getElementById('featuredGrid').innerHTML = featVideos.map(function(v){
    return renderVideoCard(v, true);
  }).join('');

  // R2 Photo Galleries Grid
  var galleriesGrid = document.getElementById('galleriesGrid');
  galleriesGrid.innerHTML = GALLERIES.map(function(g){
    var hasPhotos = g.photos && g.photos.length > 0;
    var coverSrc = hasPhotos
      ? photoUrl(g.folder, typeof g.photos[0] === 'string' ? g.photos[0] : g.photos[0].file, 'thumb')
      : ytThumb(g.coverYtId, false);

    var driveLink = g.fullAlbumUrl
      ? '<a class="gal-ext" href="'+esc(g.fullAlbumUrl)+'" target="_blank" rel="noopener noreferrer">Full album ↗</a>'
      : '';

    var footerHtml;
    if(hasPhotos){
      footerHtml = '<div class="gal-thumbs">' + g.photos.slice(0, 4).map(function(item, idx){
        var fname = typeof item === 'string' ? item : item.file;
        return '<button type="button" class="gal-mini" data-open-gal="'+esc(g.id)+'" data-photo-idx="'+idx+'" title="Open gallery"><img src="'+esc(photoUrl(g.folder, fname, 'thumb'))+'" alt="" loading="lazy"></button>';
      }).join('') + '</div>';
    } else {
      footerHtml = '<div class="gal-placeholder">Upload photos to <code>'+esc(g.folder)+'/</code> in R2 &amp; add filenames in <code>galleries.js</code>.</div>';
    }

    return '<article class="gal-card">'
      + '<div class="gal-cover"><img src="'+esc(coverSrc)+'" alt="'+esc(g.title)+'" loading="lazy">'
      + '<span class="gal-status">'+(hasPhotos ? g.photos.length + ' R2 Photos' : 'R2 Album Slot')+'</span></div>'
      + '<div class="gal-body"><div class="gal-meta">'+esc(g.location)+' · '+esc(g.date)+'</div>'
      + '<div class="gal-title">'+esc(g.title)+'</div>'
      + '<div class="gal-desc">'+esc(g.description)+'</div>'
      + footerHtml
      + (driveLink ? '<div class="gal-footer-row"><span></span>'+driveLink+'</div>' : '')
      + '</div></article>';
  }).join('');

  // Playlist Progress Calculation & Rendering
  function getPlaylistProgress(playlistTitle, totalCount){
    var matching = VIDEOS.filter(function(v){ return (v.pl || []).indexOf(playlistTitle) !== -1; });
    var denom = Math.max(totalCount || 0, matching.length, 1);
    var sumRatio = 0;
    var completed = 0;
    matching.forEach(function(v){
      var p = getVideoPct(v);
      sumRatio += p / 100;
      if(p >= 90) completed += 1;
    });
    var pct = Math.min(100, Math.round((sumRatio / denom) * 100));
    return { pct: pct, completed: completed, total: denom };
  }

  function renderPlaylists(){
    document.getElementById('plCountBadge').textContent = PLAYLISTS.length + ' Playlists';
    document.getElementById('playlists').innerHTML = PLAYLISTS.map(function(p){
      var tid = PL_THUMB[p.t];
      var pp = getPlaylistProgress(p.t, p.n);
      var thumb = tid ? '<img class="pl-thumb" src="'+ytThumb(tid, false)+'" alt="" loading="lazy" decoding="async">' : '<span class="pl-thumb-empty">▶</span>';
      return '<a class="pl" href="'+esc(p.url)+'" target="_blank" rel="noopener noreferrer">'+thumb
        + '<span class="pl-body"><span class="pl-title">'+esc(p.t)+'</span>'
        + '<span class="pl-meta" style="display:block">'+p.n+' videos · '+pp.completed+'/'+pp.total+' watched ('+pp.pct+'%)'+(p.views?' · '+fmt(p.views)+' views':'')+'</span>'
        + '<span class="pl-prog"><span style="width:'+pp.pct+'%"></span></span></span>'
        + '<span class="pl-arrow">›</span></a>';
    }).join('');
  }

  // Archive Filters
  var plNames = {};
  VIDEOS.forEach(function(v){ (v.pl || []).forEach(function(n){ plNames[n]=true; }); });
  PLAYLISTS.forEach(function(p){ plNames[p.t]=true; });
  var plFilter = document.getElementById('plFilter');
  var sep = document.createElement('option'); sep.disabled = true; sep.textContent = '── Individual playlists ──';
  plFilter.appendChild(sep);
  Object.keys(plNames).sort(function(a,b){ return a.localeCompare(b); }).forEach(function(n){
    var o = document.createElement('option'); o.value = n; o.textContent = n; plFilter.appendChild(o);
  });

  var qEl = document.getElementById('q'), typeEl = document.getElementById('typeFilter'), lenEl = document.getElementById('lenFilter'), sortEl = document.getElementById('sortBy');
  var videosEl = document.getElementById('videos'), countEl = document.getElementById('countLine'), emptyEl = document.getElementById('emptyBox');
  var qBtns = document.querySelectorAll('[data-quick]');
  var savedOnly = false;
  var watchedOnly = false;

  function syncQuick(){
    var pl = plFilter.value, type = typeEl.value, hub = hubSelect.value, len = lenEl.value;
    var active = 'all';
    if(savedOnly) active = '__saved__';
    else if(watchedOnly) active = '__watched__';
    else if(pl === '__none__') active = '__none__';
    else if(pl === '__any__') active = '__any__';
    else if(!pl && !hub && !len && type === 'short') active = 'short';
    else if(!pl && !hub && !len && type === 'video') active = 'video';
    else if(!pl && !hub && !len && !type) active = 'all';
    else active = '';
    qBtns.forEach(function(b){ b.classList.toggle('active', b.getAttribute('data-quick') === active); });
  }

  function render(){
    var q = qEl.value.trim().toLowerCase();
    var hub = hubSelect.value;
    var pl = plFilter.value;
    var type = typeEl.value;
    var len = lenEl.value;

    var list = VIDEOS.filter(function(v){
      if(savedOnly && !isSaved(v.id)) return false;
      if(watchedOnly && !isWatched(v)) return false;
      if(q && (v.t || '').toLowerCase().indexOf(q) === -1) return false;
      if(hub && (!v.hubs || v.hubs.indexOf(hub) === -1)) return false;
      if(pl === '__none__' && (v.pl || []).length !== 0) return false;
      if(pl === '__any__' && (v.pl || []).length === 0) return false;
      if(pl && pl !== '__none__' && pl !== '__any__' && (!v.pl || v.pl.indexOf(pl) === -1)) return false;
      if(type === 'short' && !v.short) return false;
      if(type === 'video' && v.short) return false;
      if(len === 'under2' && !(v.sec < 120)) return false;
      if(len === '2to15' && !(v.sec >= 120 && v.sec <= 900)) return false;
      if(len === 'over15' && !(v.sec > 900)) return false;
      return true;
    });

    var sort = sortEl.value;
    list = list.slice();
    if(sort === 'new') list.sort(function(a,b){ return (b.d||'').localeCompare(a.d||''); });
    if(sort === 'old') list.sort(function(a,b){ return (a.d||'').localeCompare(b.d||''); });
    if(sort === 'views') list.sort(function(a,b){ return (b.views||0) - (a.views||0); });
    if(sort === 'views_asc') list.sort(function(a,b){ return (a.views||0) - (b.views||0); });
    if(sort === 'long') list.sort(function(a,b){ return (b.sec||0) - (a.sec||0); });
    if(sort === 'shortdur') list.sort(function(a,b){ return (a.sec||0) - (b.sec||0); });

    countEl.innerHTML = 'Showing <strong>'+list.length+'</strong> of '+VIDEOS.length+' flagship videos';
    syncQuick();

    if(!list.length){
      videosEl.innerHTML = '';
      emptyEl.innerHTML = '<div class="empty">No videos match those filters. Try a broader search or click Reset filters.</div>';
      return;
    }
    emptyEl.innerHTML = '';
    videosEl.innerHTML = list.map(function(v){ return renderVideoCard(v, false); }).join('');
  }

  [qEl, hubSelect, plFilter, typeEl, lenEl, sortEl].forEach(function(el){
    el.addEventListener('input', function(){ savedOnly = false; watchedOnly = false; render(); });
    el.addEventListener('change', function(){ savedOnly = false; watchedOnly = false; render(); });
  });

  qBtns.forEach(function(btn){
    btn.addEventListener('click', function(){
      var k = this.getAttribute('data-quick');
      savedOnly = false;
      watchedOnly = false;
      if(k === 'all'){ hubSelect.value = ''; plFilter.value = ''; typeEl.value = ''; lenEl.value = ''; }
      else if(k === '__saved__'){ savedOnly = true; }
      else if(k === '__watched__'){ watchedOnly = true; }
      else if(k === '__any__' || k === '__none__'){ plFilter.value = k; typeEl.value = ''; }
      else if(k === 'video' || k === 'short'){ plFilter.value = ''; typeEl.value = k; }
      render();
    });
  });

  document.getElementById('clearBtn').addEventListener('click', function(){
    savedOnly = false; watchedOnly = false;
    qEl.value = ''; hubSelect.value = ''; plFilter.value = ''; typeEl.value = ''; lenEl.value = ''; sortEl.value = 'new';
    render();
  });

  // In-Page Video Modal + YouTube IFrame API Progress Listener
  var videoModal = document.getElementById('videoModal');
  var vmFrameWrap = document.getElementById('vmFrameWrap');
  var activePlayId = null;

  var playQueue = [];
  var playQueueIndex = -1;
  var playQueueLabel = "";

  function syncQueueBar(){
    var bar = document.getElementById('bvQueueBar');
    var lbl = document.getElementById('bvQueueLabel');
    var prevBtn = document.getElementById('bvPrevBtn');
    var nextBtn = document.getElementById('bvNextBtn');
    if(!bar) return;
    if(playQueue.length > 1 && playQueueIndex >= 0){
      bar.style.display = 'flex';
      lbl.textContent = (playQueueLabel ? playQueueLabel + ' · ' : '') + 'Video ' + (playQueueIndex + 1) + ' of ' + playQueue.length;
      if(prevBtn) prevBtn.disabled = (playQueueIndex <= 0);
      if(nextBtn) nextBtn.disabled = (playQueueIndex >= playQueue.length - 1);
    } else {
      bar.style.display = 'none';
    }
  }

  function playQueueAt(idx){
    if(idx < 0 || idx >= playQueue.length) return;
    playQueueIndex = idx;
    var item = playQueue[idx];
    openVideoModal(item.id, item.title, true);
  }

  function openVideoModal(id, title, keepQueue){
    if(!keepQueue){
      if(activeHubSlug){
        var hubItems = VIDEOS.filter(function(v){ return v.hubs.indexOf(activeHubSlug) !== -1; });
        var foundIdx = hubItems.findIndex(function(v){ return v.id === id; });
        if(foundIdx !== -1){
          var hObj = HUB_LIST.find(function(x){ return x.slug === activeHubSlug; });
          playQueue = hubItems.map(function(v){ return { id: v.id, title: v.t }; });
          playQueueIndex = foundIdx;
          playQueueLabel = hObj ? hObj.title : 'Collection';
        } else {
          playQueue = [];
          playQueueIndex = -1;
          playQueueLabel = "";
        }
      } else {
        playQueue = [];
        playQueueIndex = -1;
        playQueueLabel = "";
      }
    }
    syncQueueBar();

    activePlayId = id;
    if(window.BVFeedback) window.BVFeedback.renderWidget(document.getElementById('bvFeedbackBox'), { itemId: id, itemType: 'video' });
    var rec = getVideoRecord(id);
    var startParam = (rec && rec.sec > 5 && !rec.done) ? '&start=' + encodeURIComponent(rec.sec) : '';
    document.getElementById('vmTitle').textContent = title || 'Watch Video';
    document.getElementById('vmYtLink').href = 'https://www.youtube.com/watch?v=' + encodeURIComponent(id);
    vmFrameWrap.innerHTML = '<iframe id="bvYtFrame" src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(id)+'?autoplay=1&rel=0&enablejsapi=1'+startParam+'" title="'+esc(title)+'" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>';
    videoModal.classList.add('open');

    var iframe = document.getElementById('bvYtFrame');
    if(iframe){
      iframe.addEventListener('load', function(){
        try {
          iframe.contentWindow.postMessage(JSON.stringify({ event: 'listening' }), '*');
          iframe.contentWindow.postMessage(JSON.stringify({ event: 'command', func: 'addEventListener', args: ['onStateChange'] }), '*');
        } catch(e){}
      });
    }
  }

  window.addEventListener('message', function(e){
    if(!activePlayId || !videoModal.classList.contains('open')) return;
    try {
      var data = typeof e.data === 'string' ? JSON.parse(e.data) : e.data;
      if(data && data.event === 'onStateChange' && data.info === 0){
        setVideoProgress(activePlayId, 100, true);
        var autoEl = document.getElementById('bvAutoNext');
        if(autoEl && autoEl.checked && playQueue.length > 0 && playQueueIndex + 1 < playQueue.length){
          playQueueAt(playQueueIndex + 1);
        }
      }
    } catch(err){}
  });

  document.getElementById('bvPrevBtn').addEventListener('click', function(){
    if(playQueueIndex > 0) playQueueAt(playQueueIndex - 1);
  });
  document.getElementById('bvNextBtn').addEventListener('click', function(){
    if(playQueueIndex + 1 < playQueue.length) playQueueAt(playQueueIndex + 1);
  });

  function closeVideoModal(){
    videoModal.classList.remove('open');
    vmFrameWrap.innerHTML = '';
    activePlayId = null;
    playQueue = [];
    playQueueIndex = -1;
    playQueueLabel = "";
    syncQueueBar();
    renderPlaylists();
    render();
    document.getElementById('featuredGrid').innerHTML = featVideos.map(function(v){
      return renderVideoCard(v, true);
    }).join('');
  }
  document.getElementById('vmClose').addEventListener('click', closeVideoModal);
  videoModal.addEventListener('click', function(e){ if(e.target === videoModal) closeVideoModal(); });

  // Lightbox state
  var lbModal = document.getElementById('lbModal');
  var lbGallery = null, lbIndex = 0;

  function showLightboxSlide(){
    if(!lbGallery || !lbGallery.photos.length) return;
    var item = lbGallery.photos[lbIndex];
    var fname = typeof item === 'string' ? item : item.file;
    var cap = typeof item === 'string' ? lbGallery.title : (item.caption || lbGallery.title);
    var url = photoUrl(lbGallery.folder, fname, 'full');
    var rawUrl = (typeof item==='object' && item.driveUrl) ? item.driveUrl : (lbGallery.fullAlbumUrl || url);
    var reEl = document.getElementById('lbRawLink');
    document.getElementById('lbTitle').textContent = lbGallery.title;
    document.getElementById('lbImg').src = url;
    document.getElementById('lbImg').alt = cap;
    reEl.href = rawUrl;
    reEl.textContent = (typeof item==='object' && item.driveUrl) ? 'Open Google Drive Album ↗' : 'Full size ↗';
    document.getElementById('lbCapText').textContent = cap;
    document.getElementById('lbCounter').textContent = (lbIndex + 1) + ' / ' + lbGallery.photos.length;
  }

  function openLightbox(galId, idx){
    lbGallery = GALLERIES.find(function(g){ return g.id === galId; });
    if(!lbGallery || !lbGallery.photos.length) return;
    lbIndex = idx || 0;
    showLightboxSlide();
    lbModal.classList.add('open');
  }
  function closeLightbox(){ lbModal.classList.remove('open'); }

  document.getElementById('lbClose').addEventListener('click', closeLightbox);
  lbModal.addEventListener('click', function(e){ if(e.target === lbModal) closeLightbox(); });
  document.getElementById('lbPrev').addEventListener('click', function(){
    if(!lbGallery) return;
    lbIndex = (lbIndex - 1 + lbGallery.photos.length) % lbGallery.photos.length;
    showLightboxSlide();
  });
  document.getElementById('lbNext').addEventListener('click', function(){
    if(!lbGallery) return;
    lbIndex = (lbIndex + 1) % lbGallery.photos.length;
    showLightboxSlide();
  });

  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape'){
      if (!isLandscapeWide()) document.body.classList.remove('nav-open');
      closeVideoModal();
      closeLightbox();
    }
    if(lbModal.classList.contains('open')){
      if(e.key === 'ArrowLeft') document.getElementById('lbPrev').click();
      if(e.key === 'ArrowRight') document.getElementById('lbNext').click();
    }
  });

  document.body.addEventListener('click', function(e){
    var doneEl = e.target.closest('[data-done-id]');
    if(doneEl){
      e.preventDefault();
      toggleVideoWatched(doneEl.getAttribute('data-done-id'));
      renderPlaylists();
      render();
      document.getElementById('featuredGrid').innerHTML = featVideos.map(function(v){
        return renderVideoCard(v, true);
      }).join('');
      return;
    }
    var saveEl = e.target.closest('[data-save-id]');
    if(saveEl){
      e.preventDefault();
      toggleSaved(saveEl.getAttribute('data-save-id'));
      render();
      return;
    }
    var playEl = e.target.closest('[data-play-id]');
    if(playEl){
      e.preventDefault();
      openVideoModal(playEl.getAttribute('data-play-id'), playEl.getAttribute('data-play-title'));
      return;
    }
    var plBtn = e.target.closest('[data-pl]');
    if(plBtn){
      plFilter.value = plBtn.getAttribute('data-pl');
      render();
      document.getElementById('archive').scrollIntoView({ behavior: 'smooth' });
      return;
    }
    var galBtn = e.target.closest('[data-open-gal]');
    if(galBtn){
      openLightbox(galBtn.getAttribute('data-open-gal'), parseInt(galBtn.getAttribute('data-photo-idx'), 10) || 0);
    }
  });

  updateSavedCounter();
  updateWatchedCounter();
  renderPlaylists();
  render();
})();
