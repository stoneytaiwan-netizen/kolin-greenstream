/* 建築設計裝修工場 — 共用腳本：圖示、頁首頁尾、詢價單、表單送出 */
(function () {
  'use strict';
  const C = window.SITE_CONFIG;

  /* ---------- 圖示（線條風格） ---------- */
  const P = {
    home:'<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
    pencil:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13 7 4 4"/><path d="M3 21h18" opacity=".4"/>',
    hammer:'<path d="m14 6 4 4"/><path d="M11 3h5l3 3-2 2-3-3-2 2-2-2z"/><path d="m12 9-8.5 8.5a1.5 1.5 0 0 0 2 2.1L14 11"/>',
    brick:'<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 9.7h18M3 14.3h18M9 5v4.7M15 5v4.7M6 9.7v4.6M12 9.7v4.6M18 9.7v4.6M9 14.3V19M15 14.3V19"/>',
    building:'<path d="M4 21V5l8-2v18"/><path d="M12 9h8v12"/><path d="M7 8h2M7 12h2M7 16h2M15 13h2M15 17h2M2 21h20"/>',
    sofa:'<path d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"/><path d="M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3z"/><path d="M5 18v2M19 18v2"/>',
    cabinet:'<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M12 3v18M4 15h16"/><path d="M10 9v2M14 9v2"/>',
    kitchen:'<rect x="3" y="10" width="18" height="11" rx="1"/><path d="M3 14h18M9 14v7"/><path d="M6 6h4M14 4v6M17 4v6M14 7h3"/>',
    factory:'<path d="M3 21V10l5 3V10l5 3V10l5 3V4h3v17z"/><path d="M7 17h2M12 17h2M17 17h1"/>',
    truck:'<path d="M2 6h11v10H2zM13 9h4l4 4v3h-8z"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    clipboard:'<rect x="5" y="4" width="14" height="17" rx="1.5"/><path d="M9 4V3h6v1"/><path d="m9 12 2 2 4-4M9 17h6"/>',
    calc:'<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M8 7h8v3H8zM8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01"/>',
    book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M19 19v2H6"/><path d="M9 8h6"/>',
    handshake:'<path d="m11 17 2 2a1.4 1.4 0 0 0 2-2"/><path d="m14 14 2.5 2.5a1.4 1.4 0 0 0 2-2L15 11l-3 1-2-2 4-3 3 1 4 3"/><path d="M3 11l4-4 4 2"/><path d="m7 13 4 4a1.4 1.4 0 0 1-2 2l-4-4"/>',
    users:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="M16 4.5a3 3 0 0 1 0 6M21 20a5 5 0 0 0-4-5"/>',
    store:'<path d="M3 9 5 4h14l2 5"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v9h14v-9M10 21v-5h4v5"/>',
    grid:'<rect x="3" y="3" width="18" height="18" rx="1"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',
    floor:'<path d="M3 20 9 4h12l-6 16z"/><path d="M7 9.5h12M5 15h12M12 4l-6 16M17 4l-6 16" opacity=".6"/>',
    window:'<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M12 3v18M4 12h16"/>',
    bath:'<path d="M3 12h18v3a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z"/><path d="M6 12V5a2 2 0 0 1 4 0"/><path d="M7 20l-1 2M17 20l1 2"/>',
    bulb:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.4.3.5.7.5 1.1v1h6v-1c0-.4.1-.8.5-1.1A6 6 0 0 0 12 3z"/>',
    wrench:'<path d="M14.7 6.3a4 4 0 0 0 5 5L21 13l-2 2-1.3-1.3a4 4 0 0 1-5-5L8 13.4V17H4v-4h3.6z" transform="rotate(0)"/>',
    brush:'<path d="M18 3 9 12l3 3 9-9z"/><path d="M9 12c-3 0-5 2-5 5 0 1-1 2-2 2 2 2 7 2 9-1 1-1 1-2 1-3"/>',
    wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r=".8"/>',
    cart:'<path d="M3 4h2l2.4 11h11L21 7H7"/><circle cx="9" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/>',
    list:'<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    search:'<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
    menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
    x:'<path d="M6 6l12 12M18 6 6 18"/>',
    phone:'<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/>',
    chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h.01M12 10h.01M16 10h.01"/>',
    check:'<path d="m5 12 5 5 9-10"/>',
    checkc:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    alert:'<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>',
    arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',
    trash:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    ruler:'<path d="m3 17 14-14 4 4L7 21z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/>',
    shield:'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',
    layers:'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  };
  function icon(name, cls) {
    return `<svg class="icon ${cls || ''}" viewBox="0 0 24 24" aria-hidden="true">${P[name] || ''}</svg>`;
  }
  function hydrateIcons(root) {
    (root || document).querySelectorAll('i[data-i]').forEach(el => {
      el.outerHTML = icon(el.dataset.i, el.className);
    });
  }

  /* ---------- 工具 ---------- */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const money = n => 'NT$ ' + Math.round(n).toLocaleString('zh-TW');
  const wan = n => {
    if (n >= 10000) { const v = n / 10000; return (v >= 100 ? Math.round(v) : Math.round(v * 10) / 10).toLocaleString('zh-TW') + ' 萬'; }
    return Math.round(n).toLocaleString('zh-TW');
  };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem('adr:' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('adr:' + k, JSON.stringify(v)); } catch (e) { /* 無痕模式等 */ } },
    del(k) { try { localStorage.removeItem('adr:' + k); } catch (e) { /* noop */ } },
  };
  let toastTimer;
  function toast(msg) {
    let t = $('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  /* ---------- 頁首 / 頁尾 ---------- */
  const NAV = [
    ['index.html', '首頁'],
    ['estimate.html', '預算試算'],
    ['catalog.html', '建材型錄'],
    ['cases.html', '案例與知識'],
    ['inquiry.html?type=b2b', 'B2B 合作'],
    ['inquiry.html?type=join', '師傅入駐'],
  ];
  const MARK = `<svg class="brand-mark" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="8" fill="var(--ink)"/><path d="M8 30V17l12-9 12 9v13" fill="none" stroke="var(--bg)" stroke-width="2.4" stroke-linejoin="round"/><path d="M15 30v-8h10v8" fill="var(--accent)"/><path d="M8 30h24" stroke="var(--bg)" stroke-width="2.4"/></svg>`;

  function renderChrome() {
    const page = document.body.dataset.page || '';
    const h = $('#site-header');
    if (h) {
      h.outerHTML = `
<div class="topbar"><div class="wrap">
  <span class="tb-tag mono">${esc(C.nameEn)}</span>
  <span class="tb-links"><a href="${esc(C.phoneHref)}">${icon('phone')} ${esc(C.phone)}</a><a href="${esc(C.lineHref)}" target="_blank" rel="noopener">LINE ${esc(C.line)}</a></span>
</div></div>
<nav class="nav" aria-label="主選單"><div class="wrap">
  <a class="brand" href="index.html">${MARK}<span><b>${esc(C.name)}</b><small>DESIGN · BUILD · SUPPLY</small></span></a>
  <ul class="nav-links" id="nav-links">${NAV.map(([href, t]) => {
    const [path, q] = href.split('?');
    const cur = path === page && (!q || location.search.includes(q));
    return `<li><a href="${href}"${cur ? ' aria-current="page"' : ''}>${t}</a></li>`;
  }).join('')}</ul>
  <div class="nav-cta">
    <button class="btn icon-only cart-btn" type="button" data-open-cart aria-label="詢價單">${icon('list')}<span class="cart-count" data-cart-count hidden>0</span></button>
    <a class="btn primary sm btn-quote" href="inquiry.html">免費諮詢</a>
    <button class="btn icon-only menu-btn" type="button" aria-label="開啟選單" aria-expanded="false" aria-controls="nav-links">${icon('menu')}</button>
  </div>
</div></nav>`;
      const nav = $('.nav'), mb = $('.menu-btn');
      mb.addEventListener('click', () => {
        const open = nav.classList.toggle('open');
        mb.setAttribute('aria-expanded', open); mb.innerHTML = icon(open ? 'x' : 'menu');
      });
    }
    const f = $('#site-footer');
    if (f) {
      f.outerHTML = `
<footer class="site"><div class="wrap">
  <div><a class="brand" href="index.html">${MARK}<span><b>${esc(C.name)}</b><small>DESIGN · BUILD · SUPPLY</small></span></a>
    <p>整合建築設計、室內裝修、系統櫃訂製、建材供應、工廠製造與專業施工，從設計到完工一站完成。</p></div>
  <div><h4>SERVICES</h4><ul>
    <li><a href="inquiry.html?type=renovate">室內設計裝修</a></li><li><a href="catalog.html?cat=cabinet">系統櫃全屋訂製</a></li>
    <li><a href="catalog.html">建材設備型錄</a></li><li><a href="estimate.html">預算試算</a></li></ul></div>
  <div><h4>PARTNERS</h4><ul>
    <li><a href="inquiry.html?type=b2b">設計師／建商合作</a></li><li><a href="inquiry.html?type=b2b">工廠 OEM／ODM</a></li>
    <li><a href="inquiry.html?type=join">師傅入駐申請</a></li><li><a href="cases.html#guide">裝修知識</a></li></ul></div>
  <div><h4>CONTACT</h4><ul>
    <li><a href="${esc(C.phoneHref)}">${esc(C.phone)}</a></li><li><a href="${esc(C.lineHref)}" target="_blank" rel="noopener">LINE ${esc(C.line)}</a></li>
    <li><a href="mailto:${esc(C.email)}">${esc(C.email)}</a></li><li>${esc(C.hours)}</li></ul></div>
  <div class="legal"><span>© ${new Date().getFullYear()} ${esc(C.name)}</span><span>${esc(C.serviceArea)}｜網站價格皆為參考區間，以到府丈量正式報價為準</span></div>
</div></footer>
<a class="btn primary fab" href="inquiry.html">${icon('chat')} 免費諮詢</a>`;
    }
    renderDrawer();
  }

  /* ---------- 詢價單（建材／櫃體） ---------- */
  const cart = {
    items() { return store.get('cart', []); },
    save(list) { store.set('cart', list); updateCount(); renderCartBody(); },
    add(id, qty) {
      const list = cart.items(); const ex = list.find(x => x.id === id);
      if (ex) ex.qty += qty || 1; else list.push({ id, qty: qty || 1 });
      cart.save(list);
    },
    setQty(id, qty) {
      let list = cart.items();
      if (qty <= 0) list = list.filter(x => x.id !== id); else list.find(x => x.id === id).qty = qty;
      cart.save(list);
    },
    clear() { cart.save([]); },
    detailed() {
      return cart.items().map(x => ({ ...x, p: DATA.products.find(p => p.id === x.id) })).filter(x => x.p);
    },
    summary() {
      return cart.detailed().map(x => `${x.p.name}（${x.p.id}）× ${x.qty} ${x.p.unit}`).join('\n');
    },
    estimate() {
      return cart.detailed().reduce((a, x) => [a[0] + x.p.price[0] * x.qty, a[1] + x.p.price[1] * x.qty], [0, 0]);
    },
  };
  function updateCount() {
    const n = cart.items().reduce((a, x) => a + 1, 0);
    $$('[data-cart-count]').forEach(el => { el.textContent = n; el.hidden = n === 0; });
  }
  function renderDrawer() {
    if ($('.drawer')) return;
    const d = document.createElement('div');
    d.className = 'drawer'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'drawer-h');
    d.innerHTML = `<div class="drawer-bg" data-close-cart></div>
<div class="drawer-panel">
  <div class="drawer-head"><h2 id="drawer-h" style="font-size:1.1rem">我的詢價單</h2><button class="btn icon-only" type="button" data-close-cart aria-label="關閉">${icon('x')}</button></div>
  <div class="drawer-body" id="cart-body"></div>
  <div class="drawer-foot" id="cart-foot"></div>
</div>`;
    document.body.appendChild(d);
    d.addEventListener('click', e => {
      if (e.target.closest('[data-close-cart]')) closeCart();
      const b = e.target.closest('[data-step]');
      if (b) { const it = cart.items().find(x => x.id === b.dataset.id); cart.setQty(b.dataset.id, it.qty + Number(b.dataset.step)); }
      if (e.target.closest('[data-clear-cart]')) cart.clear();
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && d.classList.contains('open')) closeCart(); });
    document.addEventListener('click', e => { if (e.target.closest('[data-open-cart]')) openCart(); });
    renderCartBody(); updateCount();
  }
  let lastFocus;
  function openCart() { lastFocus = document.activeElement; $('.drawer').classList.add('open'); $('.drawer [data-close-cart].btn').focus(); }
  function closeCart() { $('.drawer').classList.remove('open'); if (lastFocus) lastFocus.focus(); }
  function renderCartBody() {
    const body = $('#cart-body'), foot = $('#cart-foot');
    if (!body) return;
    const items = cart.detailed();
    if (!items.length) {
      body.innerHTML = `<div class="empty">詢價單是空的<br><a href="catalog.html">前往建材型錄挑選</a></div>`;
      foot.innerHTML = ''; return;
    }
    body.innerHTML = items.map(x => `<div class="cart-line">
      <div><b>${esc(x.p.name)}</b><small>${esc(x.p.id)}・參考價 ${wan(x.p.price[0])}–${wan(x.p.price[1])} / ${esc(x.p.unit)}</small></div>
      <div class="stepper"><button type="button" data-step="-1" data-id="${x.id}" aria-label="減少">−</button><span>${x.qty}</span><button type="button" data-step="1" data-id="${x.id}" aria-label="增加">+</button></div>
    </div>`).join('');
    const [lo, hi] = cart.estimate();
    foot.innerHTML = `<div class="kv"><dt>品項</dt><dd>${items.length} 項</dd><dt>參考總額</dt><dd>${wan(lo)}–${wan(hi)}</dd></div>
      <a class="btn primary" href="inquiry.html?type=material">送出詢價，取得正式報價</a>
      <button class="btn ghost sm" type="button" data-clear-cart>清空詢價單</button>`;
  }

  /* ---------- 表單送出 ---------- */
  function caseId(type) {
    const d = new Date(), p = n => String(n).padStart(2, '0');
    const prefix = { renovate:'R', design:'D', worker:'W', material:'M', b2b:'B', join:'J' }[type] || 'X';
    return `${prefix}${String(d.getFullYear()).slice(2)}${p(d.getMonth() + 1)}${p(d.getDate())}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  }
  async function submitLead(payload) {
    payload.id = caseId(payload.type);
    payload.submittedAt = new Date().toISOString();
    payload.page = location.href;
    if (!C.FORM_ENDPOINT) {
      const box = store.get('outbox', []); box.push(payload); store.set('outbox', box);
      return { ok: true, demo: true, id: payload.id };
    }
    // Apps Script 不支援 CORS 預檢，使用 text/plain 簡單請求
    await fetch(C.FORM_ENDPOINT, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) });
    return { ok: true, id: payload.id };
  }

  function caseCard(c) {
    const room = (fill, a) => `<svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice"><rect width="160" height="100" fill="${fill}"/>
      <path d="M0 72 L160 64 L160 100 L0 100Z" fill="rgba(0,0,0,${a ? .18 : .28})"/>
      <rect x="22" y="22" width="34" height="34" fill="rgba(255,255,255,${a ? .55 : .2})"/>
      ${a ? '<rect x="92" y="30" width="46" height="38" fill="rgba(0,0,0,.18)"/><rect x="96" y="34" width="18" height="30" fill="rgba(255,255,255,.25)"/>' : '<path d="M90 30l40 30M130 30l-40 30" stroke="rgba(0,0,0,.25)" stroke-width="2"/>'}
    </svg>`;
    return `<article class="case">
      <div class="case-img"><div>${room(c.before, false)}<span class="tag">BEFORE</span></div><div>${room(c.after, true)}<span class="tag">AFTER</span></div></div>
      <div class="case-body">
        <div class="chips">${c.tags.map(t => `<span class="badge soon">${esc(t)}</span>`).join('')}</div>
        <h3>${esc(c.title)}</h3>
        <div class="case-meta"><span>${esc(c.city)}</span>${c.size ? `<span><b>${c.size}</b> 坪</span>` : ''}<span>預算 <b>${esc(c.budget)}</b></span><span>工期 <b>${c.weeks}</b> 週</span></div>
        <p>${esc(c.summary)}</p>
      </div>
    </article>`;
  }

  window.APP = { caseCard, icon, hydrateIcons, $, $$, money, wan, esc, store, toast, cart, submitLead, openCart };

  document.addEventListener('DOMContentLoaded', () => { renderChrome(); hydrateIcons(); });
})();
