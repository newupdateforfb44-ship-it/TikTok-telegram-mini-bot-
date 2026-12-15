# TikTok in Telegram (Mini App + Bot)

A Telegram bot with a Mini App that opens the official TikTok website
(https://www.tiktok.com/) inside Telegram, with an external-browser fallback.

- No iframe, no clone, no fake login.
- Passwords are never collected or stored by this project.

## 1. Install locally

    npm install
    cp .env.example .env
    # edit .env and set BOT_TOKEN and WEBAPP_URL
    npm start

Note: Telegram requires an HTTPS WEBAPP_URL. For local testing, expose
port 3000 with an HTTPS tunnel (for example, ngrok or cloudflared) and
set WEBAPP_URL to that address.

## 2. Configure the bot token

1. In Telegram, open @BotFather and send /newbot. Follow the prompts.
2. Copy the token BotFather gives you.
3. Put it in `.env` as BOT_TOKEN. Never commit `.env` or paste the token into
   HTML, JavaScript, or a public repository.

## 3. Deploy on Render

1. Push this project to a GitHub repository (`.env` is ignored by git).
2. In Render, choose New > Web Service and connect the repository.
3. Settings:
   - Runtime: Node
   - Build command: `npm install`
   - Start command: `npm start`
4. Under Environment, add:
   - `BOT_TOKEN` = your BotFather token
   - `WEBAPP_URL` = your Render URL, for example `https://tiktok-miniapp.onrender.com`
5. Deploy. Check `https://YOUR-APP.onrender.com/health` returns `ok`.

## 4. Connect the Mini App with BotFather

1. Send /mybots to @BotFather and choose your bot.
2. Choose Bot Settings > Menu Button > Configure menu button (or use /setmenubutton).
3. Set the URL to your `WEBAPP_URL` and the title to `OPEN TIKTOK`.

The inline OPEN TIKTOK button sent by /start already launches the Mini App
without this step. The menu button is optional.

## 5. Test on Android Telegram

1. Open your bot and send /start.
2. Tap OPEN TIKTOK. The Mini App should open in Telegram.
3. Tap "Open TikTok". Confirm whether TikTok loads inside Telegram.
4. If it does not load, tap "Open in browser (fallback)". It should open
   tiktok.com in the external browser.
5. Send /help and an arbitrary text message to confirm error handling.

Record what actually happens for each step. Do not assume TikTok login or
signup works inside Telegram until you have tested it.

## What works where

| Feature                       | Inside Telegram | External browser |
|-------------------------------|-----------------|------------------|
| Bot commands and OPEN button  | Yes             | n/a              |
| Browsing tiktok.com           | May be blocked  | Yes              |
| Signup / login on TikTok      | Untested        | Yes (recommended)|

## Troubleshooting

- Bot does not respond: check BOT_TOKEN and that the Render service is running.
- Mini App shows an error: check that WEBAPP_URL is HTTPS and matches the Render URL.
- TikTok page is blank: use the external-browser fallback. TikTok controls whether it can be shown in a webview.
