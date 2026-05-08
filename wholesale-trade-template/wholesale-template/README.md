# 🏭 Wholesale / Trade Supplier Website Template

Production-ready Next.js website for B2B wholesale & trade suppliers. **Everything controlled from `.env`** — duplicate on Vercel, fill env vars, live in minutes.

## Deploy in 5 Minutes

```bash
git clone https://github.com/YOUR_USERNAME/wholesale-template.git
cd wholesale-template
cp .env.example .env.local
# Fill in your details
npm install && npm run dev
```

Then: Vercel → New Project → Import repo → paste env vars → Deploy ✅

## Pages
- `/` — Cinematic homepage
- `/products` — Full product catalogue
- `/about` — About + owner + certs + clients
- `/enquiry` — WhatsApp bulk quote form
- `/contact` — Contact + map
- `/sitemap.xml` — Auto-generated
- `/robots.txt` — Auto-generated
- `/api/llms` — llms.txt for AI

## .env Controls Everything
Logo, colors, all text, products (8 categories), stats, testimonials, certifications, SEO per page, WhatsApp number, Google Maps, business hours, maintenance mode, feature toggles.

New client = duplicate repo + new `.env` values. Zero code changes needed.
