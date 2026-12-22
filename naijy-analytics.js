// ============================================================
//  naijy-analytics.js — simple, private visitor counter for Naijy
//  Counts one page view per page load, with a random anonymous
//  visitor ID kept in the browser. No IP address, no name, no
//  email is stored. Skips bots and your own visits.
//
//  To exclude YOUR OWN visits: open  https://naijy.ng/?notrack=1
//  once on each of your devices/browsers.
//  To turn counting back on for that browser: ?notrack=0
// ============================================================
(function () {
  try {
    var ua = navigator.userAgent || "";
    if (/bot|crawl|spider|slurp|preview|headless|lighthouse|monitor|curl|wget|facebookexternalhit/i.test(ua)) return;

    var q = location.search || "";
    if (q.indexOf("notrack=1") > -1) localStorage.setItem("naijy_no_track", "1");
    if (q.indexOf("notrack=0") > -1) localStorage.removeItem("naijy_no_track");
    if (localStorage.getItem("naijy_no_track") === "1") return;

    var page = (location.pathname || "/").replace(/\.html$/, "").replace(/\/index$/, "/");
    if (page === "") page = "/";
    if (/admin/i.test(page)) return; // never count admin pages

    var vid = localStorage.getItem("naijy_vid");
    if (!vid) {
      vid = (window.crypto && crypto.randomUUID)
        ? crypto.randomUUID()
        : String(Date.now()) + Math.random().toString(16).slice(2);
      localStorage.setItem("naijy_vid", vid);
    }

    var ref = "";
    try {
      if (document.referrer) {
        var u = new URL(document.referrer);
        if (u.host !== location.host) ref = u.host;
      }
    } catch (e) {}

    var tz = "";
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}

    var KEY = "sb_publishable_1weF_9aByeMEVFKHOZFdqg_bA5anAhm";
    fetch("https://klrbowhzkaojkqsbtoeu.supabase.co/rest/v1/page_views", {
      method: "POST",
      keepalive: true,
      headers: {
        "apikey": KEY,
        "Authorization": "Bearer " + KEY,
        "Content-Type": "application/json",
        "Prefer": "return=minimal"
      },
      body: JSON.stringify({
        visitor_id: vid,
        page: page.slice(0, 300),
        referrer: ref.slice(0, 200),
        screen_w: window.innerWidth || null,
        lang: (navigator.language || "").slice(0, 20),
        tz: tz.slice(0, 60)
      })
    }).catch(function () {});
  } catch (e) { /* never break the page */ }
})();
