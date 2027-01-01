// Pages, router and events.
(function () {
  const S = window.Store, C = window.MEMO, U = window.UI, { esc, t, tr, price, pic, chips, card } = U;
  const $ = (q, el = document) => el.querySelector(q), $$ = (q, el = document) => [...el.querySelectorAll(q)];
  const main = $('#main'), bagBox = $('#bag'), sizer = $('#sizer');
  const view = { cat: 'all', color: '', match: 'jouri', under: 75, bust: 90 }; // what the visitor is looking at right now

  /* ---------- home ---------- */
  const toneMates = () => S.products().filter(p => p.tones).sort((a, b) => (a.cat === 'makeup' ? -1 : 0) - (b.cat === 'makeup' ? -1 : 0)).slice(0, 4);
  // up to n products in one colour, alternating lingerie and makeup
  const sameColour = (id, n, skip) => {
    const has = S.products().filter(p => p.id !== skip && p.stock > 0 && S.hasShade(p, id));
    const a = has.filter(p => p.cat !== 'makeup'), b = has.filter(p => p.cat === 'makeup'), out = [];
    while (out.length < n && (a.length || b.length)) { if (a.length) out.push(a.shift()); if (b.length && out.length < n) out.push(b.shift()); }
    return out;
  };
  const matchColours = () => window.MEMO_COLORS.filter(c => sameColour(c.id, 4).length >= 3);

  const mineBlock = () => {
    const tone = S.shade(S.tone);
    return `<div class="head"><h2>${esc(t('mine', { tone: tr(tone) }))}</h2><p>${esc(t('mineSub'))}</p></div><ul class="grid">${toneMates().map(p => card(p, S.tone)).join('')}</ul>`;
  };
  const matchBlock = () => {
    const c = S.shade(view.match);
    return `<ul class="grid">${sameColour(view.match, 4).map(p => card(p, view.match)).join('')}</ul><a class="link" href="#/shop?color=${view.match}">${esc(t('colourAll', { c: tr(c) }))}</a>`;
  };

  const sizeForm = (id, button) => `
    <form class="sizer" data-sizer="${id}" novalidate>
      <div class="sizer-in">
        ${['under', 'bust'].map(k => `<label class="slide" for="${id}-${k}"><span>${esc(t(k))}</span><output for="${id}-${k}"><bdi>${view[k]}</bdi> ${esc(t('cm'))}</output>
          <input type="range" id="${id}-${k}" name="${k}" min="${k === 'under' ? 60 : 70}" max="${k === 'under' ? 110 : 140}" step="1" value="${view[k]}"></label>`).join('')}
      </div>
      <div class="sizer-out" aria-live="polite" data-button="${button}">${sizeResult(button)}</div>
    </form>`;
  function sizeResult(button) {
    const r = S.braSize(+view.under, +view.bust);
    if (!r) return `<p class="sizer-msg">${esc(t('sizeBad'))}</p>`;
    const act = !r.stocked ? `<p class="sizer-msg">${esc(t('sizeNo'))}</p>`
      : button === 'use' ? `<button type="button" class="btn" data-act="use-size" data-size="${r.size}">${t('sizeUse', { s: `<bdi>${r.size}</bdi>` })}</button>`
      : `<a class="btn" href="#/p/smooth-bra?size=${r.size}">${t('sizeGo', { s: `<bdi>${r.size}</bdi>` })}</a>`;
    return `<span class="sizer-l">${esc(t('yourSize'))}</span><strong><bdi>${esc(r.size)}</bdi></strong><span class="sizer-l">${t('letter', { s: `<bdi>${r.letter}</bdi>` })}</span>${act}`;
  }

  const home = () => {
    const tone = S.shade(S.tone), art = (img, hex) => pic({ img }, null).replace('<span class="pic', `<span style="--c:${hex}" class="pic`);
    return { title: t('title'), html: `
    <section class="hero" aria-labelledby="h1">
      <picture class="hero-art"><source media="(min-width:1000px)" srcset="assets/img/hero.webp"><img src="assets/img/hero-m.webp" alt="" fetchpriority="high"></picture>
      <div class="hero-t">
        <h1 id="h1"><span>${esc(t('h1a'))}</span> <span>${esc(t('h1b'))}</span></h1>
        <p>${esc(t('heroSub'))}</p>
      </div>
      <div class="hero-pick">
        <fieldset class="tones"><legend>${esc(t('tone'))}</legend><div class="chips">${chips(window.MEMO_TONES, 'tone', S.tone)}</div></fieldset>
        <button type="button" class="btn btn-ink" data-act="to-mine"><span data-tone-cta>${esc(t('heroCta', { tone: tr(tone) }))}</span></button>
      </div>
    </section>

    <section class="band mine" id="mine" tabindex="-1">${mineBlock()}</section>

    <section class="doors">
      <a class="door door-l" href="#/shop?cat=lingerie"><span class="door-t"><b>${esc(t('nav.lingerie'))}</b><small>${esc(t('doorL'))}</small></span>${art('robe', '#C2CE8D')}</a>
      <a class="door door-m" href="#/shop?cat=makeup"><span class="door-t"><b>${esc(t('nav.makeup'))}</b><small>${esc(t('doorM'))}</small></span>${art('lipstick', '#B11250')}</a>
      <a class="door door-b" href="#/p/bride-box"><span class="door-t"><b>${esc(t('nav.bride'))}</b><small>${esc(t('doorB'))}</small></span>${art('bride', '#F3EDE2')}</a>
    </section>

    <section class="band match">
      <div class="head"><h2>${esc(t('colour'))}</h2><p>${esc(t('colourSub'))}</p></div>
      <fieldset class="pick"><legend class="sr">${esc(t('colourLabel'))}</legend><div class="chips">${chips(matchColours(), 'match', view.match, 'cloth')}</div></fieldset>
      <div id="match">${matchBlock()}</div>
    </section>

    <section class="band size" id="size" tabindex="-1">
      <div class="head"><h2>${esc(t('sizeT'))}</h2><p>${esc(t('sizeSub'))}</p></div>
      ${sizeForm('home', 'go')}
    </section>

    <section class="plain">
      <div class="plain-art">${art('parcel', '#FBFBF6')}</div>
      <div class="plain-t"><h2>${esc(t('plainT'))}</h2><p class="lead">${esc(t('plainSub'))}</p>
        <dl>${['f1', 'f2', 'f3'].map(k => `<div><dt>${esc(t(k))}</dt><dd>${esc(t(k + 's'))}</dd></div>`).join('')}</dl></div>
    </section>` };
  };

  /* ---------- shop ---------- */
  const shopList = () => S.products().filter(p => (view.cat === 'all' || p.cat === view.cat) && (!view.color || S.hasShade(p, view.color)));
  const shopResults = () => {
    const list = shopList();
    return list.length ? `<ul class="grid">${list.map(p => card(p, view.color || null)).join('')}</ul>`
      : `<div class="empty"><p>${esc(t('none'))}</p><button type="button" class="btn" data-act="clear-color">${esc(t('clear'))}</button></div>`;
  };
  const CATS = ['all', 'lingerie', 'makeup', 'bride'];
  const shopUrl = (cat = view.cat) => { const q = new URLSearchParams(); if (cat !== 'all') q.set('cat', cat); if (view.color) q.set('color', view.color); const s = String(q); return '#/shop' + (s && '?' + s); };
  const tabs = () => CATS.map(c => `<a href="${esc(shopUrl(c))}"${c === view.cat ? ' aria-current="page"' : ''}>${esc(c === 'all' ? t('all') : t('nav.' + c))}</a>`).join('');
  const shop = q => {
    view.cat = CATS.includes(q.get('cat')) ? q.get('cat') : 'all';
    view.color = S.shade(q.get('color')) ? q.get('color') : '';
    const head = view.cat === 'all' ? t('nav.all') : t('nav.' + view.cat);
    return { title: head, html: `
    <section class="band shop">
      <div class="head"><h1>${esc(head)}</h1><p data-count>${esc(t('count', { n: shopList().length }))}</p></div>
      <div class="filters">
        <nav class="tabs" aria-label="${esc(t('results'))}">${tabs()}</nav>
        <fieldset class="pick"><legend class="sr">${esc(t('colourLabel'))}</legend><div class="chips">
          <label class="chip any"><input type="radio" name="color" value=""${view.color ? '' : ' checked'}><span class="chip-art" aria-hidden="true"></span><span class="chip-name">${esc(t('anyColour'))}</span></label>
          ${chips([S.shade(S.tone), ...window.MEMO_COLORS, ...(S.isTone(view.color) && view.color !== S.tone ? [S.shade(view.color)] : [])], 'color', view.color, 'cloth')}</div></fieldset>
      </div>
      <div id="results">${shopResults()}</div>
    </section>` };
  };

  /* ---------- product ---------- */
  let buy = null; // { id, shade, size, qty }
  const missing = () => ({ title: t('missing'), html: `<section class="band empty"><h1>${esc(t('missing'))}</h1><p>${esc(t('missingS'))}</p><a class="btn" href="#/shop">${esc(t('toShop'))}</a></section>` });
  const pairBlock = p => {
    const list = buy.shade && S.shadesOf(p).length ? sameColour(buy.shade, 4, p.id) : [];
    if (list.length) return `<div class="head"><h2>${esc(t('pair'))}</h2></div><ul class="grid">${list.map(x => card(x, buy.shade)).join('')}</ul>`;
    const more = S.products().filter(x => x.id !== p.id && x.cat === p.cat && x.stock > 0).slice(0, 4);
    return more.length ? `<div class="head"><h2>${esc(t('pairPlain'))}</h2></div><ul class="grid">${more.map(x => card(x)).join('')}</ul>` : '';
  };
  const product = (id, q) => {
    const p = S.product(id); if (!p) return missing();
    const shades = S.shadesOf(p), sizes = S.sizes(p);
    const shade = shades.some(c => c.id === q.get('shade')) ? q.get('shade') : S.defaultShade(p);
    const kept = buy && buy.id === p.id && sizes.includes(buy.size) ? buy.size : '';
    buy = { id: p.id, shade, size: sizes.includes(q.get('size')) ? q.get('size') : kept || (sizes.length === 1 ? sizes[0] : ''), qty: 1 };
    const room = S.room(p.id), c = S.shade(shade), onlyTones = p.tones && !p.shades.length;
    return { title: tr(p.name), html: `
    <section class="pdp">
      <div class="pdp-art">${pic(p, shade, { alt: tr(p.name), eager: true })}</div>
      <form class="pdp-t" id="buy" novalidate>
        <p class="crumb"><a href="#/shop${p.cat === 'bride' ? '' : '?cat=' + esc(p.cat)}">${esc(p.cat === 'bride' ? t('nav.all') : t('nav.' + p.cat))}</a></p>
        <h1>${esc(tr(p.name))}</h1>
        <p class="pdp-p">${price(p.price)}${p.stock < 1 ? `<span class="tag">${esc(t('out'))}</span>` : p.stock <= 3 ? `<span class="tag">${esc(t('left', { n: p.stock }))}</span>` : ''}</p>
        ${shades.length ? `<fieldset class="pick"><legend>${esc(onlyTones ? t('toneLabel') : t('shade'))}: <b data-shade-name>${esc(tr(c))}</b></legend><div class="chips">${chips(shades, 'shade', shade, p.cat)}</div></fieldset>` : ''}
        ${sizes.length ? `<fieldset class="pick sizes" id="sizes"><legend>${esc(t('size'))}</legend><div class="boxes">${sizes.map(s => `<label><input type="radio" name="size" value="${esc(s)}"${s === buy.size ? ' checked' : ''}><span><bdi>${esc(s)}</bdi></span></label>`).join('')}</div>
          <p class="err" id="size-err" hidden>${esc(t('pickSize'))}</p>
          ${['bra', 'alpha'].includes(p.sizes) && p.cat !== 'makeup' ? `<button type="button" class="link" data-act="open-sizer">${esc(t('sizeHelp'))}</button>` : ''}</fieldset>` : ''}
        ${tr(p.desc) ? `<p class="lead">${esc(tr(p.desc))}</p>` : ''}
        <div class="buy">
          <div class="qty" role="group" aria-label="${esc(t('qty'))}"><button type="button" data-act="qty" data-d="-1" aria-label="${esc(t('less'))}">−</button><output>1</output><button type="button" data-act="qty" data-d="1" aria-label="${esc(t('more'))}">+</button></div>
          <button class="btn btn-big"${room < 1 ? ' disabled' : ''}>${esc(p.stock < 1 ? t('out') : t('add'))}</button>
        </div>
        <dl class="facts">${tr(p.care) ? `<div><dt>${esc(t('care'))}</dt><dd>${esc(tr(p.care))}</dd></div>` : ''}<div><dt>${esc(t('carry'))}</dt><dd>${esc(t('carryS'))}</dd></div></dl>
      </form>
    </section>
    <section class="band pair" id="pair">${pairBlock(p)}</section>` };
  };

  /* ---------- bag ---------- */
  const variant = l => [tr(S.shade(l.shade)), l.size && `<bdi>${esc(l.size)}</bdi>`].filter(Boolean).join(' · ');
  function drawBag() {
    const n = S.count(), lines = S.lines(), btn = $('#bag-btn');
    btn.setAttribute('aria-label', t('bagN', { n })); btn.innerHTML = `<span>${esc(t('bag'))}</span><b${n ? '' : ' hidden'}><bdi>${n}</bdi></b>`;
    bagBox.setAttribute('aria-label', t('bag'));
    bagBox.innerHTML = `<div class="panel"><div class="bag-h"><h2>${esc(t('bag'))}</h2><button type="button" class="x" data-act="close" aria-label="${esc(t('close'))}">✕</button></div>` + (lines.length ? `
      <ul class="bag-l">${lines.map(l => { const k = S.key(l); return `<li>${pic(l.p, l.shade)}<div><b>${esc(tr(l.p.name))}</b><small>${variant(l)}</small>
        <div class="qty" role="group" aria-label="${esc(t('qty'))}"><button type="button" data-act="line" data-k="${esc(k)}" data-q="${l.qty - 1}" aria-label="${esc(l.qty > 1 ? t('less') : t('remove'))}">−</button><output>${l.qty}</output><button type="button" data-act="line" data-k="${esc(k)}" data-q="${l.qty + 1}" aria-label="${esc(t('more'))}"${S.room(l.id, k) <= l.qty ? ' disabled' : ''}>+</button></div></div>
        <div class="bag-r">${price(S.money(l.qty * l.p.price))}<button type="button" class="link" data-act="line" data-k="${esc(k)}" data-q="0">${esc(t('remove'))}</button></div></li>`; }).join('')}</ul>
      <div class="bag-f"><p><span>${esc(t('sub'))}</span>${price(S.subtotal())}</p><a class="btn btn-big" href="#/checkout">${esc(t('checkout'))}</a></div>`
      : `<div class="empty"><p class="big">${esc(t('bagEmpty'))}</p><p>${esc(t('bagEmptyS'))}</p><a class="btn" href="#/">${esc(t('tone'))}</a></div>`) + '</div>';
  }

  /* ---------- checkout ---------- */
  const draft = { name: '', phone: '', city: '', address: '', note: '', plain: true, quiet: true };
  const field = (k, label, input, hint) => `<div class="f"><label for="f-${k}">${esc(label)}</label>${input}${hint ? `<small id="h-${k}">${esc(hint)}</small>` : ''}<p class="err" id="e-${k}" hidden></p></div>`;
  const sumBlock = () => {
    const city = U.cityOf(draft.city), sub = S.subtotal();
    return `<h2>${esc(t('order'))}</h2><ul>${S.lines().map(l => `<li><span>${esc(l.qty)} × ${esc(tr(l.p.name))}<small>${variant(l)}</small></span>${price(S.money(l.qty * l.p.price))}</li>`).join('')}</ul>
      <p><span>${esc(t('fee'))}</span>${city ? price(city.fee) : `<em>${esc(t('feeLater'))}</em>`}</p>
      <p class="tot"><span>${esc(t('total'))}</span>${price(S.money(sub + (city ? city.fee : 0)))}</p><small>${esc(t('cod'))}</small>`;
  };
  const checkout = () => {
    if (!S.lines().length) return { title: t('bag'), html: `<section class="band empty"><h1>${esc(t('bagEmpty'))}</h1><p>${esc(t('bagEmptyS'))}</p><a class="btn" href="#/">${esc(t('tone'))}</a></section>` };
    const inp = (k, type, extra = '', hint = false) => `<input id="f-${k}" name="${k}" type="${type}" value="${esc(draft[k])}" aria-describedby="${hint ? `h-${k} ` : ''}e-${k}" ${extra}>`;
    return { title: t('checkout'), html: `
    <section class="band out"><h1>${esc(t('where'))}</h1><div class="out-g">
      <form id="order" novalidate>
        ${field('name', t('fName'), inp('name', 'text', 'autocomplete="name"'))}
        ${field('phone', t('fPhone'), inp('phone', 'tel', 'autocomplete="tel" inputmode="tel" dir="ltr"', true), t('fPhoneH'))}
        ${field('city', t('fCity'), `<select id="f-city" name="city" aria-describedby="e-city"><option value="">${esc(t('fCityP'))}</option>${C.delivery.map(d => `<option value="${d.id}"${d.id === draft.city ? ' selected' : ''}>${esc(tr(d))}</option>`).join('')}</select>`)}
        ${field('address', t('fAddr'), inp('address', 'text', 'autocomplete="street-address"', true), t('fAddrH'))}
        ${field('note', t('fNote'), `<textarea id="f-note" name="note" rows="2">${esc(draft.note)}</textarea>`)}
        <label class="tick"><input type="checkbox" name="plain"${draft.plain ? ' checked' : ''}><span>${esc(t('oPlain'))}</span></label>
        <label class="tick"><input type="checkbox" name="quiet"${draft.quiet ? ' checked' : ''}><span>${esc(t('oMsg'))}</span></label>
        <button class="btn btn-big">${esc(t('send'))}</button><small>${esc(t('sendH'))}</small>
      </form>
      <aside class="sum" id="sum">${sumBlock()}</aside></div></section>` };
  };
  const cleanPhone = v => String(v).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[\s\-().]/g, '');
  const phoneOk = v => /^09\d{8}$/.test(v) || /^(\+|00)[1-9]\d{7,14}$/.test(v);

  const done = id => {
    const o = S.order(id); if (!o || o.sample) return missing();
    const text = U.orderText(o);
    return { title: t('doneT'), html: `<section class="band done"><h1>${esc(t('doneT'))}</h1><p class="lead">${esc(t('doneS'))}</p>
      <div class="done-a"><a class="btn btn-big" target="_blank" rel="noopener" href="${esc(U.waLink(text))}">${esc(t('again'))}</a><a class="link" href="#/shop">${esc(t('doneShop'))}</a></div>
      <figure><figcaption>${esc(t('msg'))}</figcaption><pre dir="${window.MEMO_TEXT[S.lang].dir}">${esc(text)}</pre></figure></section>` };
  };

  /* ---------- frame + router ---------- */
  const links = () => ['lingerie', 'makeup'].map(c => `<a href="#/shop?cat=${c}">${esc(t('nav.' + c))}</a>`).join('') + `<a href="#/p/bride-box">${esc(t('nav.bride'))}</a><a href="#/?to=size">${esc(t('nav.size'))}</a>`;
  function frame() {
    const T = window.MEMO_TEXT[S.lang];
    document.documentElement.lang = S.lang; document.documentElement.dir = T.dir;
    $('.skip').textContent = t('skip');
    $$('.brand').forEach(b => { b.textContent = U.shop(); });
    $$('[data-links]').forEach(n => { n.innerHTML = links(); });
    $('#to-shop').textContent = t('nav.shop');
    const l = $('#lang'); l.innerHTML = `<span aria-hidden="true">${esc(t('switchShort'))}</span><span class="sr">${esc(t('switch'))}</span>`; l.lang = S.lang === 'ar' ? 'en' : 'ar';
    $('#foot-x').innerHTML = `${C.whatsapp ? `<a href="https://wa.me/${esc(String(C.whatsapp).replace(/\D/g, ''))}" target="_blank" rel="noopener">${esc(t('wa'))}</a>` : ''}${C.instagram ? `<a href="https://instagram.com/${esc(C.instagram)}" target="_blank" rel="noopener">${esc(t('insta'))}</a>` : ''}<a href="#/shop">${esc(t('nav.all'))}</a>${C.demo ? `<a href="#/owner">${esc(t('owner'))}</a>` : ''}`;
    $('#foot-demo').textContent = C.demo ? t('footDemo') : '';
    drawBag();
  }
  function paintTone() {
    const c = S.shade(S.tone), dark = ['t5', 't6'].includes(S.tone), root = document.documentElement;
    root.style.setProperty('--tone', c.hex); root.classList.toggle('tone-dark', dark);
    $('meta[name=theme-color]').content = document.body.dataset.page === 'home' ? c.hex : '#F1F4E4';
  }
  const parse = () => { const [path, q = ''] = location.hash.replace(/^#/, '').split('?'); return { seg: path.split('/').filter(Boolean).map(s => { try { return decodeURIComponent(s); } catch { return s; } }), q: new URLSearchParams(q) }; };
  function route(keepScroll) {
    const { seg, q } = parse(); let v, page = seg[0] || 'home';
    if (!seg.length) v = home(); else if (page === 'shop') v = shop(q); else if (page === 'p') v = product(seg[1], q); else if (page === 'checkout') v = checkout(); else if (page === 'done') v = done(seg[1]); else if (page === 'owner' && C.demo) v = window.Owner.view();
    else v = { title: t('nf'), html: `<section class="band empty"><h1>${esc(t('nf'))}</h1><a class="btn" href="#/">${esc(U.shop())}</a></section>` };
    document.body.dataset.page = page; main.innerHTML = v.html; document.title = `${v.title} | ${U.shop()}`; paintTone();
    $$('[data-links] a').forEach(a => { if (a.getAttribute('href') === location.hash) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    [bagBox, sizer].forEach(d => d.open && d.close());
    if (keepScroll) return;
    window.scrollTo(0, 0);
    if (q.get('to') === 'size') { const s = $('#size'); s.scrollIntoView(); s.focus({ preventScroll: true }); } else if (route.ran) main.focus({ preventScroll: true });
    route.ran = true;
  }
  const redraw = () => route(true);

  // zigzag edge for fabric swatches
  (() => {
    const n = 7, d = 7, p = [], step = 100 / n;
    for (let i = 0; i < n; i++) p.push([i * step, 0], [(i + .5) * step, d]);
    for (let i = 0; i < n; i++) p.push([100, i * step], [100 - d, (i + .5) * step]);
    for (let i = 0; i < n; i++) p.push([100 - i * step, 100], [100 - (i + .5) * step, 100 - d]);
    for (let i = 0; i < n; i++) p.push([0, 100 - i * step], [d, 100 - (i + .5) * step]);
    document.documentElement.style.setProperty('--pinked', `polygon(${p.map(([x, y]) => `${x.toFixed(1)}% ${y.toFixed(1)}%`).join(',')})`);
  })();

  /* ---------- events ---------- */
  const acts = {
    'to-mine': () => { const m = $('#mine'); m.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); m.focus({ preventScroll: true }); },
    'open-sizer': () => { sizer.setAttribute('aria-label', t('sizeT')); sizer.innerHTML = `<div class="panel"><div class="bag-h"><h2>${esc(t('sizeT'))}</h2><button type="button" class="x" data-act="close" aria-label="${esc(t('close'))}">✕</button></div><p>${esc(t('sizeSub'))}</p>${sizeForm('dialog', 'use')}</div>`; sizer.showModal(); },
    'use-size': b => {
      const p = S.product(buy.id), r = S.braSize(+view.under, +view.bust), s = p.sizes === 'bra' ? b.dataset.size : r.letter;
      const el = $(`#sizes input[value="${s}"]`); if (el) { el.checked = true; buy.size = s; $('#size-err').hidden = true; } sizer.close();
    },
    'clear-color': () => { view.color = ''; history.replaceState(null, '', shopUrl()); redraw(); },
    close: b => b.closest('dialog').close(),
    qty: b => { const room = Math.max(1, S.room(buy.id)); buy.qty = Math.min(room, Math.max(1, buy.qty + +b.dataset.d)); $('#buy .qty output').textContent = buy.qty; },
    line: b => {
      const at = $$('button', bagBox).indexOf(b); S.setQty(b.dataset.k, +b.dataset.q); drawBag();
      const same = $$('button', bagBox)[at]; (same && !same.disabled ? same : $('.x', bagBox)).focus();
      if (document.body.dataset.page === 'checkout') main.innerHTML = checkout().html;
      if (document.body.dataset.page === 'p' && buy && S.product(buy.id)) $('#buy .btn-big').disabled = S.room(buy.id) < 1;
    }
  };

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-act]');
    if (b && acts[b.dataset.act]) return acts[b.dataset.act](b);
    if (e.target.tagName === 'DIALOG') return e.target.close(); // tap outside the panel
    if (e.target.closest('#bag-btn')) { drawBag(); bagBox.showModal(); return; }
    if (e.target.closest('#lang')) { S.setLang(S.lang === 'ar' ? 'en' : 'ar'); const y = scrollY; frame(); redraw(); scrollTo(0, y); return; }
    const a = e.target.closest('a[href^="#/"]');
    if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); route(); } // same link again: go back to top
  });

  document.addEventListener('change', e => {
    const { name, value } = e.target;
    if (name === 'tone') {
      S.setTone(value); paintTone(); const c = S.shade(value);
      $('[data-tone-cta]').textContent = t('heroCta', { tone: tr(c) }); $('#mine').innerHTML = mineBlock();
    } else if (name === 'match') { view.match = value; $('#match').innerHTML = matchBlock(); }
    else if (name === 'color') {
      view.color = value; history.replaceState(null, '', shopUrl());
      $('#results').innerHTML = shopResults(); $('.tabs').innerHTML = tabs(); $('[data-count]').textContent = t('count', { n: shopList().length });
    } else if (name === 'shade' && buy) {
      buy.shade = value; const c = S.shade(value); if (S.isTone(value)) { S.setTone(value); paintTone(); } $('.pdp-art .pic').style.setProperty('--c', c.hex); $('[data-shade-name]').textContent = tr(c);
      const p = S.product(buy.id); $('#pair').innerHTML = pairBlock(p); history.replaceState(null, '', `#/p/${encodeURIComponent(buy.id)}?shade=${value}`);
    } else if (name === 'size' && buy) { buy.size = value; $('#size-err').hidden = true; }
    else if (name === 'city') { draft.city = value; $('#sum').innerHTML = sumBlock(); mark('city', ''); }
  });

  document.addEventListener('input', e => {
    const f = e.target.closest('[data-sizer]');
    if (f) { view[e.target.name] = +e.target.value; e.target.closest('label').querySelector('bdi').textContent = e.target.value; const o = $('.sizer-out', f); o.innerHTML = sizeResult(o.dataset.button); return; }
    if (e.target.form && e.target.form.id === 'order') { const el = e.target; draft[el.name] = el.type === 'checkbox' ? el.checked : el.value; if (el.getAttribute('aria-invalid')) mark(el.name, ''); }
  });

  function mark(k, msg) { const el = $('#f-' + k), er = $('#e-' + k); if (!el) return; if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid'); er.textContent = msg; er.hidden = !msg; }

  document.addEventListener('submit', e => {
    if (e.target.id === 'buy') {
      e.preventDefault(); const p = S.product(buy.id);
      if (S.sizes(p).length && !buy.size) { const er = $('#size-err'); er.hidden = false; $('#sizes').scrollIntoView({ block: 'center' }); $('#sizes input').focus({ preventScroll: true }); return; }
      if (S.add(buy)) { buy.qty = 1; $('#buy .qty output').textContent = 1; $('#buy .btn-big').disabled = S.room(p.id) < 1; drawBag(); bagBox.showModal(); } else U.toast(t('out'));
    } else if (e.target.id === 'order') {
      e.preventDefault(); const phone = cleanPhone(draft.phone);
      const errs = { name: draft.name.trim() ? '' : t('eName'), phone: phoneOk(phone) ? '' : t('ePhone'), city: draft.city ? '' : t('eCity'), address: draft.address.trim() ? '' : t('eAddr') };
      Object.entries(errs).forEach(([k, m]) => mark(k, m));
      const bad = Object.keys(errs).find(k => errs[k]); if (bad) { $('#f-' + bad).focus(); return; }
      const o = S.place({ name: draft.name.trim(), phone, city: draft.city, address: draft.address.trim(), note: draft.note.trim(), plain: draft.plain, quiet: draft.quiet, fee: U.cityOf(draft.city).fee });
      draft.note = ''; window.open(U.waLink(U.orderText(o)), '_blank', 'noopener'); drawBag(); location.replace('#/done/' + o.id);
    } else if (e.target.matches('[data-sizer]')) e.preventDefault();
  });

  window.App = { redraw, drawBag };
  window.addEventListener('hashchange', () => route());
  window.addEventListener('storage', () => { // the shop changed in another tab, e.g. the owner page
    S.sync(); frame();
    if (document.body.dataset.page === 'checkout' && S.lines().length) $('#sum').innerHTML = sumBlock(); else redraw();
  });
  frame(); route();
})();
