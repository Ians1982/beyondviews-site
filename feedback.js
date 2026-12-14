(function(){
  var API = "https://beyondviews-api.ian-steel-jw.workers.dev";
  var TOK_KEY = "bv_voter_token_v1";

  function getToken(){
    var t = "";
    try { t = localStorage.getItem(TOK_KEY) || ""; } catch(e){}
    if(!t){
      t = "v_" + Math.random().toString(36).slice(2) + "_" + Date.now().toString(36);
      try { localStorage.setItem(TOK_KEY, t); } catch(e){}
    }
    return t;
  }

  var myVotes = {};
  var token = getToken();

  function loadState(itemId, cb){
    var qs = "?token=" + encodeURIComponent(token) + (itemId ? "&itemId=" + encodeURIComponent(itemId) : "");
    fetch(API + "/api/state" + qs)
      .then(function(r){ return r.json(); })
      .then(function(d){
        if(d && d.myVotes) myVotes = d.myVotes;
        if(typeof cb === "function") cb(d || {});
      })
      .catch(function(){ if(typeof cb === "function") cb({}); });
  }

  function sendRate(itemId, itemType, rating, onDone){
    fetch(API + "/api/rate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itemId: itemId, itemType: itemType, token: token, rating: rating })
    })
      .then(function(r){ return r.json(); })
      .then(function(d){
        if(d && d.ok){
          myVotes[itemId] = rating;
          if(typeof onDone === "function") onDone(rating);
        }
      })
      .catch(function(){});
  }

  function sendComment(itemId, itemType, name, message, onDone){
    fetch(API + "/api/comment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itemId: itemId, itemType: itemType, name: name, message: message })
    })
      .then(function(r){ return r.json(); })
      .then(function(d){ if(typeof onDone === "function") onDone(d); })
      .catch(function(){ if(typeof onDone === "function") onDone({ error: "Network error" }); });
  }

  function esc(s){
    return String(s || "").replace(/[&<>"']/g, function(c){
      return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
    });
  }

  function renderWidget(container, opts){
    if(!container) return;
    var itemId = opts.itemId || "general";
    var itemType = opts.itemType || "video";
    var curVote = Number(myVotes[itemId] || 0);

    var starsHtml = [1,2,3,4,5].map(function(n){
      var active = curVote >= n ? "color:#f59e0b" : "color:#64748b";
      return '<button type="button" data-star="'+n+'" aria-label="Rate '+n+' out of 5" style="background:none;border:none;cursor:pointer;font-size:20px;padding:2px 4px;'+active+'">★</button>';
    }).join("");

    container.innerHTML =
      '<div style="margin-top:12px;padding:12px;border:1px solid rgba(148,163,184,.25);border-radius:10px;background:rgba(15,23,42,.35)">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px">' +
          '<div><strong style="font-size:13px">Your rating</strong> <span id="bvVoteLabel" style="font-size:12px;opacity:.85">' +
            (curVote ? ("You voted " + curVote + "/5 (private)") : "Only you see your vote") +
          '</span></div>' +
          '<div id="bvStars">' + starsHtml + '</div>' +
        '</div>' +
        '<div style="margin-top:10px;border-top:1px solid rgba(148,163,184,.15);padding-top:10px">' +
          '<div style="font-size:13px;font-weight:600;margin-bottom:6px">Comments &amp; notes</div>' +
          '<div id="bvCommentList" style="font-size:12px;margin-bottom:8px;opacity:.9">Loading comments...</div>' +
          '<div style="display:flex;flex-direction:column;gap:6px">' +
            '<input id="bvCmtName" type="text" maxlength="60" placeholder="Your name" style="padding:7px 9px;border-radius:6px;border:1px solid rgba(148,163,184,.3);background:rgba(2,6,23,.5);color:inherit;font-size:13px">' +
            '<textarea id="bvCmtMsg" rows="2" maxlength="1000" placeholder="Leave a comment or note for Ian..." style="padding:7px 9px;border-radius:6px;border:1px solid rgba(148,163,184,.3);background:rgba(2,6,23,.5);color:inherit;font-size:13px"></textarea>' +
            '<div style="display:flex;align-items:center;gap:8px">' +
              '<button id="bvCmtSubmit" type="button" style="padding:6px 12px;border-radius:6px;border:none;background:#2563eb;color:#fff;font-size:12px;font-weight:600;cursor:pointer">Post comment</button>' +
              '<span id="bvCmtStatus" style="font-size:12px;opacity:.85"></span>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    container.querySelectorAll("[data-star]").forEach(function(btn){
      btn.addEventListener("click", function(){
        var val = Number(btn.getAttribute("data-star"));
        sendRate(itemId, itemType, val, function(saved){
          renderWidget(container, { itemId: itemId, itemType: itemType });
          var lbl = container.querySelector("#bvVoteLabel");
          if(lbl) lbl.textContent = "You voted " + saved + "/5 (private)";
        });
      });
    });

    var subBtn = container.querySelector("#bvCmtSubmit");
    if(subBtn){
      subBtn.addEventListener("click", function(){
        var nameEl = container.querySelector("#bvCmtName");
        var msgEl = container.querySelector("#bvCmtMsg");
        var stEl = container.querySelector("#bvCmtStatus");
        var nm = (nameEl && nameEl.value || "").trim();
        var mg = (msgEl && msgEl.value || "").trim();
        if(!nm || !mg){
          if(stEl) stEl.textContent = "Please enter both your name and a message.";
          return;
        }
        subBtn.disabled = true;
        sendComment(itemId, itemType, nm, mg, function(res){
          subBtn.disabled = false;
          if(res && res.ok){
            if(nameEl) nameEl.value = "";
            if(msgEl) msgEl.value = "";
            if(stEl) stEl.textContent = "Sent! Waiting for approval before public display.";
          } else {
            if(stEl) stEl.textContent = (res && res.error) || "Could not send comment.";
          }
        });
      });
    }

    loadState(itemId, function(data){
      var listEl = container.querySelector("#bvCommentList");
      if(!listEl) return;
      var items = (data && data.comments) || [];
      if(!items.length){
        listEl.innerHTML = '<span style="opacity:.7">No approved comments yet.</span>';
      } else {
        listEl.innerHTML = items.map(function(c){
          return '<div style="padding:6px 0;border-bottom:1px solid rgba(148,163,184,.12)">' +
            '<strong>' + esc(c.author_name) + '</strong> <span style="opacity:.65">(' + esc((c.created_at || "").slice(0,10)) + ')</span>' +
            '<div>' + esc(c.message) + '</div></div>';
        }).join("");
      }
    });
  }

  window.BVFeedback = {
    init: function(cb){ loadState("", cb); },
    renderWidget: renderWidget
  };
})();
