(function(){
  if(window.__BV_ANALYTICS_LOADED__) return;
  window.__BV_ANALYTICS_LOADED__ = true;
  var API="https://beyondviews-api.ian-steel-jw.workers.dev/api/track";
  var KEY="bv_analytics_consent";   // "yes" | "no"
  var started=false;

  function getConsent(){ try{ return localStorage.getItem(KEY); }catch(e){ return null; } }
  function setConsent(v){ try{ localStorage.setItem(KEY,v); }catch(e){} }

  function startTracking(){
    if(started) return; started=true;
    const vid=localStorage.getItem("bv_vid")||(crypto.randomUUID?crypto.randomUUID():String(Math.random()).slice(2));
    localStorage.setItem("bv_vid",vid);
    const sid=sessionStorage.getItem("bv_sid")||(crypto.randomUUID?crypto.randomUUID():String(Date.now()));
    sessionStorage.setItem("bv_sid",sid);
    const start=Date.now();
    function send(p,b){
      const body=JSON.stringify(Object.assign({sessionId:sid,visitorHash:vid,pagePath:location.pathname+location.hash,referrer:document.referrer||""},p));
      if(b&&navigator.sendBeacon){navigator.sendBeacon(API,new Blob([body],{type:"application/json"}));}
      else{fetch(API,{method:"POST",headers:{"Content-Type":"application/json"},body,keepalive:true}).catch(()=>{});}
    }
    var pvKey=location.pathname+location.hash,now=Date.now();
    try{
      var last=JSON.parse(sessionStorage.getItem("bv_last_pv")||"{}");
      if(!(last.k===pvKey && (now-last.t)<5000)){
        sessionStorage.setItem("bv_last_pv",JSON.stringify({k:pvKey,t:now}));
        send({eventType:"pageview",targetId:location.hash||"home"},false);
      }
    }catch(e){ send({eventType:"pageview",targetId:location.hash||"home"},false); }
    document.addEventListener("click",function(e){
      if(getConsent()!=="yes") return;
      const img=e.target.closest("img"),card=e.target.closest("[data-id],.card,.gal-card,a");
      const lbl=(img&&(img.alt||img.src.split("/").pop()))||(card&&(card.getAttribute("data-id")||card.textContent.trim().slice(0,60)))||"";
      if(lbl)send({eventType:"click",targetId:lbl.slice(0,120)},false);
    },true);
    function flush(useBeacon){ if(getConsent()!=="yes") return; const s=Math.round((Date.now()-start)/1000);if(s>1)send({eventType:"heartbeat",durationSec:s},!!useBeacon);}
    setInterval(function(){ if(document.visibilityState==="visible") flush(false); }, 15000);
    document.addEventListener("visibilitychange",function(){if(document.visibilityState==="hidden")flush(true);});
    window.addEventListener("pagehide",function(){flush(true);});
  }

  function stopAndForget(){
    try{ localStorage.removeItem("bv_vid"); sessionStorage.removeItem("bv_sid"); }catch(e){}
  }

  function showBanner(){
    if(document.getElementById("bvConsent")) return;
    var box=document.createElement("div");
    box.id="bvConsent"; box.setAttribute("role","dialog"); box.setAttribute("aria-label","Analytics choice");
    box.style.cssText="position:fixed;left:12px;right:12px;bottom:12px;z-index:99999;max-width:560px;margin:0 auto;padding:14px 16px;border-radius:14px;background:#0f172a;color:#f8fafc;border:1px solid rgba(148,163,184,.35);box-shadow:0 8px 30px rgba(0,0,0,.45);font:14px/1.45 system-ui,-apple-system,sans-serif";
    var p=document.createElement("p");
    p.style.cssText="margin:0 0 10px";
    p.textContent="Can I count visits to improve the site? If you agree, I record which pages and photos are viewed, clicks, time on page, the referring site, your approximate country, and a random visitor ID stored in this browser. Nothing is recorded if you decline.";
    var row=document.createElement("div"); row.style.cssText="display:flex;gap:8px;flex-wrap:wrap";
    function mk(label,primary,handler){
      var b=document.createElement("button"); b.type="button"; b.textContent=label;
      b.style.cssText="padding:8px 14px;border-radius:999px;border:1px solid rgba(148,163,184,.4);font-weight:600;cursor:pointer;font-size:13px;"+(primary?"background:#38bdf8;color:#06131f;border-color:#38bdf8":"background:transparent;color:#f8fafc");
      b.addEventListener("click",handler); return b;
    }
    row.appendChild(mk("Allow analytics",true,function(){ setConsent("yes"); box.remove(); startTracking(); }));
    row.appendChild(mk("No thanks",false,function(){ setConsent("no"); stopAndForget(); box.remove(); }));
    box.appendChild(p); box.appendChild(row); document.body.appendChild(box);
  }

  var c=getConsent();
  if(c==="yes") startTracking();
  else if(c!=="no") showBanner();
  window.bvAnalyticsSettings=function(){ setConsent(""); stopAndForget(); showBanner(); };
})();

(function(){function s(){if(!document.querySelector(".mobile-cta"))return;document.querySelectorAll("[id*=consent i],[class*=consent i],[id*=cookie i],[class*=cookie i]").forEach(function(e){if(getComputedStyle(e).position==="fixed")e.style.bottom="calc(84px + env(safe-area-inset-bottom))";});}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",s,{once:true});else s();window.addEventListener("load",s,{once:true});})();
