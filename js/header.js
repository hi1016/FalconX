(function () {
  var page = document.body.getAttribute("data-page") || "";
  var languages = ["English", "中文", "Русский", "Français", "Deutsch", "Español", "Português", "Polski", "العربية", "Türkçe", "Türkmen", "한국어", "日本語", "ไทย"];
  function langMenu() {
    return languages.map(function (name) {
      return '<a href="#" data-lang="' + name + '">' + name + "</a>";
    }).join("");
  }
  function item(href, label, id) {
    return '<li><a' + (page === id ? ' class="active"' : "") + ' href="' + href + '">' + label + "</a></li>";
  }
  document.getElementById("site-header").innerHTML = [
    '<a class="skip" href="#content">Skip to content</a>',
    '<header class="site-header fx-header">',
    '<div class="container bar">',
    '<a class="logo" href="index.html" aria-label="FalconX-Fast VPN Proxy home">',
    '<img class="logo-mark" src="images/wordmark.png" alt="FalconX-Fast VPN Proxy">',
    "</a>",
    '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-panel">Menu</button>',
    '<div class="nav-panel" id="nav-panel">',
    '<ul class="nav-links fx-nav">',
    item("features.html", "Features", "features"),
    item("network.html", "Locations", "network"),
    item("download.html", "Apps", "download"),
    item(page === "home" ? "#pricing" : "pricing.html", "Pricing", "pricing"),
    item(page === "home" ? "#reviews" : "reviews.html", "Reviews", "reviews"),
    item("support.html", "FAQ", "support"),
    '<li class="has-sub fx-lang">',
    '<button type="button" id="lang-btn" data-full="1" aria-expanded="false"><span class="fx-globe" aria-hidden="true"></span>English <span class="caret">▾</span></button>',
    '<div class="dropdown lang-menu" id="lang-menu">',
    langMenu(),
    "</div></li>",
    '<li id="account-slot"><a' + (page === "login" || page === "account" ? ' class="active"' : "") + ' href="login.html">Log in</a></li>',
    '<li><a class="nav-cta" href="signup.html">Get FalconX</a></li>',
    "</ul></div></div></header>"
  ].join("");
})();
