// ============================================================
//  sw.js  —  offline helper for Naijy
//  Always asks the internet first, so visitors get the newest page.
//  If the internet is down or very slow, it shows the last copy
//  it saved. Only pages and files from naijy.ng are kept.
//  Posts, sign-in and database calls are never touched.
// ============================================================
var CACHE = "naijy-v1";
var CORE = ["/", "/index.html", "/workspace.html", "/directory.html", "/styles.css", "/data.js", "/scripts.js", "/auth.js",
            "/naijy-nav.js", "/naijy-workspace.js", "/naijy-assistant.js", "/naijy-analytics.js", "/featured-sites.js", "/logo-clear.png"];

self.addEventListener("install", function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(CORE.map(function (u) { return c.add(u).catch(function () {}); }));
  }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function withTimeout(promise, ms) {
  return new Promise(function (resolve, reject) {
    var t = setTimeout(function () { reject(new Error("slow")); }, ms);
    promise.then(function (r) { clearTimeout(t); resolve(r); }, function (err) { clearTimeout(t); reject(err); });
  });
}

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;       // never touch Supabase or other sites
  e.respondWith(
    withTimeout(fetch(req), 7000).then(function (res) {
      if (res && res.ok && res.type === "basic") {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(req).then(function (hit) {
        if (hit) return hit;
        if (req.mode === "navigate") {
          return caches.match("/workspace.html").then(function (w) {
            return w || new Response("<h1>You are offline</h1><p>Your saved work is safe on this device. Try again when you are back online.</p>", { headers: { "Content-Type": "text/html" } });
          });
        }
        return new Response("", { status: 504 });
      });
    })
  );
});
