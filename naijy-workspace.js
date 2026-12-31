// ============================================================
//  naijy-workspace.js  —  "Save and Continue Later" / My Workspace
//  - Saves unfinished forms automatically, on this device only.
//  - Offers to bring the work back the next time the page opens.
//  - My Workspace (workspace.html) lists all saved work in one place.
//  - Nothing is shared or sent until the person presses Post.
//  - Also registers the offline helper (sw.js).
//  Loaded on the homepage and on every platform page.
// ============================================================
(function () {
  if (window.__njWs) return; window.__njWs = true;

  var KEY = "naijy_workspace_v1";
  var PATH = (location.pathname || "/").replace(/\.html$/, "");
  if (PATH === "" || PATH === "/index") PATH = "/";

  // pages where saving would be wrong (money, identity, private areas)
  if (/(workspace|founders-compass|admin|onboarding|profile|verify|wallet|airtime|chat|request-protection)/i.test(PATH)) return;

  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || { drafts: {} }; } catch (e) { return { drafts: {} }; } }
  function store(db) { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) {} }

  function pageName() {
    var t = (document.title || "Naijy").split(/[\u2014\u2013|-]/)[0].trim();
    return t || "Naijy";
  }

  function fieldOk(el) {
    var t = (el.type || "").toLowerCase();
    if (el.tagName === "INPUT" && !/^(text|tel|email|number|date|url|time|)$/.test(t)) return false;
    var tag = (el.id || "") + " " + (el.name || "") + " " + (typeof el.className === "string" ? el.className : "");
    if (/search|filter|auth-|ct-website|otp|pin|card|cvv|password/i.test(tag)) return false;
    if (el.closest && el.closest("#naijy-auth-modal,#nj-bot,.nj-share,[data-no-save]")) return false;
    return true;
  }

  function collect() {
    var fields = {}, filled = false, panel = null, title = "";
    var els = document.querySelectorAll("input,textarea,select");
    for (var i = 0; i < els.length; i++) {
      var e = els[i];
      if (!fieldOk(e)) continue;
      var k = e.id || e.name; if (!k) continue;
      var v = e.value; fields[k] = v;
      var real = v && String(v).trim() !== "" && !(e.tagName === "SELECT" && e.selectedIndex === 0);
      if (real) {
        filled = true;
        if (!panel) { var p = e.closest ? e.closest("[id^='panel-']") : null; panel = p ? p.id : null; }
        if (!title && e.tagName !== "SELECT" && String(v).trim().length > 2) title = String(v).trim().slice(0, 60);
      }
    }
    return { fields: fields, filled: filled, panel: panel, title: title };
  }

  // ---------- small "saved" message ----------
  var toastEl, toastTimer;
  function toast() {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.style.cssText = "position:fixed;left:14px;bottom:14px;z-index:9980;background:#084425;color:#ffffff;font:700 12.5px Arial,Helvetica,sans-serif;padding:9px 14px;border-radius:999px;box-shadow:0 3px 10px rgba(0,0,0,.25);display:none";
      toastEl.innerHTML = 'Saved on this device. <a href="/workspace.html" style="color:#c5e3b5;text-decoration:underline">My Workspace</a>';
      document.body.appendChild(toastEl);
    }
    toastEl.style.display = "block"; clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.style.display = "none"; }, 2600);
  }

  var timer;
  function save() {
    var c = collect(), db = load();
    if (!c.filled) { if (db.drafts[PATH]) { delete db.drafts[PATH]; store(db); } return; }
    db.drafts[PATH] = { page: pageName(), url: location.pathname, title: c.title || pageName(), fields: c.fields, panel: c.panel, updated: Date.now() };
    store(db); toast();
  }
  function schedule() { clearTimeout(timer); timer = setTimeout(save, 700); }
  document.addEventListener("input", schedule, true);
  document.addEventListener("change", schedule, true);

  // ---------- bring the work back ----------
  var banner;
  function removeBanner() { if (banner && banner.parentNode) banner.parentNode.removeChild(banner); banner = null; }
  function clearDraft() { var db = load(); if (db.drafts[PATH]) { delete db.drafts[PATH]; store(db); } removeBanner(); }

  function restore(d) {
    if (d.panel) {
      var m = /^panel-(.+)$/.exec(d.panel);
      if (m && typeof window.switchTab === "function") { try { window.switchTab(m[1]); } catch (e) {} }
    }
    var first = null;
    Object.keys(d.fields || {}).forEach(function (k) {
      var e = document.getElementById(k) || document.getElementsByName(k)[0];
      if (!e || !fieldOk(e)) return;
      if (d.fields[k] === "" ) return;
      e.value = d.fields[k];
      try { e.dispatchEvent(new Event("input", { bubbles: true })); e.dispatchEvent(new Event("change", { bubbles: true })); } catch (er) {}
      if (!first) first = e;
    });
    if (first && first.scrollIntoView) { try { first.scrollIntoView({ block: "center" }); } catch (e) {} }
  }

  function ago(ts) {
    var s = Math.round((Date.now() - ts) / 1000);
    if (s < 90) return "a moment ago";
    if (s < 3600) return Math.round(s / 60) + " minutes ago";
    if (s < 86400) return Math.round(s / 3600) + " hours ago";
    return Math.round(s / 86400) + " days ago";
  }

  function showBanner(d) {
    banner = document.createElement("div");
    banner.style.cssText = "background:#fff1c9;border-bottom:3px solid #5b9553;color:#102356;padding:10px 14px;font:14px Arial,Helvetica,sans-serif;display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;text-align:center";
    var msg = document.createElement("span");
    msg.innerHTML = "<b>You have unfinished work here</b> (saved " + ago(d.updated) + ").";
    function mk(label, dark, fn) {
      var b = document.createElement("button"); b.type = "button"; b.textContent = label;
      b.style.cssText = "border:1px solid #102356;border-radius:999px;padding:7px 14px;font:700 13px Arial,Helvetica,sans-serif;cursor:pointer;" + (dark ? "background:#102356;color:#ffffff" : "background:#ffffff;color:#102356");
      b.onclick = fn; return b;
    }
    banner.appendChild(msg);
    banner.appendChild(mk("Continue where I stopped", true, function () { restore(d); removeBanner(); }));
    banner.appendChild(mk("Start fresh", false, clearDraft));
    var nav = document.querySelector(".naijy-topnav, .primary-nav");
    if (nav && nav.parentNode) nav.parentNode.insertBefore(banner, nav.nextSibling);
    else document.body.insertBefore(banner, document.body.firstChild);
  }

  function offer() {
    var d = load().drafts[PATH]; if (!d) return;
    if (collect().filled) return;                       // the person already started typing
    if (/[?&]resume=1/.test(location.search)) { restore(d); return; }
    showBanner(d);
  }

  // ---------- clear the draft once the post has gone through ----------
  function watchSuccess() {
    if (!window.MutationObserver) return;
    new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var t = muts[i].target;
        if (t && t.id && /success/i.test(t.id) && window.getComputedStyle(t).display !== "none") { clearDraft(); return; }
      }
    }).observe(document.body, { attributes: true, subtree: true, attributeFilter: ["style", "class"] });
  }

  function start() {
    setTimeout(offer, 700);
    watchSuccess();
    if ("serviceWorker" in navigator && location.protocol === "https:") {
      window.addEventListener("load", function () { navigator.serviceWorker.register("/sw.js").catch(function () {}); });
    }
  }
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);

  window.NaijyWorkspace = { load: load, store: store, save: save };
})();
