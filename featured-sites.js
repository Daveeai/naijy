// ============================================================
//  featured-sites.js — Featured Sites panel / strip
//  One shared file. Every site uses the same list and leaves
//  out the site that is currently open.
//
//  HOW TO USE ON A PAGE
//    <div data-featured-sites data-current="naijy" data-mode="panel"></div>
//    <script src="featured-sites.js" defer></script>
//
//    data-current = the key of the site that is open (it is left out)
//    data-mode    = "panel" (big cards with a line of text)
//                   or "strip" (small logos in one row)
//
//  WHEN A SITE GOES LIVE
//    Change  live:false  to  live:true  on that site's line below.
//    The button changes from "Opening soon" to "Visit site".
//
//  A site with no logo file (logo:"") is skipped until you add it.
//  A logo can be a file in this folder or a full web address (youyesye uses its own).
// ============================================================
(function () {
  var SITES = [
    { key: "naijy",         name: "Naijy",          url: "https://naijy.ng",             logo: "logo-clear.png",              live: true,
      line: "Nigeria's National Digital Engine: 117 platforms for services, communities and opportunity." },
    { key: "allyouths",     name: "All Youths",     url: "https://allyouths.world",      logo: "featured-allyouths.png",      live: false,
      line: "A place for young people aged 15 to 30 to learn, connect and find opportunities." },
    { key: "allforeigners", name: "All Foreigners", url: "https://allforeigners.world",  logo: "featured-allforeigners.png",  live: false,
      line: "Practical help for people who live, study or work in a country that is not their own." },
    { key: "allgovernments",name: "All Governments",url: "https://allgovernments.world", logo: "featured-allgovernments.png", live: false,
      line: "A verified space where governments around the world can talk, share and work together." },
    { key: "46industries",  name: "46 Industries",  url: "https://46industries.world",   logo: "featured-46industries.png",   live: false,
      line: "A business platform where organisations in 46 sectors find partners and opportunities." },
    { key: "birthday365",   name: "Birthday365",    url: "https://birthday365.world",    logo: "featured-birthday365.png",    live: false,
      line: "Find your birthday community and celebrate with people who share your day." },
    { key: "guardedsocial", name: "Guarded Social", url: "https://guardedsocial.com",    logo: "featured-guardedsocial.png",  live: false,
      line: "Protect your social media accounts, and get them back if something goes wrong." },
    { key: "citieswork",    name: "CitiesWork",     url: "https://citieswork.us",        logo: "featured-citieswork.png",     live: false,
      line: "Local services and civic information for people living in American cities." },
    { key: "influglobal",   name: "Influglobal",    url: "https://influglobal.com",      logo: "featured-influglobal.png",    live: false,
      line: "Creators and brands meet fairly. Brands pay, and creators never pay to be found." },
    { key: "youyesye",      name: "youyesye",       url: "https://youyesye.com",         logo: "https://youyesye.com/assets/logo-192.png", bg: "#080F1E",                            live: true,
      line: "Civic information for people in the United States." }
  ];

  // Colours taken from the Naijy logo: navy #102356, deep green #084425, leaf green #5b9553
  var CSS = [
    ".fs-wrap{font-family:Arial,Helvetica,sans-serif;color:#16233f}",
    ".fs-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;max-width:1040px;margin:0 auto}",
    "@media(max-width:900px){.fs-grid{grid-template-columns:repeat(3,1fr)}}",
    "@media(max-width:640px){.fs-grid{grid-template-columns:repeat(2,1fr);gap:10px}}",
    ".fs-card{background:#ffffff;border:1px solid #cfd8ec;border-top:4px solid #5b9553;border-radius:14px;padding:16px 12px 14px;",
    "  text-align:center;display:flex;flex-direction:column;align-items:center;box-shadow:0 2px 8px rgba(16,35,86,0.08)}",
    ".fs-logo{width:96px;height:96px;display:flex;align-items:center;justify-content:center;margin-bottom:8px}",
    ".fs-logo img{max-width:100%;max-height:100%;object-fit:contain}",
    ".fs-mark{display:flex;align-items:center;justify-content:center;width:96px;height:96px;border-radius:18px;background:#102356;color:#ffffff;font:800 28px Arial,Helvetica,sans-serif}",
    ".fs-strip .fs-item .fs-mark{width:46px;height:46px;border-radius:8px;font-size:15px}",
    ".fs-name{font-size:15px;font-weight:800;color:#102356;margin-bottom:4px}",
    ".fs-line{font-size:12.5px;line-height:1.45;color:#34415f;margin-bottom:8px;flex:1}",
    ".fs-domain{font-size:11px;color:#4d5b7a;margin-bottom:10px;word-break:break-all}",
    ".fs-btn{display:inline-block;padding:9px 16px;border-radius:999px;background:#102356;color:#ffffff !important;",
    "  font-size:13px;font-weight:700;text-decoration:none !important}",
    ".fs-btn:hover{background:#084425}",
    ".fs-soon{display:inline-block;padding:8px 14px;border-radius:999px;background:#e6ebf6;color:#102356;",
    "  border:1px solid #b9c5e2;font-size:12px;font-weight:700}",
    /* strip mode */
    ".fs-strip{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;align-items:flex-start}",
    ".fs-strip .fs-item{display:flex;flex-direction:column;align-items:center;width:78px;text-decoration:none}",
    ".fs-strip .fs-item img{width:46px;height:46px;object-fit:contain;background:#ffffff;border-radius:8px;padding:3px}",
    ".fs-strip .fs-item span{font-size:10.5px;line-height:1.25;color:#e6ebf6;margin-top:4px;text-align:center}",
    ".fs-strip .fs-item.soon{opacity:0.6;cursor:default}",
    ".fs-strip.on-light .fs-item span{color:#102356}"
  ].join("\n");

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  function domainOf(url) { return url.replace(/^https?:\/\//, "").replace(/\/$/, ""); }

  // If a logo cannot load, show the first letters of the name instead
  function badge(el) {
    var imgs = el.querySelectorAll("img");
    for (var i = 0; i < imgs.length; i++) {
      imgs[i].onerror = function () {
        var m = document.createElement("span"); m.className = "fs-mark";
        m.textContent = (this.getAttribute("alt") || "?").replace(/ logo$/, "").replace(/[^A-Za-z0-9]/g, "").slice(0, 2).toUpperCase();
        if (this.parentNode) this.parentNode.replaceChild(m, this);
      };
    }
  }

  function list(current) {
    return SITES.filter(function (s) { return s.key !== current && s.logo; });
  }

  function renderPanel(el, current, base) {
    var html = '<div class="fs-wrap"><div class="fs-grid">';
    list(current).forEach(function (s) {
      var img = '<img src="' + esc(/^https?:/.test(s.logo) ? s.logo : base + s.logo) + '" alt="' + esc(s.name) + ' logo" loading="lazy"' + (s.bg ? ' style="background:' + s.bg + ';border-radius:16px;padding:5px"' : '') + '>';
      var logo = '<div class="fs-logo">' + (s.live ? '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + img + '</a>' : img) + '</div>';
      var action = s.live
        ? '<a class="fs-btn" href="' + esc(s.url) + '" target="_blank" rel="noopener">Visit site &rarr;</a>'
        : '<span class="fs-soon">Opening soon</span>';
      html += '<div class="fs-card">' + logo +
        '<div class="fs-name">' + esc(s.name) + '</div>' +
        '<div class="fs-line">' + esc(s.line) + '</div>' +
        '<div class="fs-domain">' + esc(domainOf(s.url)) + '</div>' + action + '</div>';
    });
    el.innerHTML = html + '</div></div>'; badge(el);
  }

  function renderStrip(el, current, base) {
    var light = el.getAttribute("data-theme") === "light";
    var html = '<div class="fs-strip' + (light ? " on-light" : "") + '">';
    list(current).forEach(function (s) {
      var inner = '<img src="' + esc(/^https?:/.test(s.logo) ? s.logo : base + s.logo) + '" alt="' + esc(s.name) + ' logo" loading="lazy"' + (s.bg ? ' style="background:' + s.bg + ';border-radius:10px"' : '') + '><span>' + esc(s.name) + '</span>';
      html += s.live
        ? '<a class="fs-item" href="' + esc(s.url) + '" target="_blank" rel="noopener" title="' + esc(s.line) + '">' + inner + '</a>'
        : '<div class="fs-item soon" title="Opening soon">' + inner + '</div>';
    });
    el.innerHTML = html + '</div>'; badge(el);
  }

  function run() {
    if (!document.getElementById("fs-style")) {
      var st = document.createElement("style");
      st.id = "fs-style"; st.textContent = CSS;
      document.head.appendChild(st);
    }
    var base = window.NAIJY_FEATURED_BASE || "";
    var els = document.querySelectorAll("[data-featured-sites]");
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      var current = el.getAttribute("data-current") || "";
      if ((el.getAttribute("data-mode") || "panel") === "strip") renderStrip(el, current, base);
      else renderPanel(el, current, base);
    }
  }

  window.NaijyFeatured = { sites: SITES, render: run };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
  else run();
})();
