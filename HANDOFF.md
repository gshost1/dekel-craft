---
date: 2026-09-04
type: handoff
status: vercel pending, supabase blocked by Management API outage
project: ~/dekel-craft
---

# Handoff: Dekel Craft website store

Do not re-scrape Instagram. Catalog is in `js/products.js` and `supabase/migrations/001_init.sql`.

## This session

Georgiy: host on Vercel, Supabase backend, no Stripe, no real prices yet.

Frontend is wired: fetch `products`, insert `orders` / `custom_requests`, still DM checkout. Fallback catalog if Supabase is missing.

**Blocked:** Supabase Management API partial outage (`status.supabase.com`). Cannot create `dekel-craft` or resume paused `gshost1's Project` (`jrxglpjxxevzleeajpye`). Error: "This operation is currently unavailable."

Existing org `ztdovrmiygpfelwxjhei` (Free, 2 paused projects):
- `jrxglpjxxevzleeajpye` — gshost1's Project (intended reuse)
- `riaumzckxesrmybijvvz` — Insta scrape (leave it)

DB password for the *new* project attempt is in `.env` as `SUPABASE_DB_PASSWORD` (gitignored). New project did not exist yet.

When Management API is operational:
1. Resume `jrxglpjxxevzleeajpye` (or retry create `dekel-craft`)
2. Run `supabase/migrations/001_init.sql` in SQL editor
3. Copy URL + anon key into `.env` and Vercel env `SUPABASE_URL` / `SUPABASE_ANON_KEY`
4. `node scripts/write-config.js` and redeploy
5. Verify shop loads from `products` and an order insert lands in Table Editor

No Stripe until prices exist.
