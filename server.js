require('dotenv').config();
const path = require('path');
const express = require('express');
const { Telegraf, Markup } = require('telegraf');

const { BOT_TOKEN, WEBAPP_URL } = process.env;
const PORT = process.env.PORT || 3000;

if (!BOT_TOKEN || !WEBAPP_URL) {
  console.error('Missing BOT_TOKEN or WEBAPP_URL. Check your environment variables.');
  process.exit(1);
}
if (!WEBAPP_URL.startsWith('https://')) {
  console.error('WEBAPP_URL must be an HTTPS URL (Telegram requires it).');
  process.exit(1);
}

// ---------- Web server: hosts the Mini App ----------
const app = express();
app.use(express.static(path.join(__dirname, 'public')));
app.get('/health', (_req, res) => res.send('ok'));

app.listen(PORT, () => {
  console.log(`Mini App server listening on port ${PORT}`);
});

// ---------- Telegram bot ----------
const bot = new Telegraf(BOT_TOKEN);

const openAppsKeyboard = Markup.inlineKeyboard([
  Markup.button.webApp('OPEN APPS', WEBAPP_URL),
]);

const WELCOME = [
  '<b>Welcome to Social Apps in Telegram</b>',
  '',
  'Tap <b>OPEN APPS</b> below to choose TikTok, Facebook, Instagram, X or Threads.',
  '',
  '• Each site opens on its official website',
  '• Log in on the site itself (this bot never sees your password)',
  '• If a site does not load, use its "Browser" button in the app',
  '',
  'Type /help for more information.',
].join('\n');

const HELP = [
  '<b>Help</b>',
  '',
  '/start – Show the welcome message and the OPEN APPS button',
  '/help – Show this help message',
  '',
  '<b>Troubleshooting</b>',
  '• If a site shows a blank or blocked page, tap its "Browser" button.',
  '• Login may need the browser or the site\'s own app.',
  '• Some features may not work inside Telegram at all.',
].join('\n');

bot.start(async (ctx) => {
  try {
    await ctx.replyWithHTML(WELCOME, openAppsKeyboard);
  } catch (err) {
    console.error('/start failed:', err);
  }
});

bot.help(async (ctx) => {
  try {
    await ctx.replyWithHTML(HELP, openAppsKeyboard);
  } catch (err) {
    console.error('/help failed:', err);
  }
});

// Any other text gets a friendly pointer instead of silence
bot.on('message', async (ctx) => {
  try {
    await ctx.reply('Tap /start to open the apps, or /help for instructions.');
  } catch (err) {
    console.error('message handler failed:', err);
  }
});

// Central error handler so one bad update never crashes the bot
bot.catch((err, ctx) => {
  console.error(`Bot error for update ${ctx.update.update_id}:`, err);
});

bot.launch()
  .then(() => console.log('Telegram bot started (long polling).'))
  .catch((err) => {
    console.error('Failed to start Telegram bot. Check BOT_TOKEN:', err.message);
    process.exit(1);
  });

// Graceful shutdown (Render sends SIGTERM on redeploy)
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
