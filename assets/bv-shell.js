(function(){
  if(document.getElementById("sideNav") || window.__BV_SHELL_LOADED__) return;
  window.__BV_SHELL_LOADED__ = true;

  var p = location.pathname.replace(/\/+$/,"") || "/";
  function act(match){ return p === match || p === match + "/index.html" ? ' class="bv-sh-a active"' : ' class="bv-sh-a"'; }

  var css = [
    "body{padding-left:230px!important;transition:padding .15s}",
    ".bv-sh-aside{position:fixed;top:0;left:0;bottom:0;width:230px;z-index:950;background:#0b1120;border-right:1px solid rgba(148,163,184,.16);display:flex;flex-direction:column;padding:14px 10px;overflow-y:auto;font-family:Inter,system-ui,sans-serif;color:#f1f5f9}",
    ".bv-sh-brand{display:flex;align-items:center;gap:8px;text-decoration:none;color:#f8fafc;font-weight:800;font-size:.95rem;padding:6px 10px 14px;border-bottom:1px solid rgba(148,163,184,.14);margin-bottom:10px}",
    ".bv-sh-lbl{font-size:.66rem;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:#64748b;padding:10px 10px 4px}",
    ".bv-sh-a{display:flex;align-items:center;gap:8px;text-decoration:none;color:#cbd5e1;font-size:.86rem;font-weight:600;padding:8px 10px;border-radius:10px;margin-bottom:2px;transition:background .12s,color .12s}",
    ".bv-sh-a:hover{background:rgba(56,189,248,.1);color:#f8fafc}",
    ".bv-sh-a.active{background:rgba(56,189,248,.16);color:#38bdf8}",
    ".bv-sh-mbtn{display:none;position:fixed;bottom:calc(16px + env(safe-area-inset-bottom));right:16px;z-index:960;background:#38bdf8;color:#06131f;border:0;border-radius:999px;padding:10px 16px;font-weight:800;font-size:.85rem;box-shadow:0 6px 20px rgba(0,0,0,.45);cursor:pointer}",
    ".bv-sh-bd{display:none;position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:940}",
    "@media(max-width:860px){body{padding-left:0!important}.bv-sh-aside{transform:translateX(-100%);transition:transform .2s}.bv-sh-aside.open{transform:translateX(0)}.bv-sh-bd.open{display:block}.bv-sh-mbtn{display:inline-flex;align-items:center;gap:6px}}"
  ].join("\n");

  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  var aside = document.createElement("aside");
  aside.className = "bv-sh-aside";
  aside.id = "bvShellNav";
  aside.setAttribute("aria-label","Site navigation");
  aside.innerHTML =
    '<a class="bv-sh-brand" href="/"><img src="/assets/logo-mark.svg" alt="" width="22" height="22"><span>Beyond Views</span></a>'+
    '<a'+act("/")+' href="/">🏠 Front Door</a>'+
    '<a'+act("/creators")+' href="/creators/">🌐 Creators Directory</a>'+
    '<a'+act("/about")+' href="/about/">👤 About</a>'+
    '<a'+act("/videos")+' href="/videos/">🔎 All Videos &amp; Search</a>'+
    '<a'+act("/shorts")+' href="/shorts/">⚡ Last 10 Drops</a>'+
    '<a'+act("/galleries")+' href="/galleries/">🖼️ Photo Galleries</a>'+
    '<div class="bv-sh-lbl">Creator Hubs</div>'+
    '<a class="bv-sh-a" href="/c/adventures-of-ian/">★ Adventures of Ian</a>'+
    '<a class="bv-sh-a" href="/c/norfolkgarden/">🌿 Norfolk Garden</a>'+
    '<a class="bv-sh-a" href="/c/woodsyswoodshop/">🪵 Woodsy\'s Woodshop</a>'+
    '<div class="bv-sh-lbl">Site</div>'+
    '<a'+act("/terms")+' href="/terms/">📄 Terms &amp; Refunds</a>';

  var bd = document.createElement("div");
  bd.className = "bv-sh-bd";
  var mbtn = document.createElement("button");
  mbtn.type = "button";
  mbtn.className = "bv-sh-mbtn";
  mbtn.textContent = "☰ Menu";

  function close(){ aside.classList.remove("open"); bd.classList.remove("open"); }
  mbtn.addEventListener("click", function(){ aside.classList.toggle("open"); bd.classList.toggle("open"); });
  bd.addEventListener("click", close);

  document.body.appendChild(bd);
  document.body.appendChild(aside);
  document.body.appendChild(mbtn);
})();
