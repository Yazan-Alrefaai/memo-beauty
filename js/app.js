// Pages, router and events.
(function () {
  const S = window.Store, C = window.MEMO, U = window.UI, { esc, t, tr, price, img, pic, photos, icon, swatches, card } = U;
  const $ = (q, el = document) => el.querySelector(q), $$ = (q, el = document) => [...el.querySelectorAll(q)];
  const main = $('#main'), bagBox = $('#bag'), menuBox = $('#menu'), sizer = $('#sizer');
  const CATS = ['lingerie', 'night', 'makeup', 'bride'];
  const COVER = { lingerie: 'black-set-1', night: 'white-nightgown-1', makeup: 'matte-lipstick-2', bride: 'peach-bra-1' }; // not used elsewhere on the home page
  const view = { cat: 'all', sort: 'new', under: 75, bust: 90 }; // what the visitor is looking at right now

  // products added from the dashboard come first
  const newest = () => { const all = S.products(); return [...all.filter(p => p.custom), ...all.filter(p => !p.custom)]; };

  /* ---------- home ---------- */
  const featured = () => {
    const ids = [...newest().filter(p => p.custom).map(p => p.id), ...C.featured, ...newest().map(p => p.id)];
    return [...new Set(ids)].map(id => S.product(id)).filter(p => p && p.stock > 0).slice(0, 8);
  };
  const home = () => ({ title: t('title'), html: `
    <section class="hero" aria-labelledby="h1">
      <div class="hero-p">${img('cream-nightgown-1', { eager: true, sizes: '(min-width: 900px) 36vw, (min-width: 680px) 55vw, 100vw' })}${img('matte-lipstick-1', { sizes: '(min-width: 900px) 24vw, 1px' })}</div>
      <div class="hero-t"><h1 id="h1">${esc(t('heroT'))}</h1><p>${esc(t('heroS'))}</p>
        <div class="acts"><a class="btn" href="#/shop?cat=lingerie">${esc(t('heroA'))}</a><a class="btn btn-line" href="#/shop?cat=makeup">${esc(t('heroB'))}</a></div></div>
    </section>

    <section class="band">
      <div class="head"><h2>${esc(t('catsT'))}</h2></div>
      <ul class="cats">${CATS.map(c => `<li><a href="#/shop?cat=${c}"><span class="pic">${img(COVER[c])}</span><b>${esc(t('nav.' + c))}</b></a></li>`).join('')}</ul>
    </section>

    <section class="band new">
      <div class="head"><h2>${esc(t('newT'))}</h2><a class="link" href="#/shop">${esc(t('seeAll'))}</a></div>
      <ul class="grid">${featured().map(card).join('')}</ul>
    </section>

    ${S.product('bride-box') ? `<section class="split">
      <div class="split-p">${img('bride-box-1', { sizes: '(min-width: 680px) 50vw, 100vw' })}</div>
      <div class="split-t"><h2>${esc(t('brideT'))}</h2><p>${esc(t('brideS'))}</p><a class="btn" href="#/p/bride-box">${esc(t('brideB'))}</a></div>
    </section>` : ''}

    <section class="band">
      <ul class="perks">${['truck', 'cash', 'box', 'swap'].map((n, i) => `<li>${icon(n)}<b>${esc(t('perk' + (i + 1)))}</b><span>${esc(t(`perk${i + 1}s`))}</span></li>`).join('')}</ul>
    </section>` });

  /* ---------- shop ---------- */
  const shopList = () => {
    const list = newest().filter(p => view.cat === 'all' || p.cat === view.cat || (view.cat === 'bride' && p.bride));
    if (view.sort !== 'new') list.sort((a, b) => (view.sort === 'low' ? a.price - b.price : b.price - a.price));
    return view.cat === 'bride' && view.sort === 'new' ? list.sort((a, b) => (b.cat === 'bride') - (a.cat === 'bride')) : list;
  };
  const shop = q => {
    view.cat = CATS.includes(q.get('cat')) ? q.get('cat') : 'all';
    const head = t('nav.' + view.cat), list = shopList();
    return { title: head, after: () => $('.tabs [aria-current]').scrollIntoView({ block: 'nearest', inline: 'center' }), html: `
    <section class="band shop">
      <div class="shop-h"><h1>${esc(head)}</h1><p>${esc(t('count', { n: list.length }))}</p></div>
      <div class="filters">
        <nav class="tabs" aria-label="${esc(t('sections'))}">${['all', ...CATS].map(c => `<a href="#/shop${c === 'all' ? '' : '?cat=' + c}"${c === view.cat ? ' aria-current="page"' : ''}>${esc(t('nav.' + c))}</a>`).join('')}</nav>
        <label class="sort"><span>${esc(t('sort'))}</span><select name="sort">${['new', 'low', 'high'].map(k => `<option value="${k}"${k === view.sort ? ' selected' : ''}>${esc(t('by.' + k))}</option>`).join('')}</select></label>
      </div>
      <ul class="grid" id="results">${list.map(card).join('')}</ul>
    </section>` };
  };

  /* ---------- product ---------- */
  let buy = null; // { id, shade, size, qty }
  const missing = () => ({ title: t('missing'), html: `<section class="band empty"><h1>${esc(t('missing'))}</h1><p>${esc(t('missingS'))}</p><a class="btn" href="#/shop">${esc(t('toShop'))}</a></section>` });
  const gallery = (p, shade) => {
    const list = photos(p, shade), one = list.length < 2;
    return `<div class="gal${one ? ' one' : ''}"${one ? '' : ` tabindex="0" role="group" aria-label="${esc(t('gallery'))}"`}>${list.map((n, i) => `<figure>${img(n, { alt: i ? '' : tr(p.name), eager: !i, sizes: '(min-width: 900px) 32vw, (min-width: 680px) 50vw, 100vw' })}</figure>`).join('')}</div>
      ${one ? '' : `<div class="pips" aria-hidden="true">${list.map((_, i) => `<i${i ? '' : ' class="on"'}></i>`).join('')}</div>`}`;
  };
  // the small dots under the photos follow the swipe
  const watchGallery = () => {
    const g = $('.gal:not(.one)'); if (!g) return;
    const pips = $$('.pips i'), io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) pips.forEach((d, i) => d.classList.toggle('on', i === [...g.children].indexOf(e.target))); }), { root: g, threshold: .6 });
    [...g.children].forEach(f => io.observe(f));
  };
  const alsoLike = p => {
    const rest = newest().filter(x => x.id !== p.id && x.stock > 0);
    return [...rest.filter(x => x.cat === p.cat), ...rest.filter(x => x.cat !== p.cat)].slice(0, 4);
  };
  const fits = p => ['bra', 'alpha'].includes(p.sizes) && p.cat !== 'makeup';
  const more = (title, body) => (body ? `<details><summary>${esc(title)}</summary><p>${esc(body)}</p></details>` : '');
  const product = (id, q) => {
    const p = S.product(id); if (!p) return missing();
    const shades = S.shadesOf(p), sizes = S.sizes(p);
    const shade = shades.some(c => c.id === q.get('shade')) ? q.get('shade') : S.defaultShade(p);
    const kept = buy && buy.id === p.id && sizes.includes(buy.size) ? buy.size : '';
    buy = { id: p.id, shade, size: sizes.includes(q.get('size')) ? q.get('size') : kept || (sizes.length === 1 ? sizes[0] : ''), qty: 1 };
    return { title: tr(p.name), after: watchGallery, html: `
    <section class="pdp">
      <div class="pdp-p" id="photos">${gallery(p, shade)}</div>
      <form class="pdp-t" id="buy" novalidate>
        <nav class="crumb"><a href="#/shop?cat=${esc(p.cat)}">${esc(t('nav.' + p.cat))}</a></nav>
        <h1>${esc(tr(p.name))}</h1>
        <p class="pdp-c">${price(p.price)}${p.stock > 0 && p.stock <= 3 ? `<span class="few">${esc(t('left', { n: p.stock }))}</span>` : ''}</p>
        ${tr(p.desc) ? `<p class="lead">${esc(tr(p.desc))}</p>` : ''}
        ${shades.length ? `<div class="pick"${shades.length > 1 ? ' role="radiogroup" aria-labelledby="shade-l"' : ''}><p class="pick-h"><span id="shade-l">${esc(t('shade'))}: <b data-shade-name>${esc(tr(S.shade(shade)))}</b></span></p>${shades.length > 1 ? `<div class="dots">${swatches(shades, shade)}</div>` : ''}</div>` : ''}
        ${sizes.length ? `<div class="pick" id="sizes" role="radiogroup" aria-labelledby="size-l" aria-describedby="size-err"><p class="pick-h"><span id="size-l">${esc(t('size'))}</span>${fits(p) ? `<button type="button" class="link" data-act="open-sizer">${esc(t('sizeT'))}</button>` : ''}</p><div class="boxes">${sizes.map(s => `<label><input type="radio" name="size" value="${esc(s)}"${s === buy.size ? ' checked' : ''}><span><bdi>${esc(s)}</bdi></span></label>`).join('')}</div>
          <p class="err" id="size-err" role="alert" hidden>${esc(t('pickSize'))}</p></div>` : ''}
        <div class="buy"><button class="btn btn-big"${S.room(p.id) < 1 ? ' disabled' : ''}>${esc(p.stock < 1 ? t('out') : t('add'))}</button></div>
        <div class="more">${more(t('care'), tr(p.care))}${more(t('carry'), t('carryS'))}${more(t('swap'), t('swapS'))}</div>
      </form>
    </section>
    <section class="band"><div class="head"><h2>${esc(t('pair'))}</h2></div><ul class="grid">${alsoLike(p).map(card).join('')}</ul></section>` };
  };

  /* ---------- size guide ---------- */
  function sizeResult() {
    const r = S.braSize(+view.under, +view.bust);
    if (!r) return `<p>${esc(t('sizeBad'))}</p>`;
    const p = document.body.dataset.page === 'p' && buy ? S.product(buy.id) : null, here = p && fits(p);
    const size = here && p.sizes === 'alpha' ? r.letter : r.size, label = `<bdi>${esc(size)}</bdi>`;
    const act = here && S.sizes(p).includes(size) ? `<button type="button" class="btn" data-act="use-size" data-size="${esc(size)}">${t('sizeUse', { s: label })}</button>`
      : !here && r.stocked && S.product('black-bra') ? `<a class="btn" href="#/p/black-bra?size=${esc(r.size)}">${t('sizeGo', { s: label })}</a>` : `<p>${esc(t('sizeNo'))}</p>`;
    return `<div><span>${esc(t('yourSize'))}</span><strong><bdi>${esc(r.size)}</bdi></strong><span>${t('letter', { s: `<bdi>${esc(r.letter)}</bdi>` })}</span></div>${act}`;
  }
  const sizeForm = () => `<form class="sizer" data-sizer novalidate>
      ${['under', 'bust'].map(k => `<label class="slide" for="s-${k}"><span>${esc(t(k))}</span><output for="s-${k}"><bdi>${view[k]}</bdi> ${esc(t('cm'))}</output>
        <input type="range" id="s-${k}" name="${k}" min="${k === 'under' ? 60 : 70}" max="${k === 'under' ? 110 : 140}" step="1" value="${view[k]}"></label>`).join('')}
      <div class="sizer-out" aria-live="polite">${sizeResult()}</div></form>`;

  /* ---------- drawers ---------- */
  // focus goes to the panel, not to its close button: Safari would draw a box around it
  const open = d => { d.showModal(); $('.panel', d).focus(); };
  const closer = () => `<button type="button" class="ico" data-act="close" aria-label="${esc(t('close'))}">${icon('close')}</button>`;
  const variant = l => [tr(S.shade(l.shade)), l.size && `<bdi>${esc(l.size)}</bdi>`].filter(Boolean).join(' · ');
  function drawBag() {
    const n = S.count(), lines = S.lines(), btn = $('#bag-btn');
    btn.setAttribute('aria-label', t('bagN', { n })); btn.innerHTML = `${icon('bag')}${n ? `<b><bdi>${n}</bdi></b>` : ''}`;
    bagBox.setAttribute('aria-label', t('bag'));
    bagBox.innerHTML = `<div class="panel" tabindex="-1"><div class="bag-h"><h2>${esc(t('bag'))}</h2>${closer()}</div>` + (lines.length ? `
      <ul class="bag-l">${lines.map(l => { const k = S.key(l); return `<li>${pic(l.p, l.shade)}<div><b>${esc(tr(l.p.name))}</b><small>${variant(l)}</small>
        <div class="qty" role="group" aria-label="${esc(t('qty'))}"><button type="button" data-act="line" data-k="${esc(k)}" data-q="${l.qty - 1}" aria-label="${esc(l.qty > 1 ? t('less') : t('remove'))}">−</button><output>${l.qty}</output><button type="button" data-act="line" data-k="${esc(k)}" data-q="${l.qty + 1}" aria-label="${esc(t('more'))}"${S.room(l.id, k) <= l.qty ? ' disabled' : ''}>+</button></div></div>
        <div class="bag-r">${price(S.money(l.qty * l.p.price))}<button type="button" class="link" data-act="line" data-k="${esc(k)}" data-q="0">${esc(t('remove'))}</button></div></li>`; }).join('')}</ul>
      <div class="bag-f"><p><span>${esc(t('sub'))}</span>${price(S.subtotal())}</p><a class="btn btn-big" href="#/checkout">${esc(t('checkout'))}</a></div>`
      : `<div class="empty"><p class="big">${esc(t('bagEmpty'))}</p><p>${esc(t('bagEmptyS'))}</p><a class="btn" href="#/shop">${esc(t('toShop'))}</a></div>`) + '</div>';
  }
  function drawMenu() {
    const other = S.lang === 'ar' ? 'en' : 'ar';
    $('#menu-btn').setAttribute('aria-label', t('menu')); $('#menu-btn').innerHTML = icon('menu');
    menuBox.setAttribute('aria-label', t('menu'));
    menuBox.innerHTML = `<div class="panel" tabindex="-1"><div class="bag-h"><h2>${esc(t('menu'))}</h2>${closer()}</div>
      <nav class="menu-l">${['all', ...CATS].map(c => `<a href="#/shop${c === 'all' ? '' : '?cat=' + c}">${esc(t('nav.' + c))}</a>`).join('')}</nav>
      <div class="menu-x"><button type="button" data-act="open-sizer">${esc(t('sizeT'))}</button><button type="button" data-act="lang" lang="${other}">${esc(t('switch'))}</button>${C.demo ? `<a href="#/owner">${esc(t('owner'))}</a>` : ''}</div></div>`;
  }

  /* ---------- checkout ---------- */
  const draft = { name: '', phone: '', city: '', address: '', note: '', plain: true, quiet: true };
  const field = (k, label, input, hint) => `<div class="f"><label for="f-${k}">${esc(label)}</label>${input}${hint ? `<small id="h-${k}">${esc(hint)}</small>` : ''}<p class="err" id="e-${k}" hidden></p></div>`;
  const sumBlock = () => {
    const city = U.cityOf(draft.city), sub = S.subtotal();
    return `<h2>${esc(t('order'))}</h2><ul>${S.lines().map(l => `<li>${pic(l.p, l.shade)}<span>${esc(tr(l.p.name))}<small>${[variant(l), `<bdi dir="ltr">× ${l.qty}</bdi>`].filter(Boolean).join(' · ')}</small></span>${price(S.money(l.qty * l.p.price))}</li>`).join('')}</ul>
      <p><span>${esc(t('fee'))}</span>${city ? price(city.fee) : `<em>${esc(t('feeLater'))}</em>`}</p>
      <p class="tot"><span>${esc(t('total'))}</span>${price(S.money(sub + (city ? city.fee : 0)))}</p><small>${esc(t('cod'))}</small>`;
  };
  const checkout = () => {
    if (!S.lines().length) return { title: t('bag'), html: `<section class="band empty"><h1>${esc(t('bagEmpty'))}</h1><p>${esc(t('bagEmptyS'))}</p><a class="btn" href="#/shop">${esc(t('toShop'))}</a></section>` };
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
      <div class="acts"><a class="btn btn-big" target="_blank" rel="noopener" href="${esc(U.waLink(text))}">${esc(t('again'))}</a><a class="btn btn-big btn-line" href="#/shop">${esc(t('doneShop'))}</a></div>
      <figure><figcaption>${esc(t('msg'))}</figcaption><pre dir="${window.MEMO_TEXT[S.lang].dir}">${esc(text)}</pre></figure></section>` };
  };

  /* ---------- frame + router ---------- */
  const links = () => CATS.map(c => `<a href="#/shop?cat=${c}">${esc(t('nav.' + c))}</a>`).join('');
  function frame() {
    document.documentElement.lang = S.lang; document.documentElement.dir = window.MEMO_TEXT[S.lang].dir;
    $('.skip').textContent = t('skip'); $('#bar').textContent = t('bar');
    const l = $('#lang'); l.innerHTML = `<span aria-hidden="true">${esc(t('switchShort'))}</span><span class="sr">${esc(t('switch'))}</span>`; l.lang = S.lang === 'ar' ? 'en' : 'ar';
    const wa = String(C.whatsapp).replace(/\D/g, '');
    $('#foot').innerHTML = `<div class="foot-in">
      <div class="foot-b"><a class="logo" href="#/" dir="ltr">${esc(C.logo)}</a><p>${esc(t('footS'))}</p></div>
      <nav aria-label="${esc(t('footShop'))}"><h2>${esc(t('footShop'))}</h2><div data-links></div></nav>
      <nav aria-label="${esc(t('footHelp'))}"><h2>${esc(t('footHelp'))}</h2><div><button type="button" data-act="open-sizer">${esc(t('sizeT'))}</button>${wa ? `<a href="https://wa.me/${esc(wa)}" target="_blank" rel="noopener">${esc(t('wa'))}</a>` : ''}${C.instagram ? `<a href="https://instagram.com/${esc(C.instagram)}" target="_blank" rel="noopener">${esc(t('insta'))}</a>` : ''}${C.demo ? `<a href="#/owner">${esc(t('owner'))}</a>` : ''}</div></nav>
      ${C.demo ? `<p class="foot-d">${esc(t('footDemo'))}</p>` : ''}</div>`;
    $$('.logo').forEach(a => { a.textContent = C.logo; a.setAttribute('aria-label', `${U.shop()}، ${t('home')}`.replace('،', S.lang === 'ar' ? '،' : ',')); });
    $$('[data-links]').forEach(n => { n.innerHTML = links(); });
    drawMenu(); drawBag();
  }
  const parse = () => { const [path, q = ''] = location.hash.replace(/^#/, '').split('?'); return { seg: path.split('/').filter(Boolean).map(s => { try { return decodeURIComponent(s); } catch { return s; } }), q: new URLSearchParams(q) }; };
  function route(keepScroll) {
    const { seg, q } = parse(); let v; const page = seg[0] || 'home';
    document.body.dataset.page = page;
    if (!seg.length) v = home(); else if (page === 'shop') v = shop(q); else if (page === 'p') v = product(seg[1], q); else if (page === 'checkout') v = checkout(); else if (page === 'done') v = done(seg[1]); else if (page === 'owner' && C.demo) v = window.Owner.view();
    else v = { title: t('nf'), html: `<section class="band empty"><h1>${esc(t('nf'))}</h1><a class="btn" href="#/">${esc(t('home'))}</a></section>` };
    main.innerHTML = v.html; document.title = `${v.title} | ${U.shop()}`; if (v.after) v.after();
    $$('[data-links] a').forEach(a => { if (a.getAttribute('href') === location.hash) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    [menuBox, bagBox, sizer].forEach(d => d.open && d.close());
    if (keepScroll) return;
    window.scrollTo(0, 0);
    if (route.ran) main.focus({ preventScroll: true });
    route.ran = true;
  }
  const redraw = () => route(true);
  const switchLang = () => { S.setLang(S.lang === 'ar' ? 'en' : 'ar'); const y = scrollY; frame(); redraw(); scrollTo(0, y); };

  /* ---------- events ---------- */
  const acts = {
    'open-sizer': () => {
      if (menuBox.open) menuBox.close();
      sizer.setAttribute('aria-label', t('sizeT'));
      sizer.innerHTML = `<div class="panel" tabindex="-1"><div class="bag-h"><h2>${esc(t('sizeT'))}</h2>${closer()}</div><p>${esc(t('sizeSub'))}</p>${sizeForm()}</div>`; open(sizer);
    },
    'use-size': b => { const el = $(`#sizes input[value="${b.dataset.size}"]`); if (el) { el.checked = true; buy.size = el.value; $('#size-err').hidden = true; } sizer.close(); },
    lang: switchLang,
    close: b => b.closest('dialog').close(),
    line: b => {
      const at = $$('button', bagBox).indexOf(b), had = document.activeElement === b; S.setQty(b.dataset.k, +b.dataset.q); drawBag();
      const same = had && $$('button', bagBox)[at]; (same && !same.disabled ? same : $('.panel', bagBox)).focus();
      if (document.body.dataset.page === 'checkout') main.innerHTML = checkout().html;
      if (document.body.dataset.page === 'p' && buy && S.product(buy.id)) $('#buy .btn-big').disabled = S.room(buy.id) < 1;
    }
  };

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-act]');
    if (b && acts[b.dataset.act]) return acts[b.dataset.act](b);
    if (e.target.tagName === 'DIALOG') return e.target.close(); // tap outside the panel
    if (e.target.closest('#bag-btn')) { drawBag(); open(bagBox); return; }
    if (e.target.closest('#menu-btn')) { open(menuBox); return; }
    if (e.target.closest('#lang')) return switchLang();
    const a = e.target.closest('a[href^="#/"]');
    if (a && a.getAttribute('href') === location.hash) { e.preventDefault(); route(); } // same link again: go back to top
  });

  document.addEventListener('change', e => {
    const { name, value } = e.target;
    if (name === 'sort') { view.sort = value; $('#results').innerHTML = shopList().map(card).join(''); }
    else if (name === 'shade' && buy) {
      buy.shade = value; const p = S.product(buy.id); $('[data-shade-name]').textContent = tr(S.shade(value));
      history.replaceState(null, '', `#/p/${encodeURIComponent(buy.id)}?shade=${value}`);
      if (p.byShade) { // show the photo of that colour
        $('#photos').innerHTML = gallery(p, value); watchGallery();
        const g = $('.gal:not(.one)'); if (g) g.scrollLeft += g.lastElementChild.getBoundingClientRect().left - g.getBoundingClientRect().left; // slides the photos only, the page stays where it is
      }
    } else if (name === 'size' && buy) { buy.size = value; $('#size-err').hidden = true; }
    else if (name === 'city') { draft.city = value; $('#sum').innerHTML = sumBlock(); mark('city', ''); }
  });

  document.addEventListener('input', e => {
    const f = e.target.closest('[data-sizer]');
    if (f) { view[e.target.name] = +e.target.value; e.target.closest('label').querySelector('bdi').textContent = e.target.value; $('.sizer-out', f).innerHTML = sizeResult(); return; }
    if (e.target.form && e.target.form.id === 'order') { const el = e.target; draft[el.name] = el.type === 'checkbox' ? el.checked : el.value; if (el.getAttribute('aria-invalid')) mark(el.name, ''); }
  });

  function mark(k, msg) { const el = $('#f-' + k), er = $('#e-' + k); if (!el) return; if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid'); er.textContent = msg; er.hidden = !msg; }

  document.addEventListener('submit', e => {
    if (e.target.id === 'buy') {
      e.preventDefault(); const p = S.product(buy.id);
      if (S.sizes(p).length && !buy.size) { const er = $('#size-err'); er.hidden = false; $('#sizes').scrollIntoView({ block: 'center' }); $('#sizes input').focus({ preventScroll: true }); return; }
      if (S.add(buy)) { $('#buy .btn-big').disabled = S.room(p.id) < 1; drawBag(); open(bagBox); } else U.toast(t('out'));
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
  window.addEventListener('storage', () => { // the shop changed in another tab, e.g. the dashboard
    S.sync(); frame();
    if (document.body.dataset.page === 'checkout' && S.lines().length) $('#sum').innerHTML = sumBlock(); else redraw();
  });
  frame(); route();
})();
