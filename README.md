# Dekel Craft

Website store for [@dekeleathercraft](https://www.instagram.com/dekeleathercraft/). Family-owned handmade leather goods, San Francisco.

Orders still finish in Instagram DMs. Prices on the site are starting points until the maker confirms. Stripe is not wired yet.

## Local

```bash
cd ~/dekel-craft
node scripts/write-config.js
python3 -m http.server 4173
```

Open http://127.0.0.1:4173

Without Supabase env vars the catalog falls back to `js/products.js`.

## Supabase

Tables: `products` (public read), `orders` and `custom_requests` (public insert only). Schema and seed: `supabase/migrations/001_init.sql`.

Copy `.env.example` to `.env` and fill `SUPABASE_URL` + `SUPABASE_ANON_KEY`, then `node scripts/write-config.js`. Change prices later in the Table Editor.

## Deploy

GitHub → Vercel. Build runs `node scripts/write-config.js` from `SUPABASE_URL` and `SUPABASE_ANON_KEY` (set those in the Vercel project env). Anon key is public by design; never put the service-role key in the frontend.
