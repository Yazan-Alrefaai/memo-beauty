// Small building blocks shared by every page.
(function () {
  const S = window.Store, C = window.MEMO;

  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // t('nav.all') or t('left', { n: 2 })
  const t = (path, vars) => {
    let v = path.split('.').reduce((o, k) => (o ? o[k] : undefined), window.MEMO_TEXT[S.lang]);
    if (vars && 'n' in vars && v && typeof v === 'object') v = v[new Intl.PluralRules(S.lang).select(vars.n)] ?? v.other; // Arabic has up to six plural forms
    if (v === undefined) v = path;
    return vars && typeof v === 'string' ? v.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '') : v;
  };
  const tr = o => (typeof o === 'string' ? o : (o && (o[S.lang] || o.ar || o.en)) || '');
  const plainPrice = n => C.currency + (Number.isInteger(n) ? n : n.toFixed(2));
  const price = n => `<bdi dir="ltr" class="price">${esc(plainPrice(n))}</bdi>`;
  const shop = () => tr(C.name);

  // Photos: assets/img/<name>-600.webp and <name>-1200.webp. A photo added from the dashboard is a data: address.
  const own = name => /^data:|\//.test(name);
  const file = (name, w) => (own(name) ? name : `assets/img/${name}-${w}.webp`);
  const img = (name, o = {}) => `<img src="${esc(file(name, 600))}"${own(name) ? '' : ` srcset="${esc(file(name, 600))} 600w, ${esc(file(name, 1200))} 1200w" sizes="${o.sizes || '(min-width: 680px) 25vw, 50vw'}"`} alt="${esc(o.alt || '')}" width="600" height="900" decoding="async" ${o.eager ? 'fetchpriority="high"' : 'loading="lazy"'}>`;
  // every photo of a product, the ones of the chosen colour last
  const photos = (p, shade) => (p.photo ? [p.photo] : [...(p.photos || []), ...((p.byShade || {})[shade] || [])]);
  // small picture for bag, orders and dashboard
  const pic = (p, shade) => `<span class="pic">${((p.shadeThumb && (p.byShade || {})[shade]) || photos(p)).slice(0, 1).map(n => img(n, { sizes: '96px' })).join('')}</span>`;

  const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${{
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    bag: '<path d="M5.5 8.5h13l1 11.5h-15z"/><path d="M9 11V7.5a3 3 0 0 1 6 0V11"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    truck: '<path d="M2.5 6.5h11v10h-11zM13.5 10h4l4 3.5v3h-8z"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17.5" cy="17.5" r="1.8"/>',
    cash: '<rect x="2.5" y="6.5" width="19" height="11"/><circle cx="12" cy="12" r="2.6"/><path d="M6 12h.01M18 12h.01"/>',
    box: '<path d="m4 8 8-4 8 4v8.5l-8 4-8-4z"/><path d="m4 8 8 4 8-4M12 12v8.5"/>',
    swap: '<path d="M4 9h14.5L15 5.5M20 15H5.5L9 18.5"/>'
  }[name]}</svg>`;

  const swatches = (list, current) => list.map(c => `<label class="dot" style="--c:${c.hex}"><input type="radio" name="shade" value="${c.id}"${c.id === current ? ' checked' : ''}><span aria-hidden="true"></span><span class="sr">${esc(tr(c))}</span></label>`).join('');

  const card = p => {
    const list = photos(p, S.defaultShade(p)).slice(0, 2);
    return `<li class="card"><a href="#/p/${encodeURIComponent(p.id)}">
      <span class="pic${list[1] ? ' two' : ''}">${list.map(n => img(n)).join('')}${p.stock < 1 ? `<em>${esc(t('out'))}</em>` : ''}</span>
      <b>${esc(tr(p.name))}</b>${price(p.price)}</a></li>`;
  };

  let timer;
  const toast = msg => { const el = document.getElementById('toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(timer); timer = setTimeout(() => el.classList.remove('on'), 2400); };

  const waLink = text => `https://wa.me/${String(C.whatsapp).replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;
  const cityOf = id => C.delivery.find(d => d.id === id);

  // plain-text order for WhatsApp
  const orderText = o => {
    const ar = S.lang === 'ar', sep = ar ? '، ' : ', ';
    // direction marks: without them WhatsApp flips brackets and $ next to Latin sizes inside an Arabic line
    const ltr = v => (ar ? `\u200E${v}\u200E` : v), rtl = v => (ar ? `${v}\u200F` : v), cash = n => ltr(plainPrice(n));
    const L = [t('wHi', { shop: shop() }), ''];
    o.lines.forEach(l => {
      const c = S.shade(l.shade), v = [c && tr(c), l.size && rtl(l.size)].filter(Boolean).join(sep);
      L.push(`• ${l.qty} × ${tr(l.name)}${v ? ` (${v})` : ''}: ${cash(S.money(l.qty * l.price))}`);
    });
    L.push('', `${t('fee')} (${tr(cityOf(o.city))}): ${cash(o.fee)}`, `${t('total')}: ${cash(S.orderSum(o))}`, '', `${t('wName')}: ${o.name}`, `${t('wPhone')}: ${ltr(o.phone)}`, `${t('wAddr')}: ${[tr(cityOf(o.city)), o.address].join(sep)}`);
    if (o.note) L.push(`${t('wNote')}: ${o.note}`);
    if (o.plain) L.push(`✓ ${t('wPlain')}`);
    if (o.quiet) L.push(`✓ ${t('wMsg')}`);
    L.push('', `${t('wNo')}: ${o.id}`);
    return L.join('\n');
  };

  window.UI = { esc, t, tr, price, plainPrice, shop, img, pic, photos, icon, swatches, card, toast, waLink, cityOf, orderText };
})();
