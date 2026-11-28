# 4 Cut Dat — Barbershop Website

Static site for **4cutdat.com**, hosted on Vercel.

## Structure
```
index.html       Landing page (hero, services, about, hours, booking)
styles.css       Styles
script.js        Mobile nav + booking form (front-end only for now)
assets/          Favicon and images
vercel.json      Vercel config (clean URLs, security headers, caching)
robots.txt / sitemap.xml
```

## Run locally
```bash
npx serve .
```
Then open http://localhost:3000

## Deploy
1. Push to GitHub.
2. In Vercel: **Add New → Project → Import** the repo. Framework preset: **Other**. No build command, output directory = root.
3. Vercel → Project → **Settings → Domains** → add `4cutdat.com` and `www.4cutdat.com`, then set the DNS records Vercel shows at your domain registrar.

## To customize
Search `index.html` for placeholders: prices, address, phone, hours, social links.

## Booking (next phase)
The form in `#book` currently only shows a confirmation message. Plan:
- Add `api/book.js` (Vercel serverless function) that receives the form POST.
- Forward the request to Telegram via the Bot API (`TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` stored as Vercel env vars).
- Optionally create a Google Calendar event, or swap in Cal.com / Calendly embed.
