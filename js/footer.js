(function () {
  var foot = [
    '<footer class="site-footer fx-foot">',
    '<div class="container">',
    '<div class="fx-trust">',
    '<article><span class="fx-ticon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg></span><div><strong>No-Logs Policy</strong><p>Your privacy, your promise.</p></div></article>',
    '<article><span class="fx-ticon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"/></svg></span><div><strong>Encryption on the tunnel</strong><p>Traffic stays protected.</p></div></article>',
    '<article><span class="fx-ticon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="8"/><path d="M12 8v5"/><circle cx="12" cy="16" r="0.6" fill="currentColor"/></svg></span><div><strong>24/7 Support</strong><p>We\'re here to help.</p></div></article>',
    '<article><a href="refund.html"><span class="fx-ticon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 7h16v10H4z"/><path d="M4 7l8 6 8-6"/></svg></span><div><strong>Money-Back Guarantee</strong><p>See the refund policy.</p></div></a></article>',
    '</div>',
    '<div class="fx-foot-grid">',
    '<div class="fx-brand"><img class="logo-mark" src="images/wordmark.png" alt="FalconX-Fast VPN Proxy"><p>FalconX-Fast VPN Proxy gives you secure, private, and unrestricted access to the internet. Fast, reliable, and easy to use worldwide.</p></div>',
    '<div><h4>Product</h4><a href="features.html">Features</a><a href="network.html">Locations</a><a href="download.html">Apps</a><a href="pricing.html">Pricing</a><a href="support.html">FAQ</a></div>',
    '<div><h4>Company</h4><a href="about.html">About Us</a><a href="support.html#contact">Contact</a><a href="privacy.html">Privacy Policy</a><a href="terms.html">Terms of Service</a><a href="refund.html">Refund Policy</a></div>',
    '<div><h4>Apps</h4><a href="apps/FalconX-setup.exe" download="FalconX-setup.exe">Windows</a><a href="download.html#macos">macOS</a><a href="download.html#ios">iOS</a><a href="download.html#android">Android</a><a href="apps/falconx.tar.gz" download="falconx.tar.gz">Linux</a><a href="download.html#router">Router</a></div>',
    '<div><h4>Stay Updated</h4><p>Get the latest news and offers.</p>',
    '<form class="fx-news" data-signup><input type="email" placeholder="Your email" autocomplete="email" required aria-label="Email"><button type="submit" aria-label="Sign up">→</button><p class="form-error" role="status"></p></form></div>',
    '</div>',
    '<div class="fx-copy"><span>© 2012-2026 FalconX-Fast VPN Proxy.</span>',
    '<p class="disclaimer">FalconX-Fast VPN Proxy is an original demo inspired by the structure of a public VPN homepage. It is not affiliated with Astrill. Press names, reviews, prices, and server stats on this site are fictional.</p></div>',
    '</div></footer>'
  ].join("");
  foot += [
    '<button class="chat-launcher" type="button" aria-label="Open chat window">💬</button>',
    '<section class="chat-panel" id="chat-panel" hidden>',
    "<header><strong>FalconX-Fast VPN Proxy support</strong><button type=\"button\" id=\"chat-close\" aria-label=\"Close chat\">×</button></header>",
    '<div class="chat-log" id="chat-log"><div class="bubble">Hi. Ask about plans, apps, or setup. This chat stays in your browser.</div></div>',
    '<form class="chat-form" id="chat-form"><input name="msg" aria-label="Message" placeholder="Write a message" required><button type="submit">Send</button></form>',
    "</section>",
    '<section class="cookie" id="cookie-bar" hidden>',
    "<strong>Cookies on this demo</strong>",
    "<p>FalconX-Fast VPN Proxy stores language, session, and cookie choices in this browser only.</p>",
    '<div class="row"><button class="btn btn-solid" type="button" id="cookie-ok">Allow</button>',
    '<button class="btn btn-ghost" type="button" id="cookie-no">Decline</button></div>',
    "</section>",
    '<section class="modal" id="video-modal" hidden>',
    '<div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="video-title">',
    '<header><h3 id="video-title">How FalconX-Fast VPN Proxy works</h3><button type="button" id="video-close" aria-label="Close">×</button></header>',
    '<div class="steps">',
    '<article class="step"><strong>1. Connect</strong><p>The app opens a tunnel from your device to a FalconX-Fast VPN Proxy server you pick.</p></article>',
    '<article class="step"><strong>2. Encrypt</strong><p>Traffic inside the tunnel is encrypted before it crosses the local network.</p></article>',
    '<article class="step"><strong>3. Exit</strong><p>Sites see the server address. Shadow Mode is the option built for stricter networks.</p></article>',
    "</div></div></section>"
  ].join("");
  document.getElementById("site-footer").innerHTML = foot;
})();
