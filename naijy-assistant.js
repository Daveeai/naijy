// ============================================================
//  naijy-assistant.js  —  "Ask Naijy" helper (chatbot)
//  An automated helper. It does not use AI and it stores nothing.
//  It points people to the right Naijy platform, answers common
//  questions in plain English, and shows the contact details.
//  Loads on the homepage and on every platform page.
//
//  To change an answer: edit the INTENTS list below.
// ============================================================
(function () {
  if (window.__njBot) return; window.__njBot = true;

  var EMAIL = "digvessel@gmail.com";

  // ---------- what the helper knows ----------
  var INTENTS = [
    { re: /\b(hi|hello|hey|good (morning|afternoon|evening)|howdy)\b/,
      say: "Hello! I am the Naijy Helper. Tell me what you want to do, and I will point you to the right place.", links: [] },
    { re: /\b(election|vote|voting|voter|inec|pvc|polling|ballot|candidate)\b/,
      say: "ElectConnect has voter information, candidate details and a place to report election problems. For official dates, polling units and results, always use INEC's own website: inecnigeria.org.",
      links: [["Open ElectConnect", "/electconnect.html"]] },
    { re: /\b(danger|crime|robbery|kidnap|accident|unsafe|safety|security|attack|fire|flood)\b/,
      say: "If someone is in immediate danger, call the police or emergency services first. Then you can warn your community on SafeNation.",
      links: [["Open SafeNation", "/safenation.html"]] },
    { re: /\b(report|complain|bad road|pothole|corrupt|corruption|government|council|borehole|light|electricity|power cut|hospital|school fees)\b/,
      say: "You can report a failing public service, a bad road or any government problem on GomentWatch, so everyone can see it. For city problems like drainage or street lights, try SmartCities.",
      links: [["Open GomentWatch", "/gomentwatch.html"], ["Open SmartCities", "/smartcities.html"]] },
    { re: /\b(job|jobs|work|employ|employment|career|vacancy|freelance|apprentice|skill|skills)\b/,
      say: "For jobs and skills, try YouthEmploy for local jobs, WorkGlobal for freelance and remote work, and Iboprentice for Igbo trade apprenticeship (Imu Ahia).",
      links: [["YouthEmploy", "/youthemploy.html"], ["WorkGlobal", "/workglobal.html"], ["Iboprentice", "/iboprentice.html"]] },
    { re: /\b(farm|farmer|farming|crop|agric|agriculture|harvest|livestock|fertili[sz]er)\b/,
      say: "Farmers and buyers meet on AgricoNet. For food vendors and meals, try FoodHub.",
      links: [["AgricoNet", "/agriconet.html"], ["FoodHub", "/foodhub.html"]] },
    { re: /\b(health|doctor|clinic|medical|medicine|drug|pharmacy|sick|hospital|nurse)\b/,
      say: "For health, try TeleMedic, HealthPro for clinics and wellness, and PharmaBiotech for pharmacies. This is not medical advice. In an emergency, go to the nearest hospital.",
      links: [["TeleMedic", "/telemedic.html"], ["HealthPro", "/healthpro.html"], ["PharmaBiotech", "/pharmabiotech.html"]] },
    { re: /\b(school|student|campus|university|exam|jamb|waec|neco|tutor|learn|course|study)\b/,
      say: "Students can use CampusRepublic for campus news and opportunities, and EducaHub to find tutors and courses.",
      links: [["CampusRepublic", "/campusrepublic.html"], ["EducaHub", "/educahub.html"]] },
    { re: /\b(marriage|marry|love|dating|relationship|wife|husband|couple|parent|parenting|baby|child)\b/,
      say: "For relationships and family, try MarriageMatch, MarriageClinic for counselling, LoveStories, and NaijyParent for parents.",
      links: [["MarriageMatch", "/marriagematch.html"], ["MarriageClinic", "/marriageclinic.html"], ["NaijyParent", "/naijyparent.html"]] },
    { re: /\b(free|price|cost|charge|fee|earn|income|revenue|how do you make|make money|monetis|monetiz)/,
      say: "Naijy is free to use. The page called How I Earn explains plainly how it will pay for itself, and when each way switches on.",
      links: [["Read How I Earn", "/#how-i-earn"]] },
    { re: /\b(money|pay|payment|wallet|airtime|finance|loan|bank)\b/,
      say: "For money matters, see FinanceHub. You can also use your Naijy wallet and buy airtime.",
      links: [["FinanceHub", "/financehub.html"], ["Wallet", "/wallet.html"], ["Airtime", "/airtime.html"]] },
    { re: /\b(buy|sell|selling|market|shop|store|trade|trader|business|customers|goods)\b/,
      say: "To buy or sell, use TradeCentre. To list your shop, try RetaileX. To find businesses, try BusinessMap.",
      links: [["TradeCentre", "/tradecentre.html"], ["RetaileX", "/retailex.html"], ["BusinessMap", "/businessmap.html"]] },
    { re: /\b(house|rent|apartment|property|land|estate|hotel|room|lodging)\b/,
      say: "For homes and land, try HomeConnect or PropertyHub. For hotels and short stays, try Hotels360.",
      links: [["HomeConnect", "/homeconnect.html"], ["PropertyHub", "/propertyhub.html"], ["Hotels360", "/hotels360.html"]] },
    { re: /\b(contact|email|e-mail|reach|call|phone|whatsapp|talk to|speak|human|person|support|help desk)\b/,
      say: "You can write to " + EMAIL + ", or leave your details in the Talk to Naijy form on the homepage and we will reach out.",
      links: [["Email us", "mailto:" + EMAIL], ["Open the contact form", "/#contact"]] },
    { re: /\b(partner|partnership|sponsor|advert|advertise|logo|collaborat)/,
      say: "Partners can place their logo on the Naijy homepage and reach every visitor. Tell us about your organisation and we will get in touch. Partner email: " + EMAIL + ".",
      links: [["Become a partner", "/#partners"], ["How partnership works", "/partner.html"]] },
    { re: /\b(sign in|signin|log in|login|register|sign up|signup|account|password)\b/,
      say: "Use the Sign In button at the top right of the page. One account works on every Naijy platform.",
      links: [], action: "signin" },
    { re: /\b(workspace|draft|drafts|save|saved|continue later|unfinished|offline)\b/,
      say: "Unfinished work on Naijy saves itself on your device. Open My Workspace to continue it later. It works offline too.",
      links: [["Open My Workspace", "/workspace.html"]] },
    { re: /\b(news|story|stories|journalist|media|press)\b/,
      say: "For news and stories, see MediaLane. You can also share a thought on FlowStream.",
      links: [["MediaLane", "/medialane.html"], ["FlowStream", "/flowstream.html"]] },
    { re: /\b(what is naijy|about naijy|who are you|what do you do|what is this|about this)\b/,
      say: "Naijy is Nigeria's national digital engine: one account and 117 platforms for services, communities and opportunity. Tell me what you want to do and I will find the right platform.",
      links: [["See all platforms", "/directory.html"], ["About Naijy", "/#about"]] },
    { re: /\b(thanks|thank you|thx|great|good job|nice)\b/,
      say: "You are welcome! Ask me anything else about Naijy.", links: [] }
  ];

  var CHIPS = [
    ["Report a problem", "I want to report a problem"],
    ["Election help", "election information"],
    ["Find a platform", "find a platform"],
    ["Contact us", "contact"],
    ["Partner with us", "partner"],
    ["How do you earn?", "how do you make money"]
  ];

  // ---------- look and feel ----------
  var CSS = [
    "#nj-bot-btn{position:fixed;right:14px;bottom:14px;z-index:9990;background:#102356;color:#ffffff;border:2px solid #ffffff;border-radius:999px;padding:11px 18px;font:700 14px Arial,Helvetica,sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(16,35,86,.4)}",
    "#nj-bot-btn:hover{background:#084425}",
    "#nj-bot{position:fixed;right:14px;bottom:14px;z-index:9991;width:350px;max-width:calc(100vw - 28px);height:480px;max-height:calc(100vh - 28px);background:#ffffff;border:1px solid #b9c5e2;border-radius:16px;box-shadow:0 10px 36px rgba(16,35,86,.35);display:none;flex-direction:column;overflow:hidden;font-family:Arial,Helvetica,sans-serif}",
    "#nj-bot.open{display:flex}",
    "#nj-bot .hd{background:#102356;color:#ffffff;padding:12px 14px;display:flex;align-items:center;justify-content:space-between}",
    "#nj-bot .hd b{font-size:15px}#nj-bot .hd small{display:block;font-size:11px;color:#c5e3b5;margin-top:2px}",
    "#nj-bot .x{background:transparent;border:none;color:#ffffff;font-size:22px;cursor:pointer;line-height:1}",
    "#nj-bot .msgs{flex:1;overflow-y:auto;padding:12px;background:#f3f6fc}",
    "#nj-bot .m{max-width:88%;margin:0 0 9px;padding:9px 12px;border-radius:12px;font-size:14px;line-height:1.45;word-wrap:break-word}",
    "#nj-bot .m.bot{background:#ffffff;color:#102356;border:1px solid #cfd8ec;border-top-left-radius:3px}",
    "#nj-bot .m.me{background:#084425;color:#ffffff;margin-left:auto;border-top-right-radius:3px}",
    "#nj-bot .lk{display:inline-block;margin:6px 6px 0 0;padding:7px 12px;border-radius:999px;background:#102356;color:#ffffff !important;font-size:12.5px;font-weight:700;text-decoration:none !important}",
    "#nj-bot .lk:hover{background:#084425}",
    "#nj-bot .chips{padding:8px 10px 2px;background:#f3f6fc;display:flex;flex-wrap:wrap;gap:6px}",
    "#nj-bot .chip{border:1px solid #b9c5e2;background:#ffffff;color:#102356;font:700 12px Arial,Helvetica,sans-serif;padding:6px 11px;border-radius:999px;cursor:pointer}",
    "#nj-bot .chip:hover{background:#e6ebf6}",
    "#nj-bot form{display:flex;gap:8px;padding:10px;background:#ffffff;border-top:1px solid #cfd8ec}",
    "#nj-bot input{flex:1;font-size:16px;padding:9px 11px;border:1px solid #b9c5e2;border-radius:10px;color:#102356;background:#ffffff;font-family:inherit}",
    "#nj-bot .go{background:#102356;color:#ffffff;border:none;border-radius:10px;padding:0 16px;font-weight:700;font-size:14px;cursor:pointer;font-family:inherit}",
    "#nj-bot .go:hover{background:#084425}"
  ].join("\n");

  var st = document.createElement("style"); st.id = "nj-bot-style"; st.textContent = CSS; (document.head || document.documentElement).appendChild(st);

  var btn, box, msgs, input, started = false, directory = null;

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  function addMsg(who, text, links) {
    var m = el("div", "m " + who);
    m.appendChild(document.createTextNode(text));
    (links || []).forEach(function (l) {
      var a = el("a", "lk", l[0]); a.href = l[1];
      if (/^https?:/.test(l[1])) { a.target = "_blank"; a.rel = "noopener"; }
      m.appendChild(a);
    });
    msgs.appendChild(m); msgs.scrollTop = msgs.scrollHeight;
  }

  function loadDirectory() {
    if (directory) return Promise.resolve(directory);
    return fetch("/directory.html").then(function (r) { return r.text(); }).then(function (t) {
      var out = [], re = /\{\s*name:\s*"([^"]+)",\s*file:\s*"([^"]+)",\s*desc:\s*"([^"]*)"\s*\}/g, m;
      while ((m = re.exec(t))) out.push({ name: m[1], file: m[2], desc: m[3] });
      directory = out; return out;
    }).catch(function () { directory = []; return directory; });
  }

  var STOP = { the:1, and:1, for:1, you:1, how:1, can:1, want:1, need:1, find:1, with:1, this:1, that:1, what:1, where:1, are:1, have:1, get:1, any:1, about:1, please:1, there:1, platform:1, platforms:1 };
  function search(text) {
    var words = text.toLowerCase().split(/[^a-z0-9]+/).filter(function (w) { return w.length >= 3 && !STOP[w]; });
    return loadDirectory().then(function (list) {
      var scored = list.map(function (p) {
        var s = 0, n = p.name.toLowerCase(), d = p.desc.toLowerCase();
        words.forEach(function (w) { if (n.indexOf(w) > -1) s += 3; if (d.indexOf(w) > -1) s += 1; });
        return { p: p, s: s };
      }).filter(function (x) { return x.s > 0; }).sort(function (a, b) { return b.s - a.s; }).slice(0, 4);
      return scored.map(function (x) { return x.p; });
    });
  }

  function answer(text) {
    var t = text.toLowerCase();
    for (var i = 0; i < INTENTS.length; i++) {
      if (INTENTS[i].re.test(t)) {
        addMsg("bot", INTENTS[i].say, INTENTS[i].links);
        if (INTENTS[i].action === "signin" && typeof window.showAuthModal === "function") {
          var b = el("a", "lk", "Open Sign In"); b.href = "#"; b.onclick = function (e) { e.preventDefault(); window.showAuthModal(); };
          msgs.lastChild.appendChild(b);
        }
        return;
      }
    }
    if (/\b(find a platform|platforms?|directory|list)\b/.test(t) && t.length < 30) {
      addMsg("bot", "Naijy has 117 platforms. You can browse them all here, or tell me what you want to do and I will search for you.", [["See all platforms", "/directory.html"]]);
      return;
    }
    addMsg("bot", "Let me look for that...");
    var thinking = msgs.lastChild;
    search(text).then(function (found) {
      msgs.removeChild(thinking);
      if (found.length) {
        addMsg("bot", "These platforms may help:", found.map(function (p) { return [p.name, "/" + p.file]; }));
      } else {
        addMsg("bot", "I could not find a match. You can browse every platform, or write to " + EMAIL + " and a person will help.",
          [["See all platforms", "/directory.html"], ["Email us", "mailto:" + EMAIL]]);
      }
    });
  }

  function send(text) {
    text = (text || "").trim(); if (!text) return;
    addMsg("me", text); answer(text);
  }

  function open() {
    box.classList.add("open"); btn.style.display = "none";
    if (!started) {
      started = true;
      addMsg("bot", "Hello! I am the Naijy Helper, an automated assistant. Tell me what you want to do, or pick one below.");
    }
    setTimeout(function () { input.focus(); }, 50);
  }
  function close() { box.classList.remove("open"); btn.style.display = ""; }

  function build() {
    btn = el("button", null, "\uD83D\uDCAC Ask Naijy"); btn.id = "nj-bot-btn"; btn.type = "button";
    btn.setAttribute("aria-label", "Open the Naijy helper"); btn.onclick = open;

    box = el("div"); box.id = "nj-bot"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Naijy helper");
    var hd = el("div", "hd"); var tt = el("div"); tt.appendChild(el("b", null, "Naijy Helper")); tt.appendChild(el("small", null, "Automated helper. Not a person."));
    var x = el("button", "x", "\u00D7"); x.type = "button"; x.setAttribute("aria-label", "Close"); x.onclick = close;
    hd.appendChild(tt); hd.appendChild(x);
    msgs = el("div", "msgs");
    var chips = el("div", "chips");
    CHIPS.forEach(function (c) { var b = el("button", "chip", c[0]); b.type = "button"; b.onclick = function () { send(c[1]); }; chips.appendChild(b); });
    var form = el("form");
    input = el("input"); input.type = "text"; input.placeholder = "Type here..."; input.setAttribute("aria-label", "Your question"); input.maxLength = 200;
    var go = el("button", "go", "Send"); go.type = "submit";
    form.appendChild(input); form.appendChild(go);
    form.onsubmit = function (e) { e.preventDefault(); var v = input.value; input.value = ""; send(v); };
    box.appendChild(hd); box.appendChild(msgs); box.appendChild(chips); box.appendChild(form);
    document.body.appendChild(box); document.body.appendChild(btn);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }

  if (document.body) build(); else document.addEventListener("DOMContentLoaded", build);
  window.NaijyHelper = { open: open, close: close, ask: function (t) { open(); send(t); } };
})();
