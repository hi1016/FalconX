import { $, $$ } from "./dom.js";

  var header = $(".site-header");
  var toggle = $(".nav-toggle");
  if (toggle && header) {
    toggle.addEventListener("click", function () {
      var open = header.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
  $$(".has-sub > button").forEach(function (btn) {
    btn.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      var li = btn.parentElement;
      var was = li.classList.contains("open");
      $$(".has-sub.open").forEach(function (item) {
        item.classList.remove("open");
        var other = item.querySelector("button");
        if (other) other.setAttribute("aria-expanded", "false");
      });
      if (!was) {
        li.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
  document.addEventListener("click", function () {
    $$(".has-sub.open").forEach(function (item) {
      item.classList.remove("open");
      var other = item.querySelector("button");
      if (other) other.setAttribute("aria-expanded", "false");
    });
  });

  var langBtn = $("#lang-btn");
  var storedLang = localStorage.getItem("falconx-lang") || "English";
  function langFace(name) {
    return (langBtn && langBtn.getAttribute("data-full") ? name : name.slice(0, 2).toUpperCase()) + " ";
  }
  function langText() {
    if (!langBtn) return null;
    return langBtn.getAttribute("data-full") ? langBtn.childNodes[1] : langBtn.firstChild;
  }
  if (langText()) langText().textContent = langFace(storedLang);
  $$("#lang-menu a").forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      var name = link.getAttribute("data-lang");
      localStorage.setItem("falconx-lang", name);
      if (langText()) langText().textContent = langFace(name);
      var note = $("#lang-note");
      if (!note) {
        note = document.createElement("p");
        note.id = "lang-note";
        note.className = "notice container";
        note.style.padding = "10px 0";
        var content = $("#content");
        if (content) content.parentNode.insertBefore(note, content);
      }
      note.textContent = name === "English"
        ? ""
        : "Language set to " + name + ". This demo keeps the page copy in English.";
    });
  });
  $$(".faq-item button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var panel = btn.nextElementSibling;
      var open = btn.getAttribute("aria-expanded") === "true";
      $$(".faq-item button").forEach(function (other) {
        if (other === btn) return;
        other.setAttribute("aria-expanded", "false");
        if (other.nextElementSibling) other.nextElementSibling.hidden = true;
      });
      btn.setAttribute("aria-expanded", open ? "false" : "true");
      panel.hidden = open;
    });
  });
  var chatBtn = $(".chat-launcher");
  var chat = $("#chat-panel");
  if (chatBtn && chat) {
    chatBtn.addEventListener("click", function () { chat.hidden = false; chatBtn.hidden = true; });
    $("#chat-close").addEventListener("click", function () { chat.hidden = true; chatBtn.hidden = false; });
    $("#chat-form").addEventListener("submit", function (event) {
      event.preventDefault();
      var input = event.target.msg;
      var text = input.value.trim();
      if (!text) return;
      addBubble(text, true);
      input.value = "";
      var reply = "A specialist would pick this up on a live desk. For this demo, browse Pricing or Support for plan and setup notes.";
      if (/price|plan|cost/i.test(text)) reply = "Personal plans are listed on the pricing page. Business seats are quoted separately.";
      else if (/windows|mac|android|ios|linux|router|download/i.test(text)) reply = "Windows and Linux clients download from this site. Android is on Google Play. macOS and iOS continue to signup.";
      else if (/shadow|protocol|wireguard/i.test(text)) reply = "Shadow Mode, OpenWeb, and WireGuard are described on the protocols page.";
      setTimeout(function () { addBubble(reply, false); }, 300);
    });
  }
  function addBubble(text, mine) {
    var div = document.createElement("div");
    div.className = "bubble" + (mine ? " me" : "");
    div.textContent = text;
    $("#chat-log").appendChild(div);
    $("#chat-log").scrollTop = $("#chat-log").scrollHeight;
  }

  var bar = $("#cookie-bar");
  var cookieChoice = localStorage.getItem("falconx-cookies");
  if (bar && !cookieChoice) bar.hidden = false;
  function choose(value) {
    localStorage.setItem("falconx-cookies", value);
    if (bar) bar.hidden = true;
  }
  var ok = $("#cookie-ok");
  var no = $("#cookie-no");
  if (ok) ok.addEventListener("click", function () { choose("allow"); });
  if (no) no.addEventListener("click", function () { choose("decline"); });
  var settings = $("#cookie-settings");
  if (settings) settings.addEventListener("click", function (event) {
    event.preventDefault();
    if (bar) bar.hidden = false;
  });

  $$("[data-video]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      $("#video-title").textContent = btn.getAttribute("data-video") || "How FalconX-Fast VPN Proxy works";
      $("#video-modal").hidden = false;
    });
  });
  var videoClose = $("#video-close");
  if (videoClose) videoClose.addEventListener("click", function () { $("#video-modal").hidden = true; });
  var videoModal = $("#video-modal");
  if (videoModal) videoModal.addEventListener("click", function (event) {
    if (event.target === videoModal) videoModal.hidden = true;
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      if (videoModal) videoModal.hidden = true;
      if (chat) { chat.hidden = true; if (chatBtn) chatBtn.hidden = false; }
    }
  });

  var skyMarkup = ''
    + '<div class="sky-life" aria-hidden="true">'
    + '<span class="cloud cloud-a"></span><span class="cloud cloud-b"></span><span class="cloud cloud-c"></span>'
    + '<span class="mist"></span>'
    + '<span class="bird bird-a"><i class="streak"></i><svg viewBox="0 0 64 24"><path fill="currentColor" d="M2 14c8-1 14-8 24-8 3 4 6 6 8 7 3-6 10-10 20-10-6 4-9 8-9 11 7-1 15 0 20 3-8 1-15 0-20-2-2 4-6 5-9 5-7 0-14-3-34-6z"/></svg></span>'
    + '<span class="bird bird-b"><i class="streak"></i><svg viewBox="0 0 64 24"><path fill="currentColor" d="M2 14c8-1 14-8 24-8 3 4 6 6 8 7 3-6 10-10 20-10-6 4-9 8-9 11 7-1 15 0 20 3-8 1-15 0-20-2-2 4-6 5-9 5-7 0-14-3-34-6z"/></svg></span>'
    + '<span class="bird bird-c"><i class="streak"></i><svg viewBox="0 0 64 24"><path fill="currentColor" d="M2 14c8-1 14-8 24-8 3 4 6 6 8 7 3-6 10-10 20-10-6 4-9 8-9 11 7-1 15 0 20 3-8 1-15 0-20-2-2 4-6 5-9 5-7 0-14-3-34-6z"/></svg></span>'
    + '</div>';
  $$(".hero, .page-hero, .perks, .site-footer").forEach(function (hero) {
    if (hero.querySelector(".sky-life")) return;
    var sky = hero.querySelector(".hero-sky");
    if (!sky) {
      sky = document.createElement("div");
      sky.className = "hero-sky";
      sky.setAttribute("aria-hidden", "true");
      hero.insertBefore(sky, hero.firstChild);
    }
    sky.insertAdjacentHTML("beforeend", skyMarkup);
  });

  var heroScene = '<div class="fx-scene" aria-hidden="true"><svg viewBox="0 0 1200 640" preserveAspectRatio="xMidYMid slice">'
    + '<g class="fx-scene-speed" fill="none" stroke="#f0c36a" stroke-linecap="round">'
    + '<path d="M168 58 H500" stroke-width="1.7"/><path d="M140 108 H760" stroke-width="1.2"/>'
    + '<path d="M0 548 H580" stroke-width="1.5"/><path d="M460 592 H1200" stroke-width="1.15"/>'
    + '</g>'
    + '<g class="fx-scene-chevs" fill="none" stroke="#f0c36a" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'
    + '<path d="M96 50 l16 8 l-16 8"/><path d="M118 50 l16 8 l-16 8"/><path d="M140 50 l16 8 l-16 8"/>'
    + '</g>'
    + '<path class="fx-scene-shield" d="M90 368 L176 398 V508 c0 58-36 104-86 126-50-22-86-68-86-126 V398 Z" fill="none" stroke="#f0c36a" stroke-width="1.6"/>'
    + '<path class="fx-scene-check" d="M62 468 l18 18 32-36" fill="none" stroke="#f0c36a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'
    + '<g class="fx-radar">'
    + '<circle class="fx-pulse" cx="980" cy="330" r="78" fill="none" stroke="#f0c36a" stroke-width="1.2"/>'
    + '<circle class="fx-pulse" cx="980" cy="330" r="118" fill="none" stroke="#f0c36a" stroke-width="1.1"/>'
    + '<circle class="fx-pulse" cx="980" cy="330" r="158" fill="none" stroke="#f0c36a" stroke-width="1"/>'
    + '</g>'
    + '<circle class="fx-orbit-ring" cx="980" cy="330" r="168" fill="none" stroke="#f0c36a" stroke-width="1.2" stroke-dasharray="7 16"/>'
    + '<ellipse class="fx-scene-meridian" cx="980" cy="330" rx="62" ry="168" fill="none" stroke="#f0c36a" stroke-width="1.1"/>'
    + '<g class="fx-scene-spin fx-hero-spin"><circle cx="980" cy="162" r="4.5" fill="#f0c36a"/></g>'
    + '<g class="fx-scene-spin fx-hero-spin fx-hero-spin-2"><circle cx="1148" cy="330" r="3.2" fill="#fff1cc"/></g>'
    + '<g class="fx-scene-spin fx-hero-sweep"><line x1="980" y1="330" x2="980" y2="198" stroke="#f0c36a" stroke-width="1.15"/></g>'
    + '<g class="fx-nodes" fill="#f0c36a"><circle cx="500" cy="58" r="3.2"/><circle cx="760" cy="108" r="2.6"/><circle cx="580" cy="548" r="2.8"/><circle cx="1080" cy="592" r="3"/></g>'
    + '</svg></div>';
  $$(".hero, .page-hero").forEach(function (hero) {
    if (hero.querySelector(".fx-scene")) return;
    hero.insertAdjacentHTML("afterbegin", heroScene);
  });

  var sectionScenes = {
    apps: '<div class="fx-scene" aria-hidden="true"><svg viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice">'
      + '<g class="fx-scene-speed" fill="none" stroke="#f0c36a" stroke-linecap="round">'
      + '<path d="M700 48 H1200" stroke-width="1.6"/><path d="M760 96 H1200" stroke-width="1.2"/>'
      + '<path d="M660 330 H1200" stroke-width="1.4"/><path d="M800 378 H1200" stroke-width="1.1"/>'
      + '</g>'
      + '<g class="fx-scene-chevs" fill="none" stroke="#f0c36a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'
      + '<path d="M640 40 l16 8 l-16 8"/><path d="M664 40 l16 8 l-16 8"/>'
      + '<path d="M600 322 l16 8 l-16 8"/><path d="M624 322 l16 8 l-16 8"/>'
      + '</g>'
      + '<g class="fx-nodes" fill="#f0c36a"><circle cx="1184" cy="48" r="3.2"/><circle cx="1160" cy="96" r="2.6"/><circle cx="1172" cy="330" r="3"/><circle cx="1148" cy="378" r="2.6"/></g>'
      + '</svg></div>',
    pricing: '<div class="fx-scene" aria-hidden="true"><svg viewBox="0 0 1200 640" preserveAspectRatio="xMidYMid slice">'
      + '<circle class="fx-orbit-ring" cx="600" cy="20" r="360" fill="none" stroke="#f0c36a" stroke-width="1.6" stroke-dasharray="10 18"/>'
      + '<circle class="fx-orbit-ring fx-orbit-ring-slow" cx="600" cy="20" r="280" fill="none" stroke="#f0c36a" stroke-width="1.2" stroke-dasharray="5 16"/>'
      + '<circle class="fx-orbit-ring fx-orbit-ring-slow" cx="600" cy="20" r="210" fill="none" stroke="#f0c36a" stroke-width="1" stroke-dasharray="3 12"/>'
      + '</svg></div>',
    reviews: '<div class="fx-scene" aria-hidden="true"><svg viewBox="0 0 1200 480" preserveAspectRatio="xMidYMid slice">'
      + '<g fill="#f0c36a">'
      + '<g transform="translate(220 54)"><g class="fx-twinkle"><polygon points="0,-14 3.8,-4.2 14,-4.2 5.8,-1.4 8.6,9.4 0,3.6 -8.6,9.4 -5.8,-1.4 -14,-4.2 -3.8,-4.2"/></g></g>'
      + '<g transform="translate(300 108)"><g class="fx-twinkle"><polygon points="0,-9 2.5,-2.7 9,-2.7 3.8,-0.9 5.6,6 0,2.4 -5.6,6 -3.8,-0.9 -9,-2.7 -2.5,-2.7"/></g></g>'
      + '<g transform="translate(900 58)"><g class="fx-twinkle"><polygon points="0,-14 3.8,-4.2 14,-4.2 5.8,-1.4 8.6,9.4 0,3.6 -8.6,9.4 -5.8,-1.4 -14,-4.2 -3.8,-4.2"/></g></g>'
      + '<g transform="translate(990 112)"><g class="fx-twinkle"><polygon points="0,-10 2.8,-3 10,-3 4.2,-1 6.2,6.6 0,2.6 -6.2,6.6 -4.2,-1 -10,-3 -2.8,-3"/></g></g>'
      + '<g transform="translate(240 400)"><g class="fx-twinkle"><polygon points="0,-10 2.8,-3 10,-3 4.2,-1 6.2,6.6 0,2.6 -6.2,6.6 -4.2,-1 -10,-3 -2.8,-3"/></g></g>'
      + '<g transform="translate(960 392)"><g class="fx-twinkle"><polygon points="0,-13 3.5,-3.9 13,-3.9 5.4,-1.3 8,8.6 0,3.4 -8,8.6 -5.4,-1.3 -13,-3.9 -3.5,-3.9"/></g></g>'
      + '</g></svg></div>'
  };
  Object.keys(sectionScenes).forEach(function (id) {
    var section = document.getElementById(id);
    if (!section || section.querySelector(":scope > .fx-scene")) return;
    section.insertAdjacentHTML("afterbegin", sectionScenes[id]);
  });

  var routeMap = document.querySelector('.map-card[data-map="scene"]');
  if (routeMap && !routeMap.querySelector(".fx-scene")) {
    routeMap.insertAdjacentHTML("beforeend", '<div class="fx-scene" aria-hidden="true"><svg viewBox="0 0 1000 560" preserveAspectRatio="none">'
      + '<g class="fx-scene-speed" fill="none" stroke="#f6d48a" stroke-linecap="round" stroke-width="2">'
      + '<path d="M120 360 C 280 80, 620 60, 860 210"/>'
      + '<path d="M180 420 C 360 180, 700 140, 900 300"/>'
      + '<path d="M90 250 C 260 300, 540 40, 820 160"/>'
      + '<path d="M240 460 C 420 240, 640 200, 780 250"/>'
      + '</g>'
      + '<g class="fx-nodes" fill="#ffe7b0">'
      + '<circle cx="860" cy="210" r="5"/><circle cx="900" cy="300" r="4.4"/><circle cx="820" cy="160" r="4"/>'
      + '<circle cx="120" cy="360" r="3.4"/><circle cx="780" cy="250" r="4.2"/>'
      + '</g></svg></div>');
  }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && "IntersectionObserver" in window) {
    document.documentElement.classList.add("motion");
    var revealNodes = $$(
      ".hero-copy, .hero-visual, .page-hero h1, .page-hero .lede, .page-hero p, .section h2, .block h2, .why-grid > article, .plan-card, .review-card, .price-card, .compare, .info-card, .perk, .card-grid > .card, .post-grid > .post, .shot-row > figure, .map-card, .country-cols > li, .checks > li, .stat-row > *, .steps > *, .auth-card, .faq-item, .foot-grid > *, .logo-row > *, .device-pick, .prose > p, .prose > h2, .prose > h3, .prose > ul, table, .speed-copy, .apps-copy"
    ).filter(function (el) {
      return !el.closest(".site-header, .modal, .chat-panel, .cookie");
    });
    var byParent = new Map();
    revealNodes.forEach(function (el) {
      el.classList.add("reveal");
      var list = byParent.get(el.parentElement) || [];
      list.push(el);
      byParent.set(el.parentElement, list);
    });
    byParent.forEach(function (list) {
      list.forEach(function (el, index) {
        el.style.setProperty("--d", Math.min(index, 4) * 40 + "ms");
      });
    });
    void document.body.offsetWidth;
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("shown");
        revealObserver.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.08 });
    revealNodes.forEach(function (el) {
      var box = el.getBoundingClientRect();
      if (box.top < window.innerHeight * 0.94 && box.bottom > 0) el.classList.add("shown");
      else revealObserver.observe(el);
    });
  }
