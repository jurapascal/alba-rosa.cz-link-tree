window.dataLayer = window.dataLayer || [];
function gtag() {
  dataLayer.push(arguments);
}
gtag("js", new Date());

gtag("config", "G-EFPEG1VD81");

// Google Analytics loads after the first interaction or shortly after the page has loaded,
// so it does not block the main thread while the page renders. Queued calls above are sent then.
(function () {
  var loaded = false;
  function loadAnalytics() {
    if (loaded) return;
    loaded = true;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=G-EFPEG1VD81";
    document.head.appendChild(s);
  }
  ["pointerdown", "keydown", "touchstart", "scroll"].forEach(function (type) {
    window.addEventListener(type, loadAnalytics, { once: true, passive: true });
  });
  window.addEventListener("load", function () {
    setTimeout(loadAnalytics, 4000);
  });
})();
