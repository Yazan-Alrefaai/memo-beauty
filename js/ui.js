// Small building blocks shared by every page.
(function () {
  const S = window.Store, C = window.MEMO;

  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // t('nav.size') or t('left', { n: 2 })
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

  // Product picture. Rendered art = colour layer (masked) + light/shadow layer, so any shade can be applied live.
  const pic = (p, shade, o = {}) => {
    const alt = o.alt === undefined ? '' : esc(o.alt);
    const load = o.eager ? 'eager' : 'lazy';
    if (p.photo) return `<span class="pic"><img class="photo" src="${esc(p.photo)}" alt="${alt}" loading="${load}" decoding="async"></span>`;
    const c = S.shade(shade);
    return `<span class="pic m-${esc(p.img)}"${c ? ` style="--c:${c.hex}"` : ''}><i></i><img src="assets/img/${esc(p.img)}.webp" alt="${alt}" width="800" height="1000" loading="${load}" decoding="async"></span>`;
  };

  // Shade picker. Skin tones are cream smears, makeup colours are lipstick tips, fabric colours are pinked satin swatches.
  const chips = (list, name, current, kind) => list.map(c => {
    const look = S.isTone(c.id) ? 'smear' : kind === 'makeup' ? 'tip' : 'cloth';
    return `<label class="chip ${look}" style="--c:${c.hex}"><input type="radio" name="${name}" value="${c.id}"${c.id === current ? ' checked' : ''}><span class="chip-art" aria-hidden="true"></span><span class="chip-name">${esc(tr(c))}</span></label>`;
  }).join('');

  const card = (p, shade, o = {}) => {
    const sh = shade || S.defaultShade(p), all = S.shadesOf(p), c = S.shade(sh);
    const dots = all.length > 1 ? `<span class="dots" aria-hidden="true">${all.slice(0, 6).map(x => `<i style="--c:${x.hex}"${x.id === sh ? ' class="on"' : ''}></i>`).join('')}</span>` : '';
    return `<li class="card"><a href="#/p/${encodeURIComponent(p.id)}${sh ? '?shade=' + sh : ''}">
      ${pic(p, sh, o)}
      <b>${esc(tr(p.name))}</b>
      <span class="card-s">${esc(p.stock < 1 ? t('out') : tr(p.line))}</span>
      <span class="card-p">${price(p.price)}${dots}</span>${c ? `<span class="sr">${esc(tr(c))}</span>` : ''}</a></li>`;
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

  window.UI = { esc, t, tr, price, plainPrice, shop, pic, chips, card, toast, waLink, cityOf, orderText };
})();
