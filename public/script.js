// Official TikTok website. Only this URL is ever opened.
const TIKTOK_URL = 'https://www.tiktok.com/';

const tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;

if (tg) {
  tg.ready();
  tg.expand(); // full-height Mini App where supported
}

// Primary: navigate this Mini App's own page to TikTok (not an iframe).
// TikTok may refuse to load inside Telegram's webview; the fallback handles that.
document.getElementById('openInside').addEventListener('click', () => {
  window.location.href = TIKTOK_URL;
});

// Fallback: open TikTok in the device's external browser.
document.getElementById('openOutside').addEventListener('click', () => {
  if (tg && typeof tg.openLink === 'function') {
    tg.openLink(TIKTOK_URL);
  } else {
    window.open(TIKTOK_URL, '_blank', 'noopener');
  }
});
