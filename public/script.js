// Official websites only. Each entry is opened exactly as listed here.
// No passwords are collected, stored, or passed along.
const SITES = [
  { name: 'TikTok', url: 'https://www.tiktok.com/' },
  { name: 'Facebook', url: 'https://www.facebook.com/' },
  { name: 'Instagram', url: 'https://www.instagram.com/' },
  { name: 'X (Twitter)', url: 'https://x.com/' },
  { name: 'Threads', url: 'https://www.threads.net/' },
];

const tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;

if (tg) {
  tg.ready();
  tg.expand(); // full-height Mini App where supported
}

// Primary: navigate this Mini App's own page to the site (not an iframe).
// Some sites refuse to load inside Telegram's webview; the Browser button handles that.
function openInside(url) {
  window.location.href = url;
}

// Fallback: open the site in the device's external browser.
function openOutside(url) {
  if (tg && typeof tg.openLink === 'function') {
    tg.openLink(url);
  } else {
    window.open(url, '_blank', 'noopener');
  }
}

function renderSites() {
  const list = document.getElementById('sites');

  SITES.forEach((site) => {
    const card = document.createElement('div');
    card.className = 'card';

    const title = document.createElement('span');
    title.className = 'card-title';
    title.textContent = site.name;

    const actions = document.createElement('div');
    actions.className = 'card-actions';

    const openBtn = document.createElement('button');
    openBtn.className = 'btn primary small';
    openBtn.textContent = 'Open';
    openBtn.addEventListener('click', () => openInside(site.url));

    const browserBtn = document.createElement('button');
    browserBtn.className = 'btn secondary small';
    browserBtn.textContent = 'Browser';
    browserBtn.addEventListener('click', () => openOutside(site.url));

    actions.append(openBtn, browserBtn);
    card.append(title, actions);
    list.appendChild(card);
  });
}

renderSites();
