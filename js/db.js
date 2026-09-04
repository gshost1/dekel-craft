(function () {
  function mapProduct(row) {
    return {
      id: row.slug,
      name: row.name,
      price: row.price == null ? null : Number(row.price),
      category: row.category,
      tag: row.tag || "",
      image: row.image,
      images: row.images && row.images.length ? row.images : [row.image],
      colors: row.colors && row.colors.length ? row.colors : ["Natural"],
      blurb: row.blurb || "",
      description: row.description || "",
      ig: row.ig || "https://www.instagram.com/dekeleathercraft/",
    };
  }

  function client() {
    const cfg = window.DEKEL_CFG || {};
    if (!cfg.supabaseUrl || !cfg.supabaseAnonKey || !window.supabase) return null;
    if (!window.DEKEL._sb) {
      window.DEKEL._sb = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey);
    }
    return window.DEKEL._sb;
  }

  async function withTimeout(promise, ms) {
    let t;
    const timeout = new Promise((_, reject) => {
      t = setTimeout(() => reject(new Error("timeout")), ms);
    });
    try {
      return await Promise.race([promise, timeout]);
    } finally {
      clearTimeout(t);
    }
  }

  async function loadProducts() {
    const sb = client();
    if (!sb) return false;
    try {
      const { data, error } = await withTimeout(
        sb.from("products").select("*").eq("active", true).order("sort"),
        5000
      );
      if (error || !data || !data.length) return false;
      window.DEKEL.products = data.map(mapProduct);
      return true;
    } catch {
      return false;
    }
  }

  async function saveOrder(order) {
    const sb = client();
    if (!sb) return { ok: false, skipped: true };
    try {
      const { error } = await withTimeout(
        sb.from("orders").insert({
          name: order.name,
          email: order.email,
          note: order.note || "",
          items: order.items,
          total: order.total,
          status: "pending_dm",
        }),
        5000
      );
      if (error) return { ok: false, error: error.message };
      return { ok: true };
    } catch (e) {
      return { ok: false, error: e.message };
    }
  }

  async function saveCustom(req) {
    const sb = client();
    if (!sb) return { ok: false, skipped: true };
    try {
      const { error } = await withTimeout(
        sb.from("custom_requests").insert({
          name: req.name,
          email: req.email,
          piece: req.piece || "",
          color: req.color || "",
          notes: req.notes || "",
          status: "new",
        }),
        5000
      );
      if (error) return { ok: false, error: error.message };
      return { ok: true };
    } catch (e) {
      return { ok: false, error: e.message };
    }
  }

  window.DEKEL_DB = { loadProducts, saveOrder, saveCustom };
})();
