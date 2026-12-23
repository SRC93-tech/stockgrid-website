// Name the business if the link carries it (#b=...), shown with textContent
// only, never as HTML. "Open in StockGrid" is an Android intent link that
// hands the same details to the app on this phone (it cannot carry a #
// part, so they go after ?; the app reads either). Nothing is sent to any
// server; without the app, Android goes to the Play Store instead.
(function () {
  try {
    var params = new URLSearchParams(window.location.hash.substring(1));
    var business = (params.get('b') || '').trim().slice(0, 80);
    if (business) {
      document.getElementById('pageTitle').textContent = 'Join ' + business + ' on StockGrid';
      document.title = 'Join ' + business + ' — StockGrid';
    }
    var email = (params.get('e') || '').trim();
    if (email && /Android/i.test(navigator.userAgent)) {
      var forward = new URLSearchParams();
      ['e', 'b', 'n'].forEach(function (key) {
        var value = params.get(key);
        if (value) forward.set(key, value);
      });
      var store = 'https://play.google.com/store/apps/details?id=com.stockgrid.android';
      var open = document.getElementById('openApp');
      open.href = 'intent://stockgrid.co.in/join.html?' + forward.toString() +
        '#Intent;scheme=https;package=com.stockgrid.android;S.browser_fallback_url=' +
        encodeURIComponent(store) + ';end';
      open.style.display = '';
    }
  } catch (e) { /* keep the plain page */ }
})();
