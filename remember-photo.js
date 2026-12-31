// "Get Pingster free" remembers which picture was tapped, so Open in the new app goes straight to it
// (src/lib/sentPhoto.ts in the app, 1.0.12 and up; same idea as links/src/lib/page.ts).
// Android: inside the Google Play address. iPhone: copied as a link, and Pingster asks to paste it once.
(function () {
  var ua = navigator.userAgent || '';
  var ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (!ios && !/Android/.test(ua)) return;
  [['storyGet', 'storyOpen'], ['birdGet', 'birdOpen'], ['get', 'open']].forEach(function (pair) {
    var get = document.getElementById(pair[0]), open = document.getElementById(pair[1]);
    if (!get || !open) return;
    if (ios) {
      var note = document.createElement('p');
      note.className = 'paste-note';
      note.style.cssText = 'margin:10px 0 16px;font-size:15px';
      note.textContent = 'If your iPhone asks to paste, tap Allow. That opens your picture.';
      get.nextElementSibling.insertAdjacentElement('afterend', note);
    }
    get.addEventListener('click', function () {
      var m = /^https:\/\/see\.pingsterapp\.com\/([0-9a-f-]{36})$/.exec(open.href);
      if (!m) return;
      if (!ios) {
        get.href = get.href.replace(/&referrer=.*$/, '') + '&referrer=' + encodeURIComponent('story=' + m[1]);
        return;
      }
      var put = function (ev) {
        ev.clipboardData.setData('text/uri-list', m[0]);
        ev.clipboardData.setData('text/plain', m[0]);
        ev.preventDefault();
      };
      // Inside the box: a dialog blocks everything outside it, so the copy has to start in there.
      var t = document.createElement('textarea');
      t.value = m[0];
      t.readOnly = true;
      t.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px';
      get.parentNode.appendChild(t);
      document.addEventListener('copy', put);
      try {
        t.focus({ preventScroll: true });
        t.setSelectionRange(0, m[0].length);
        document.execCommand('copy');
      } catch (e) {}
      document.removeEventListener('copy', put);
      t.remove();
    });
  });
})();
