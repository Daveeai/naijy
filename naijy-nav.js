// ── helpers loaded on every platform page: the Ask Naijy helper and My Workspace ──
(function () {
  ["naijy-assistant.js", "naijy-workspace.js"].forEach(function (f) {
    if (document.querySelector('script[src*="' + f + '"]')) return;
    var s = document.createElement("script"); s.src = f; s.defer = true; document.head.appendChild(s);
  });
})();

// ── VISITOR COUNTER (loads naijy-analytics.js on every platform page) ──
(function () {
  if (document.querySelector('script[src*="naijy-analytics.js"]')) return;
  var a = document.createElement("script");
  a.src = "naijy-analytics.js";
  a.defer = true;
  document.head.appendChild(a);
})();

// ============================================================
//  NAIJY NETWORK NAV — naijy-nav.js
//  Load this file in every live platform HTML page.
//  Add one line in <head>: <script src="naijy-nav.js"></script>
//  When a new platform goes live, add it to LIVE_PLATFORMS below.
//  The nav updates everywhere automatically.
// ============================================================

(function() {

  // ── ADD NEW LIVE PLATFORMS HERE ──────────────────────────
  var LIVE_PLATFORMS = [
    { key: "gomentwatch", label: "GomentWatch",  emoji: "🏛️", file: "gomentwatch.html" },
    { key: "safenation",  label: "SafeNation",   emoji: "🚨", file: "safenation.html"  },
    { key: "flowstream",  label: "FlowStream",   emoji: "💭", file: "flowstream.html"  },
    { key: "wifeymet",    label: "WifeyMet",     emoji: "💍", file: "lovestories.html" },
    { key: "husbymet",    label: "HusbyMet",     emoji: "🤵", file: "lovestories.html" },
    { key: "agriconet",   label: "AgricoNet",    emoji: "🌾", file: "agriconet.html"   },
    { key: "iboprentice", label: "Iboprentice",  emoji: "🤝", file: "iboprentice.html" },
    { key: "medialane",   label: "MediaLane",    emoji: "📰", file: "medialane.html"   }
  ];

  // ── DETECT CURRENT PAGE ──────────────────────────────────
  var currentFile = window.location.pathname.split("/").pop() || "";
  var currentPlatform = LIVE_PLATFORMS.find(function(p) {
    return p.file === currentFile;
  });
  var currentLabel = currentPlatform ? currentPlatform.label : "Naijy Platform";

  // ── CSS ──────────────────────────────────────────────────
  var css = `
    .naijy-topnav {
      background: #ffffff;
      color: #102356;
      padding: 0 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 52px;
      position: sticky;
      top: 0;
      z-index: 999;
      border-bottom: 3px solid #5b9553;
      box-shadow: 0 2px 8px rgba(16,35,86,0.12);
      font-family: Arial, sans-serif;
    }
    .naijy-topnav .nav-left { display: flex; align-items: center; gap: 10px; }
    .naijy-topnav .nav-logo { display: flex; align-items: center; text-decoration: none; }
    .naijy-topnav .nav-divider { color: #9aa7c7; font-size: 18px; }
    .naijy-topnav .nav-current { font-size: 13px; font-weight: 700; color: #34415f; }
    .naijy-topnav .nav-right { display: flex; align-items: center; gap: 8px; }
    .naijy-topnav .nav-home {
      font-size: 12px; font-weight: 700; color: #102356; text-decoration: none;
      padding: 5px 12px; border: 1px solid #b9c5e2; border-radius: 20px; transition: all 0.15s;
    }
    .naijy-topnav .nav-home:hover { background: #e6ebf6; }
    .naijy-topnav .nav-explore {
      font-size: 12px; font-weight: 700; color: #ffffff; background: #102356;
      text-decoration: none; padding: 6px 12px; border-radius: 20px; transition: opacity 0.15s;
    }
    .naijy-topnav .nav-explore:hover { opacity: 0.85; }

    /* BOTTOM NAV */
    .naijy-footnav {
      background: linear-gradient(135deg, #e6ebf6 0%, #e6f1e4 100%);
      color: #102356;
      padding: 28px 20px 20px;
      margin-top: 40px;
      border-top: 4px solid #5b9553;
      font-family: Arial, sans-serif;
    }
    .naijy-footnav .fn-top {
      display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;
      padding-bottom: 18px; border-bottom: 1px solid #cfd8ec; margin-bottom: 18px;
    }
    .naijy-footnav .fn-tagline { font-size: 12px; color: #34415f; margin-top: 4px; }
    .naijy-footnav .fn-platforms-label {
      font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em;
      color: #084425; margin-bottom: 12px;
    }
    .naijy-footnav .fn-grid { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 20px; }
    .naijy-footnav .fn-link {
      display: inline-flex; align-items: center; gap: 5px; padding: 6px 12px;
      background: #ffffff; border: 1px solid #cfd8ec; border-radius: 20px;
      font-size: 12px; font-weight: 700; color: #102356; text-decoration: none; transition: all 0.15s;
    }
    .naijy-footnav .fn-link:hover { background: #e6f1e4; border-color: #5b9553; color: #084425; }
    .naijy-footnav .fn-link.current { background: #102356; border-color: #102356; color: #ffffff; }
    .naijy-footnav .fn-featured { margin: 6px 0 20px; }
    .naijy-footnav .fn-bottom {
      display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px;
      font-size: 11px; color: #4d5b7a;
    }
    .naijy-footnav .fn-bottom a { color: #34415f; text-decoration: none; }
    .naijy-footnav .fn-bottom a:hover { color: #084425; }

    @media (max-width: 480px) {
      .naijy-topnav .nav-current { display: none; }
      .naijy-topnav .nav-divider { display: none; }
    }
  `;

  // ── INJECT CSS ───────────────────────────────────────────
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  // ── BUILD TOP NAV ────────────────────────────────────────
  function buildTopNav() {
    var nav = document.createElement("div");
    nav.className = "naijy-topnav";
    nav.innerHTML =
      '<div class="nav-left">' +
        '<a class="nav-logo" href="https://naijy.ng"><img src="https://naijy.ng/logo-clear.png" alt="Naijy" style="height:32px;width:auto;display:block"></a>' +
        '<span class="nav-divider">/</span>' +
        '<span class="nav-current">' + currentLabel + '</span>' +
      '</div>' +
      '<div class="nav-right">' +
        '<a class="nav-home" href="https://naijy.ng">🏠 Naijy Home</a>' +
        '<a class="nav-home" href="https://naijy.ng/workspace.html">\uD83D\uDCBE My Workspace</a>' +
        '<a class="nav-explore" href="https://naijy.ng/directory.html">🔍 All Platforms</a>' +
      '</div>';
    document.body.insertBefore(nav, document.body.firstChild);
  }

  // ── BUILD FOOTER NAV ─────────────────────────────────────
  function buildFootNav() {
    var links = LIVE_PLATFORMS.map(function(p) {
      var isCurrent = p.file === currentFile;
      return '<a class="fn-link' + (isCurrent ? " current" : "") + '" href="' + p.file + '">' +
        p.emoji + ' ' + p.label +
      '</a>';
    }).join("");

    var footer = document.createElement("div");
    footer.className = "naijy-footnav";
    footer.innerHTML =
      '<div class="fn-top">' +
        '<div>' +
          '<img src="https://naijy.ng/logo-clear.png" alt="Naijy" style="height:38px;width:auto;display:block">' +
          '<div class="fn-tagline">Nigeria\'s Digital Engine — 117 platforms, one nation</div>' +
        '</div>' +
        '<a href="https://naijy.ng" style="padding:10px 20px;background:#102356;color:#ffffff;border-radius:8px;font-size:13px;font-weight:700;text-decoration:none;">🏠 Back to Naijy Home</a>' +
      '</div>' +
      '<div class="fn-platforms-label">🟢 Live Platforms</div>' +
      '<div class="fn-grid">' + links + '</div>' +
      '<div class="fn-platforms-label">Featured sites</div>' +
      '<div class="fn-featured" data-featured-sites data-current="naijy" data-mode="strip" data-theme="light"></div>' +
      '<div class="fn-bottom">' +
        '<span>© ' + new Date().getFullYear() + ' Digvessel Digital Technology. All rights reserved. A digital platform owned and developed by Digvessel Digital Technology.</span>' +
        '<div style="display:flex;gap:14px;">' +
          '<a href="https://naijy.ng">Home</a>' +
          '<a href="https://naijy.ng/directory.html">All Platforms</a>' +
          '<a href="mailto:digvessel@gmail.com">Contact</a>' +
          '<a href="https://naijy.ng/workspace.html">My Workspace</a>' +
        '</div>' +
      '</div>';

    document.body.appendChild(footer);

    // draw the Featured sites strip (list lives in featured-sites.js)
    if (window.NaijyFeatured) {
      window.NaijyFeatured.render();
    } else if (!document.querySelector('script[src*="featured-sites.js"]')) {
      var fs = document.createElement("script");
      fs.src = "featured-sites.js";
      document.head.appendChild(fs);
    }
  }

  // ── RUN ──────────────────────────────────────────────────
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function() {
      buildTopNav();
      buildFootNav();
    });
  } else {
    buildTopNav();
    buildFootNav();
  }

})();
