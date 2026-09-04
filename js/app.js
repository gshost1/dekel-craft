(function () {
  const IG = "https://www.instagram.com/dekeleathercraft/";
  const IG_DM = "https://ig.me/m/dekeleathercraft";
  const KEY = "dekel-cart";

  function palmSvg() {
    return `<span class="palm" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 21V11"/><path d="M12 12c-3-4-7-5-9-4 3 0 6 2 9 4Z"/><path d="M12 12c3-4 7-5 9-4-3 0-6 2-9 4Z"/><path d="M12 11c-1-5-4-8-7-8 3 2 5 5 7 8Z"/><path d="M12 11c1-5 4-8 7-8-3 2-5 5-7 8Z"/></svg></span>`;
  }

  function cart() {
    try {
      return JSON.parse(localStorage.getItem(KEY) || "[]");
    } catch {
      return [];
    }
  }
  function save(items) {
    localStorage.setItem(KEY, JSON.stringify(items));
    renderCount();
  }
  function count() {
    return cart().reduce((n, i) => n + i.qty, 0);
  }
  function money(n) {
    if (n == null || Number.isNaN(Number(n))) return "DM for price";
    return "$" + Number(n).toFixed(0);
  }

  function esc(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function toast(msg) {
    let el = document.querySelector(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("show"), 1800);
  }

  function addToCart(id, qty, color) {
    const p = DEKEL.byId(id);
    if (!p) return;
    const items = cart();
    const key = id + "::" + (color || p.colors[0]);
    const found = items.find((i) => i.key === key);
    if (found) found.qty += qty;
    else
      items.push({
        key,
        id,
        qty,
        color: color || p.colors[0],
        name: p.name,
        price: p.price,
        image: p.image,
      });
    save(items);
    toast("Added to bag");
  }

  function renderCount() {
    document.querySelectorAll("[data-cart-count]").forEach((el) => {
      const n = count();
      el.textContent = n;
      el.hidden = n === 0;
    });
  }

  function header(active) {
    return `<header class="site-header">
      <a class="wordmark" href="index.html">${palmSvg()}<span>Dekel<small>Handmade leather goods</small></span></a>
      <nav class="nav">
        <a class="${active === "shop" ? "active" : ""}" href="shop.html">Shop</a>
        <a class="${active === "custom" ? "active" : ""}" href="custom.html">Custom</a>
        <a class="${active === "about" ? "active" : ""}" href="about.html">The bench</a>
        <a href="${IG}" target="_blank" rel="noopener">Instagram</a>
      </nav>
      <div class="header-actions">
        <a class="ghost" href="${IG_DM}" target="_blank" rel="noopener">DM to order</a>
        <a class="icon-btn" href="cart.html" aria-label="Bag">Bag <span class="badge" data-cart-count hidden>0</span></a>
      </div>
    </header>`;
  }

  function footer() {
    return `<footer class="site-footer">
      <div>© ${new Date().getFullYear()} Dekel Craft · San Francisco</div>
      <div>Family owned · Hand saddle-stitched · Italian leather</div>
      <a href="${IG}" target="_blank" rel="noopener">@dekeleathercraft</a>
    </footer>`;
  }

  function mount(active) {
    document.body.insertAdjacentHTML("afterbegin", header(active));
    document.body.insertAdjacentHTML("beforeend", footer());
    renderCount();
  }

  function productCard(p) {
    const id = esc(p.id);
    return `<article class="card">
      <a class="card-media" href="product.html?id=${id}"><img src="${esc(p.image)}" alt="${esc(p.name)}"></a>
      <div class="card-body">
        <div class="card-tag">${esc(p.tag)}</div>
        <h3><a href="product.html?id=${id}">${esc(p.name)}</a></h3>
        <div class="price">${money(p.price)}</div>
        <p class="fine">${esc(p.blurb)}</p>
        <div class="card-actions">
          <a class="ghost" href="product.html?id=${id}">View</a>
          <button class="solid" type="button" data-add="${id}">Add</button>
        </div>
      </div>
    </article>`;
  }

  function bindAdds(root) {
    root.addEventListener("click", (e) => {
      const el = e.target.nodeType === 1 ? e.target : e.target.parentElement;
      const btn = el && el.closest("[data-add]");
      if (!btn) return;
      e.preventDefault();
      addToCart(btn.getAttribute("data-add"), 1);
    });
  }

  function renderGrid(el, filter) {
    const list =
      !filter || filter === "all"
        ? DEKEL.products
        : DEKEL.products.filter((p) => p.category === filter);
    el.innerHTML = list.map(productCard).join("");
  }

  function pageHome() {
    mount("home");
    const featured = DEKEL.products.slice(0, 4);
    document.getElementById("featured").innerHTML = featured.map(productCard).join("");
    bindAdds(document.getElementById("featured"));
  }

  function pageShop() {
    mount("shop");
    const grid = document.getElementById("grid");
    const filters = document.getElementById("filters");
    filters.innerHTML = DEKEL.categories
      .map((c, i) => `<button class="chip ${i === 0 ? "on" : ""}" data-cat="${esc(c.id)}">${esc(c.label)}</button>`)
      .join("");
    renderGrid(grid, "all");
    filters.addEventListener("click", (e) => {
      const b = e.target.closest("[data-cat]");
      if (!b) return;
      filters.querySelectorAll(".chip").forEach((c) => c.classList.remove("on"));
      b.classList.add("on");
      renderGrid(grid, b.getAttribute("data-cat"));
    });
    bindAdds(grid);
  }

  function pageProduct() {
    mount("shop");
    const id = new URLSearchParams(location.search).get("id");
    const p = DEKEL.byId(id) || DEKEL.products[0];
    const main = document.getElementById("main-img");
    const thumbs = document.getElementById("thumbs");
    document.getElementById("name").textContent = p.name;
    document.getElementById("tag").textContent = p.tag;
    document.getElementById("price").textContent = money(p.price);
    document.getElementById("desc").textContent = p.description;
    document.getElementById("ig").href = p.ig;
    main.src = p.images[0];
    main.alt = p.name;
    thumbs.innerHTML = p.images
      .map((src, i) => `<img class="${i === 0 ? "on" : ""}" src="${esc(src)}" alt="">`)
      .join("");
    thumbs.addEventListener("click", (e) => {
      const img = e.target.closest("img");
      if (!img) return;
      main.src = img.src;
      thumbs.querySelectorAll("img").forEach((t) => t.classList.toggle("on", t === img));
    });
    const sw = document.getElementById("swatches");
    sw.innerHTML = p.colors
      .map((c, i) => `<button class="swatch ${i === 0 ? "on" : ""}" type="button">${esc(c)}</button>`)
      .join("");
    sw.addEventListener("click", (e) => {
      const b = e.target.closest(".swatch");
      if (!b) return;
      sw.querySelectorAll(".swatch").forEach((x) => x.classList.remove("on"));
      b.classList.add("on");
    });
    let qty = 1;
    const qtyEl = document.getElementById("qty-val");
    document.getElementById("qty-minus").onclick = () => {
      qty = Math.max(1, qty - 1);
      qtyEl.textContent = qty;
    };
    document.getElementById("qty-plus").onclick = () => {
      qty += 1;
      qtyEl.textContent = qty;
    };
    document.getElementById("add").onclick = () => {
      const color = sw.querySelector(".swatch.on")?.textContent || p.colors[0];
      addToCart(p.id, qty, color);
    };
  }

  function pageCart() {
    mount("cart");
    const box = document.getElementById("rows");
    function draw() {
      const items = cart();
      if (!items.length) {
        box.innerHTML = `<div class="empty">Your bag is empty. <a href="shop.html">Shop the bench.</a></div>`;
        document.getElementById("checkout-wrap").hidden = true;
        return;
      }
      document.getElementById("checkout-wrap").hidden = false;
      const total = items.reduce((n, i) => n + i.price * i.qty, 0);
      box.innerHTML = items
        .map(
          (i) => `<div class="cart-row">
            <img src="${esc(i.image)}" alt="">
            <div><strong>${esc(i.name)}</strong><div class="fine">${esc(i.color)} · qty ${esc(i.qty)}</div></div>
            <div>${money(i.price * i.qty)}</div>
            <button class="ghost" data-remove="${esc(i.key)}">Remove</button>
          </div>`
        )
        .join("");
      document.getElementById("total").textContent = money(total);
    }
    box.addEventListener("click", (e) => {
      const b = e.target.closest("[data-remove]");
      if (!b) return;
      save(cart().filter((i) => i.key !== b.getAttribute("data-remove")));
      draw();
    });
    draw();
    document.getElementById("checkout").addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      if (fd.get("company")) return;
      const items = cart();
      const total = items.reduce((n, i) => n + (Number(i.price) || 0) * i.qty, 0);
      const lines = items.map((i) => `${i.qty}× ${i.name} (${i.color})`).join("\n");
      const text = `Hi Dekel — order from the website:\n${lines}\nTotal ${money(total)}\n${fd.get("name")} · ${fd.get("email")}\n${fd.get("note") || ""}`;
      const order = {
        at: new Date().toISOString(),
        name: String(fd.get("name") || "").trim(),
        email: String(fd.get("email") || "").trim(),
        note: String(fd.get("note") || "").trim(),
        items,
        total,
      };
      const saved = window.DEKEL_DB ? await window.DEKEL_DB.saveOrder(order) : { ok: false, skipped: true };
      localStorage.setItem("dekel-last-order", JSON.stringify(order));
      save([]);
      window.open(IG_DM, "_blank", "noopener");
      const bench = saved.ok
        ? "Order is on the bench. Instagram should open so you can DM @dekeleathercraft to confirm and pay."
        : "Instagram should open so you can DM @dekeleathercraft to confirm and pay. (Couldn’t reach the database — the DM is the order.)";
      box.innerHTML = `<div class="note"><p>${bench}</p><p>Paste this:</p><pre>${esc(text)}</pre></div>`;
      e.target.hidden = true;
      navigator.clipboard?.writeText(text).catch(() => {});
      toast("Order copied — send it in the DM");
    });
  }

  function pageCustom() {
    mount("custom");
    document.getElementById("custom-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      if (fd.get("company")) return;
      const req = {
        name: String(fd.get("name") || "").trim(),
        email: String(fd.get("email") || "").trim(),
        piece: String(fd.get("piece") || "").trim(),
        color: String(fd.get("color") || "").trim(),
        notes: String(fd.get("notes") || "").trim(),
      };
      const text = `Hi Dekel — custom request from the website:\nPiece: ${req.piece}\nLeather / colour: ${req.color}\nNotes: ${req.notes}\n${req.name} · ${req.email}`;
      if (window.DEKEL_DB) await window.DEKEL_DB.saveCustom(req);
      navigator.clipboard?.writeText(text).catch(() => {});
      window.open(IG_DM, "_blank", "noopener");
      toast("Request copied — send the DM");
    });
  }

  function pageAbout() {
    mount("about");
  }

  async function boot(page) {
    if (window.DEKEL_DB) await window.DEKEL_DB.loadProducts();
    const pages = { home: pageHome, shop: pageShop, product: pageProduct, cart: pageCart, custom: pageCustom, about: pageAbout };
    pages[page]();
  }

  window.DEKEL_APP = {
    boot,
    pageHome,
    pageShop,
    pageProduct,
    pageCart,
    pageCustom,
    pageAbout,
  };
})();
