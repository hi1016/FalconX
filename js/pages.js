import { $, $$ } from "./dom.js";

  var ipBtn = $("#ip-btn");
  if (ipBtn) {
    ipBtn.addEventListener("click", function () {
      var out = $("#ip-out");
      out.textContent = "Looking up...";
      fetch("https://api.ipify.org?format=json")
        .then(function (r) { return r.json(); })
        .then(function (data) { out.textContent = "Public address reported by the lookup service: " + data.ip; })
        .catch(function () { out.textContent = "The lookup service did not respond from this browser."; });
    });
  }
  var pass = $("#password-check");
  if (pass) {
    pass.addEventListener("input", function () {
      var value = pass.value;
      var score = 0;
      if (value.length >= 8) score += 1;
      if (value.length >= 12) score += 1;
      if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score += 1;
      if (/\d/.test(value)) score += 1;
      if (/[^A-Za-z0-9]/.test(value)) score += 1;
      var labels = ["Too short", "Weak", "Okay", "Good", "Strong", "Strong"];
      $("#meter").style.width = (score / 5 * 100) + "%";
      $("#pass-label").textContent = value ? labels[score] : "Type to check strength locally";
    });
  }

  var search = $("#review-search");
  if (search) {
    var cards = $$("[data-review]");
    search.addEventListener("input", function () {
      var q = search.value.toLowerCase();
      cards.forEach(function (card) {
        card.hidden = card.textContent.toLowerCase().indexOf(q) === -1;
      });
    });
  }

  var filterButtons = $$(".filters button");
  var platformCards = $$("[data-platform]");
  function applyFilter(key) {
    filterButtons.forEach(function (b) {
      var on = b.getAttribute("data-filter") === key;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    var shown = 0;
    platformCards.forEach(function (card) {
      var hide = key !== "all" && card.getAttribute("data-platform") !== key;
      card.hidden = hide;
      if (!hide) shown += 1;
    });
    var status = $("#filter-status");
    if (status) {
      var label = key === "all" ? "all platforms" : key + (shown === 1 ? " option" : " options");
      status.textContent = "Showing " + shown + " " + label;
    }
  }
  if (filterButtons.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyFilter(btn.getAttribute("data-filter"));
      });
    });
  }

  var devicePick = $("#device-pick");
  if (devicePick && platformCards.length) {
    var ua = navigator.userAgent || "";
    var detected = "android";
    if (/Android/i.test(ua)) detected = "android";
    else if (/iPhone|iPad|iPod/i.test(ua)) detected = "ios";
    else if (/Win/i.test(ua)) detected = "windows";
    else if (/Mac/i.test(ua)) detected = "macos";
    else if (/Linux/i.test(ua)) detected = "linux";
    var current = document.getElementById(detected);
    if (current) {
      var badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = "This device";
      current.classList.add("is-current");
      current.insertBefore(badge, current.firstChild);
      current.parentNode.insertBefore(current, current.parentNode.firstChild);
      var deviceIcon = $("#device-icon");
      var platformIcon = current.querySelector(".plat-icon svg");
      if (deviceIcon && platformIcon) deviceIcon.replaceChildren(platformIcon.cloneNode(true));
      $("#device-kicker").textContent = "For this device";
      $("#device-name").textContent = current.getAttribute("data-label");
      $("#device-note").textContent = current.getAttribute("data-note");
      var action = $("#device-action");
      action.textContent = current.getAttribute("data-cta");
      action.setAttribute("href", current.getAttribute("data-href"));
      var fileName = current.getAttribute("data-download");
      if (fileName) action.setAttribute("download", fileName);
      else action.removeAttribute("download");
      if (current.getAttribute("data-external") === "true") {
        action.setAttribute("target", "_blank");
        action.setAttribute("rel", "noopener noreferrer");
      } else {
        action.removeAttribute("target");
        action.removeAttribute("rel");
      }
      var storeCard = platformCards.filter(function (card) { return card.getAttribute("data-external") === "true"; })[0];
      if (storeCard && detected !== storeCard.id) {
        var alt = $("#device-alt");
        alt.hidden = false;
        alt.innerHTML = 'A store build is listed for ' + storeCard.getAttribute("data-label") + '. <a href="' + storeCard.getAttribute("data-href") + '">Open that listing</a>.';
      }
    }
    var hashId = (location.hash || "").replace("#", "");
    var hashed = document.getElementById(hashId);
    if (hashed && hashed.getAttribute("data-platform")) {
      applyFilter(hashed.getAttribute("data-platform"));
      hashed.scrollIntoView();
    }
  }

  var serverPins = [
    { x: 27.95, y: 22.03 },
    { x: 17.15, y: 26.62 },
    { x: 22.55, y: 31.38, extra: true },
    { x: 37.05, y: 54.05 },
    { x: 49.95, y: 18.35 },
    { x: 51.35, y: 17.90 },
    { x: 55.00, y: 14.57 },
    { x: 50.65, y: 19.60 },
    { x: 52.40, y: 18.97 },
    { x: 55.85, y: 17.99, extra: true },
    { x: 54.00, y: 18.97 },
    { x: 52.35, y: 20.23 },
    { x: 53.45, y: 22.84 },
    { x: 48.95, y: 23.56 },
    { x: 65.35, y: 30.85, extra: true },
    { x: 70.25, y: 33.72 },
    { x: 82.55, y: 32.73, extra: true },
    { x: 81.95, y: 24.91, extra: true },
    { x: 85.70, y: 25.90 },
    { x: 80.85, y: 41.28, extra: true },
    { x: 57.80, y: 55.31, extra: true },
    { x: 92.75, y: 58.54, extra: true }
  ];
  $$(".map-card").forEach(function (card) {
    if (card.getAttribute("data-map") === "scene") return;
    var showAll = card.getAttribute("data-map") === "all";
    var list = document.createElement("ul");
    list.className = "map-pins";
    list.setAttribute("aria-label", "Server locations");
    serverPins.forEach(function (pin) {
      if (pin.extra && !showAll) return;
      var item = document.createElement("li");
      item.style.left = pin.x + "%";
      item.style.top = pin.y + "%";
      var dot = document.createElement("span");
      dot.className = "map-dot";
      item.appendChild(dot);
      list.appendChild(item);
    });
    card.appendChild(list);
  });
