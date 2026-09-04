-- Catalog, orders, and custom requests for Dekel Craft.
-- Prices are starting points until the maker confirms. No Stripe yet.

create table if not exists public.products (
  slug text primary key,
  name text not null,
  price numeric,
  category text not null,
  tag text,
  image text not null,
  images text[] not null default '{}',
  colors text[] not null default '{}',
  blurb text,
  description text,
  ig text,
  sort int not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  note text,
  items jsonb not null,
  total numeric,
  status text not null default 'pending_dm'
);

create table if not exists public.custom_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  piece text,
  color text,
  notes text,
  status text not null default 'new'
);

alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.custom_requests enable row level security;

drop policy if exists "public read active products" on public.products;
create policy "public read active products"
  on public.products for select
  to anon, authenticated
  using (active = true);

drop policy if exists "public insert orders" on public.orders;
create policy "public insert orders"
  on public.orders for insert
  to anon, authenticated
  with check (
    name is not null
    and email is not null
    and status = 'pending_dm'
  );

drop policy if exists "public insert custom requests" on public.custom_requests;
create policy "public insert custom requests"
  on public.custom_requests for insert
  to anon, authenticated
  with check (
    name is not null
    and email is not null
    and status = 'new'
  );

insert into public.products
  (slug, name, price, category, tag, image, images, colors, blurb, description, ig, sort)
values
  (
    'sleeve-cognac',
    'Buttero Sunglasses Sleeve',
    68,
    'sleeves',
    'Italian leather',
    'images/sleeve-cognac.jpg',
    array['images/sleeve-cognac.jpg', 'images/sleeve-midnight.jpg'],
    array['Cognac', 'Midnight'],
    'A slim sleeve cut from Conceria Walpier Buttero, veg-tanned in Tuscany. Palm stamp. Saddle-stitched by hand.',
    'Sunglasses sleeve in Italian Buttero from Conceria Walpier. Vegetable-tanned so the hide darkens and glows with carry. Closed with a saddle stitch and marked with the Dekel palm. Made to order in San Francisco.',
    'https://www.instagram.com/dekeleathercraft/p/Db6T6qgj1V8/',
    10
  ),
  (
    'cardholder-classic',
    'Classic Cardholder',
    58,
    'cardholders',
    'Bestseller',
    'images/cardholder-classic.jpg',
    array['images/cardholder-classic.jpg'],
    array['Cognac'],
    'Minimal cardholder, white saddle stitch, Dekel stamp on the face. Holds the cards you actually use.',
    'Our beloved minimalist cardholder. Full-grain leather, hand saddle-stitched in white thread, with the Dekel mark pressed into the hide. Pocket-thin. Special orders welcome.',
    'https://www.instagram.com/dekeleathercraft/p/DXhqG9TmaoL/',
    20
  ),
  (
    'cardholder-twotone',
    'Two-Tone Cardholder',
    72,
    'cardholders',
    'Palm stamp',
    'images/cardholder-twotone.jpg',
    array['images/cardholder-twotone.jpg', 'images/cardholder-duo.jpg'],
    array['Tan / Burgundy'],
    'Two hides, one stitch line. Tan over burgundy with the palm stamp on the front panel.',
    'Duo-coloured cardholder for your essentials. Two skins meet at a clean pocket edge, saddle-stitched, palm-stamped. DM us a colour pair if you want it built your way.',
    'https://www.instagram.com/dekeleathercraft/reel/DIITs0sxT7q/',
    30
  ),
  (
    'cardholder-wine',
    'Wine-Thread Cardholder',
    62,
    'cardholders',
    'Wine stitch',
    'images/cardholder-wine.jpg',
    array['images/cardholder-wine.jpg'],
    array['Russet'],
    'Russet leather, wine-coloured thread. A quiet piece for cards and a little cash.',
    'Minimalist cardholder in a warm russet hide, hand-sewn with wine thread. The stitch is the whole point. Great for everyday essentials.',
    'https://www.instagram.com/dekeleathercraft/p/DHbysPyToLp/',
    40
  ),
  (
    'charm-horse',
    'Horse Purse Charm',
    36,
    'charms',
    'Hand sewn',
    'images/charm-horse.jpg',
    array['images/charm-horse.jpg'],
    array['Blue / Mustard'],
    'A tiny leather horse for your bag. Hand-sewn, fringed mane, hanging strap.',
    'Handmade leather charm for your purse. Cut, stuffed, and saddle-stitched by hand, with a fringed mane and a hanging strap. Colour pairs on request.',
    'https://www.instagram.com/dekeleathercraft/p/DHfE6H7xGq4/',
    50
  ),
  (
    'sleeve-midnight',
    'Midnight Sunglasses Sleeve',
    68,
    'sleeves',
    'Cross stitch',
    'images/sleeve-midnight.jpg',
    array['images/sleeve-midnight.jpg', 'images/sleeve-cognac.jpg'],
    array['Midnight'],
    'Near-black sleeve with a gold cross-stitch at the mouth. Slides over a pair and stays put.',
    'A dark, close-fitting sunglasses sleeve with a decorative cross-stitch in gold thread. Same Italian leather family as the cognac sleeve. Built to last a decade of pockets.',
    'https://www.instagram.com/dekeleathercraft/reel/DHNHeYBRqiO/',
    60
  ),
  (
    'wallet-bifold',
    'Bifold Wallet',
    98,
    'wallets',
    'Everyday',
    'images/wallet-bifold.jpg',
    array['images/wallet-bifold.jpg'],
    array['Cognac'],
    'Slim bifold, Dekel script on the face, contrast stitch. Cards, cash, done.',
    'A slim bifold in full-grain leather, stamped Dekel, saddle-stitched in a dark contrast thread. Breaks in, never breaks down. Family-made in California.',
    'https://www.instagram.com/dekeleathercraft/',
    70
  ),
  (
    'dopp-kit',
    'Travel Dopp Kit',
    148,
    'bags',
    'Made to order',
    'images/dopp-kit.jpg',
    array['images/dopp-kit.jpg'],
    array['Cognac'],
    'Zippered travel kit with a rolled handle. Heavy stitch, brass hardware.',
    'A compact leather dopp kit: rolled handle, brass zip, saddle-stitched panels. Built as a gift that actually gets used. Custom sizes on request.',
    'https://www.instagram.com/dekeleathercraft/p/DHFMkCVv5K0/',
    80
  )
on conflict (slug) do update set
  name = excluded.name,
  price = excluded.price,
  category = excluded.category,
  tag = excluded.tag,
  image = excluded.image,
  images = excluded.images,
  colors = excluded.colors,
  blurb = excluded.blurb,
  description = excluded.description,
  ig = excluded.ig,
  sort = excluded.sort,
  active = true;
