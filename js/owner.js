// One-page shop dashboard (demo). Data lives in this browser only.
(function () {
  const S = window.Store, C = window.MEMO, U = window.UI, { esc, t, tr, price, pic } = U;
  const CATS = ['lingerie', 'makeup', 'bride'];
  const when = ms => new Intl.DateTimeFormat(S.lang === 'ar' ? 'ar-SY-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(ms);

  const stats = () => {
    const o = S.orders, n = f => o.filter(f).length;
    return [[n(x => x.status === 'new'), t('oNew')], [n(x => x.status !== 'done'), t('oOpen')], [U.plainPrice(S.money(o.reduce((a, x) => a + S.orderSum(x), 0))), t('oSum')]]
      .map(([v, l]) => `<div><b><bdi dir="ltr">${esc(v)}</bdi></b><span>${esc(l)}</span></div>`).join('');
  };
  const order = o => `<li class="ord" data-s="${esc(o.status)}">
    <div class="ord-h"><b><bdi>${esc(o.id)}</bdi></b>${o.sample ? `<span class="tag">${esc(t('oSample'))}</span>` : ''}<time>${esc(when(o.at))}</time>
      <select data-own="status" data-id="${esc(o.id)}" aria-label="${esc(t('stLabel'))}">${Object.keys(t('st')).map(k => `<option value="${k}"${k === o.status ? ' selected' : ''}>${esc(t('st.' + k))}</option>`).join('')}</select></div>
    <ul>${o.lines.map(l => { const p = S.anyProduct(l.id), c = S.shade(l.shade); return `<li>${p ? pic(p, l.shade) : ''}<span>${esc(l.qty)} × ${esc(tr(l.name || (p && p.name)))}<small>${[c && esc(tr(c)), l.size && `<bdi>${esc(l.size)}</bdi>`].filter(Boolean).join(' · ')}</small></span></li>`; }).join('')}</ul>
    <p class="ord-w"><span>${esc(o.name)}</span>${o.phone ? `<a href="https://wa.me/${esc(intl(o.phone))}" target="_blank" rel="noopener"><bdi dir="ltr">${esc(o.phone)}</bdi></a>` : ''}<span>${esc([tr(U.cityOf(o.city)), o.address].filter(Boolean).join(S.lang === 'ar' ? '، ' : ', '))}</span></p>
    ${o.note ? `<p class="ord-n">${esc(o.note)}</p>` : ''}
    <p class="ord-f">${o.plain ? `<span class="tag">${esc(t('oPlain'))}</span>` : ''}${o.quiet ? `<span class="tag">${esc(t('oMsg'))}</span>` : ''}${price(S.orderSum(o))}</p></li>`;
  // 09… is a Syrian mobile: wa.me needs 963 in front
  const intl = p => (/^09/.test(p) ? '963' + p.slice(1) : p.replace(/^(\+|00)/, '')).replace(/\D/g, '');

  const item = p => `<li class="itm${p.hidden ? ' off' : ''}">${pic(p, S.defaultShade(p))}<b>${esc(tr(p.name))}</b>
    <label><span>${esc(t('oPrice'))} (${esc(C.currency)})</span><input type="number" inputmode="decimal" min="0.5" step="0.5" value="${esc(p.price)}" data-own="price" data-id="${esc(p.id)}"></label>
    <label><span>${esc(t('oStock'))}</span><input type="number" inputmode="numeric" min="0" step="1" value="${esc(p.stock)}" data-own="stock" data-id="${esc(p.id)}"></label>
    <label class="tick"><input type="checkbox" data-own="show" data-id="${esc(p.id)}"${p.hidden ? '' : ' checked'}><span>${esc(t('oShow'))}</span></label>
    ${p.custom ? `<button type="button" class="link" data-own-act="del" data-id="${esc(p.id)}">${esc(t('oDel'))}</button>` : ''}</li>`;

  const f = (k, label, input, hint) => `<div class="f"><label for="a-${k}">${esc(label)}</label>${input}${hint ? `<small>${esc(hint)}</small>` : ''}<p class="err" data-err="${k}" hidden></p></div>`;
  const view = () => ({ title: t('oT'), html: `
    <section class="band own"><div class="head"><h1>${esc(t('oT'))}</h1><p>${esc(t('oS'))}</p></div>
      <div class="stats">${stats()}</div>
      <h2>${esc(t('oOrders'))}</h2>
      ${S.orders.length ? `<ul class="ords">${S.orders.map(order).join('')}</ul>` : `<p>${esc(t('oNone'))}</p>`}
      <h2>${esc(t('oAdd'))}</h2>
      <form id="add-item" novalidate>
        <div class="f shot"><label for="a-photo">${esc(t('oPhoto'))}</label><div class="drop"><input id="a-photo" name="photo" type="file" accept="image/*"><img alt="" hidden></div><small>${esc(t('oPhotoH'))}</small><p class="err" data-err="photo" hidden></p></div>
        ${f('name', t('oName'), '<input id="a-name" name="name" type="text" maxlength="60">')}
        ${f('cat', t('oCat'), `<select id="a-cat" name="cat">${CATS.map(c => `<option value="${c}">${esc(t('nav.' + c))}</option>`).join('')}</select>`)}
        ${f('price', `${t('oPrice')} (${C.currency})`, '<input id="a-price" name="price" type="number" inputmode="decimal" min="0.5" step="0.5">')}
        ${f('stock', t('oStock'), '<input id="a-stock" name="stock" type="number" inputmode="numeric" min="0" step="1" value="1">')}
        ${f('sizes', t('oSizes'), '<input id="a-sizes" name="sizes" type="text">', t('oSizesH'))}
        <button class="btn btn-big">${esc(t('oSave'))}</button>
      </form>
      <h2>${esc(t('oItems'))}</h2><ul class="itms">${S.all().map(item).join('')}</ul>
      <p class="own-x"><button type="button" class="link" data-own-act="reset">${esc(t('oReset'))}</button></p>
    </section>` });

  // shrink a phone photo so it fits in browser storage
  const shrink = file => new Promise((ok, no) => {
    const url = URL.createObjectURL(file), im = new Image();
    im.onload = () => { const k = Math.min(1, 900 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(im.naturalWidth * k)); c.height = Math.max(1, Math.round(im.naturalHeight * k)); const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(url); ok(c.toDataURL('image/jpeg', .82)); };
    im.onerror = () => { URL.revokeObjectURL(url); no(new Error('image')); };
    im.src = url;
  });
  let photo = '';
  const err = (form, k, msg) => { const e = form.querySelector(`[data-err="${k}"]`), i = form.elements[k]; e.textContent = msg; e.hidden = !msg; if (msg) i.setAttribute('aria-invalid', 'true'); else i.removeAttribute('aria-invalid'); };

  document.addEventListener('change', async e => {
    const el = e.target, k = el.dataset.own, id = el.dataset.id;
    if (el.id === 'a-photo') {
      const form = el.form, img = form.querySelector('.drop img'); photo = ''; img.hidden = true; if (!el.files[0]) return;
      try { photo = await shrink(el.files[0]); img.src = photo; img.hidden = false; err(form, 'photo', ''); } catch { err(form, 'photo', t('eImg')); }
      return;
    }
    if (!k) return;
    if (k === 'status') { S.setStatus(id, el.value); el.closest('.ord').dataset.s = el.value; document.querySelector('.stats').innerHTML = stats(); }
    if (k === 'price') { const v = S.money(parseFloat(el.value)); if (!(v > 0)) { el.value = S.anyProduct(id).price; U.toast(t('ePrice')); return; } S.edit(id, { price: v }); }
    if (k === 'stock') { const v = Math.max(0, Math.floor(+el.value || 0)); el.value = v; S.edit(id, { stock: v }); }
    if (k === 'show') { S.edit(id, { hidden: !el.checked }); el.closest('.itm').classList.toggle('off', !el.checked); }
    window.App.drawBag(); U.toast(t('oSaved'));
  });

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-own-act]'); if (!b) return;
    if (b.dataset.ownAct === 'reset' && confirm(t('oResetQ'))) { S.reset(); photo = ''; window.App.drawBag(); window.App.redraw(); }
    if (b.dataset.ownAct === 'del') { const p = S.anyProduct(b.dataset.id); if (p && confirm(t('oDelQ', { n: tr(p.name) }))) { S.removeProduct(p.id); window.App.drawBag(); window.App.redraw(); } }
  });

  document.addEventListener('submit', e => {
    if (e.target.id !== 'add-item') return; e.preventDefault();
    const form = e.target, v = Object.fromEntries(new FormData(form)), cost = S.money(parseFloat(v.price)), name = String(v.name).trim();
    const bad = { photo: photo ? '' : t('ePhoto'), name: name ? '' : t('eItem'), price: cost > 0 ? '' : t('ePrice') };
    Object.entries(bad).forEach(([k, m]) => err(form, k, m));
    const first = Object.keys(bad).find(k => bad[k]); if (first) { form.elements[first].focus(); return; }
    const sizes = String(v.sizes).split(/[,،]/).map(s => s.trim()).filter(Boolean).slice(0, 12);
    const p = { id: 'own-' + Date.now().toString(36), custom: true, cat: v.cat, photo, price: cost, stock: Math.max(0, Math.floor(+v.stock || 0)), sizes, shades: [], name: { ar: name, en: name }, line: '', desc: '', care: '' };
    if (!S.addProduct(p)) { err(form, 'photo', t('eFull')); return; }
    photo = ''; U.toast(t('oAdded')); location.hash = '#/p/' + p.id;
  });

  window.Owner = { view };
})();
