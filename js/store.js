// State and rules: language, tone, bag, orders, owner edits. Kept in localStorage, no server.
(function () {
  const KEY = 'memo.';
  const read = (k, fallback) => {
    try { const v = localStorage.getItem(KEY + k); return v === null ? fallback : JSON.parse(v); } catch { return fallback; }
  };
  // returns false when the browser refuses (private mode, storage full)
  const write = (k, v) => { try { localStorage.setItem(KEY + k, JSON.stringify(v)); return true; } catch { return false; } };

  const TONES = window.MEMO_TONES, COLORS = window.MEMO_COLORS, SIZES = window.MEMO_SIZES;
  const money = n => Math.round(n * 100) / 100;

  const sampleOrders = () => {
    const ago = h => Date.now() - h * 3600e3;
    return [
      { id: 'S-102', at: ago(3), sample: true, status: 'new', name: 'رنا', phone: '', city: 'damascus', address: 'المزة', note: '', plain: true, quiet: true, fee: 2,
        lines: [{ id: 'smooth-bra', shade: 't3', size: '75B', qty: 2, price: 14 }, { id: 'light-foundation', shade: 't3', size: '', qty: 1, price: 15 }] },
      { id: 'S-101', at: ago(27), sample: true, status: 'sent', name: 'لمى', phone: '', city: 'homs', address: 'الإنشاءات', note: 'اسم العروس: سارة', plain: false, quiet: false, fee: 4,
        lines: [{ id: 'bride-box', shade: 'sugar', size: 'M', qty: 1, price: 85 }] }
    ];
  };

  const S = {
    money,
    sync() {
      S.lang = read('lang', 'ar') === 'en' ? 'en' : 'ar';
      S.tone = TONES.some(t => t.id === read('tone')) ? read('tone') : 't3';
      S.bag = read('bag', []);
      S.orders = read('orders', null) || sampleOrders();
      S.edits = read('edits', {});
      S.custom = read('custom', []);
    },

    setLang(l) { S.lang = l; write('lang', l); },
    setTone(t) { S.tone = t; write('tone', t); },

    /* ---------- catalogue ---------- */
    all() { // owner view: includes hidden products
      return [...window.MEMO_PRODUCTS, ...S.custom].map(p => ({ stock: 0, shades: [], ...p, ...(S.edits[p.id] || {}) }));
    },
    products() { return S.all().filter(p => !p.hidden); },
    product(id) { return S.products().find(p => p.id === id); },
    anyProduct(id) { return S.all().find(p => p.id === id); },
    sizes(p) { return Array.isArray(p.sizes) ? p.sizes : (SIZES[p.sizes] || []); },

    /* ---------- colour ---------- */
    shade(id) { return TONES.find(t => t.id === id) || COLORS.find(c => c.id === id) || null; },
    isTone: id => TONES.some(t => t.id === id),
    shadesOf(p) { return [...(p.tones ? TONES : []), ...p.shades.map(id => COLORS.find(c => c.id === id)).filter(Boolean)]; },
    hasShade(p, id) { return S.isTone(id) ? !!p.tones : p.shades.includes(id); },
    defaultShade(p) { return p.tones ? S.tone : (p.shades[0] || ''); },

    /* ---------- bag ---------- */
    key: l => [l.id, l.shade, l.size].join('|'),
    count() { return S.lines().reduce((n, l) => n + l.qty, 0); },
    // bag joined with live product data: new prices show up immediately, and nobody can order more than is left
    lines() {
      const left = {};
      return S.bag.map(l => {
        const p = S.product(l.id); if (!p) return null;
        const free = left[l.id] ?? p.stock, qty = Math.min(l.qty, free);
        left[l.id] = free - qty;
        return qty > 0 ? { ...l, qty, p } : null;
      }).filter(Boolean);
    },
    subtotal() { return money(S.lines().reduce((n, l) => n + l.qty * l.p.price, 0)); },
    room(id, exceptKey) { // how many more of this product can go in the bag
      const p = S.product(id); if (!p) return 0;
      return Math.max(0, p.stock - S.bag.filter(l => l.id === id && S.key(l) !== exceptKey).reduce((n, l) => n + l.qty, 0));
    },
    add(line) {
      const k = S.key(line), old = S.bag.find(l => S.key(l) === k);
      const free = S.room(line.id);
      const n = Math.min(line.qty, free);
      if (n < 1) return 0;
      if (old) old.qty += n; else S.bag.push({ id: line.id, shade: line.shade, size: line.size, qty: n });
      write('bag', S.bag); return n;
    },
    setQty(k, q) {
      const l = S.bag.find(x => S.key(x) === k); if (!l) return;
      l.qty = Math.min(q, S.room(l.id, k));
      if (l.qty < 1) S.bag = S.bag.filter(x => x !== l);
      write('bag', S.bag);
    },

    /* ---------- orders ---------- */
    place(info) {
      const lines = S.lines().map(l => ({ id: l.id, shade: l.shade, size: l.size, qty: l.qty, price: l.p.price, name: l.p.name }));
      // random, because each customer's phone only knows its own orders: counting would give everyone the same number
      let id; do { id = 'M-' + (100000 + Math.floor(Math.random() * 900000)); } while (S.order(id));
      const o = { id, at: Date.now(), status: 'new', ...info, lines };
      S.orders.unshift(o); write('orders', S.orders);
      lines.forEach(l => { const p = S.anyProduct(l.id); S.edit(l.id, { stock: Math.max(0, p.stock - l.qty) }); });
      S.bag = []; write('bag', S.bag);
      return o;
    },
    order(id) { return S.orders.find(o => o.id === id); },
    orderSum: o => money(o.lines.reduce((n, l) => n + l.qty * l.price, 0) + o.fee),
    setStatus(id, status) { const o = S.order(id); if (o) { o.status = status; write('orders', S.orders); } },

    /* ---------- owner ---------- */
    edit(id, patch) { S.edits[id] = { ...(S.edits[id] || {}), ...patch }; return write('edits', S.edits); },
    addProduct(p) { S.custom.unshift(p); if (write('custom', S.custom)) return true; S.custom.shift(); return false; },
    removeProduct(id) { S.custom = S.custom.filter(p => p.id !== id); write('custom', S.custom); delete S.edits[id]; write('edits', S.edits); S.bag = S.bag.filter(l => l.id !== id); write('bag', S.bag); },
    reset() {
      ['orders', 'edits', 'custom', 'bag'].forEach(k => { try { localStorage.removeItem(KEY + k); } catch {} });
      S.orders = sampleOrders(); S.edits = {}; S.custom = []; S.bag = [];
    },

    /* ---------- bra size (EN 13402: band = underbust to the nearest 5, one cup per 2 cm) ---------- */
    braSize(under, bust) {
      const diff = bust - under;
      if (!(under > 0) || !(bust > 0) || diff < 8) return null;
      const band = Math.round(under / 5) * 5;
      const cup = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'][Math.max(0, Math.floor((diff - 12) / 2))];
      const letter = band <= 72 ? 'S' : band <= 77 ? 'M' : band <= 82 ? 'L' : 'XL';
      return cup ? { size: band + cup, letter, stocked: SIZES.bra.includes(band + cup) } : { size: band + 'H+', letter, stocked: false };
    }
  };
  S.sync();
  window.Store = S;
})();
