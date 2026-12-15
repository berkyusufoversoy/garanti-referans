/* ==========================================================
   Bilişim × Garanti BBVA — interaktif referans sunumu
   Vanilla JS · no dependencies
   ========================================================== */
(() => {
'use strict';

/* ---------- helpers ---------- */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const sleep = ms => new Promise(r => setTimeout(r, REDUCED ? Math.min(ms, 30) : ms));
const nf = new Intl.NumberFormat('tr-TR');
const tl = v => '₺' + nf.format(Math.round(v));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const easeIO = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const now = () => new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- icons ---------- */
const P = {
  grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.8"/>',
  present: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8M10 8.5l4 1.5-4 1.5z"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  bank: '<path d="M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  network: '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M10.8 7.2 6.2 16.8M13.2 7.2l4.6 9.6M7.5 19h9"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4.5V11h-6.5"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.4 8-8 9-4.6-1-8-4-8-9V6z"/><path d="M8.8 12.2l2.2 2.2 4.4-4.6"/>',
  list: '<path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
  spark: '<path d="M12 3l1.8 5.4L19 10l-5.2 1.6L12 17l-1.8-5.4L5 10l5.2-1.6z"/><path d="M19 16l.7 2.1 2.1.7-2.1.7L19 21.6l-.7-2.1-2.1-.7 2.1-.7z"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 14.4c1.9.9 3 2.9 3 5.6"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
  db: '<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  play: '<path d="M7 4.5v15l12.5-7.5z"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8.5 7h7M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01M8.5 15h.01M12 15h.01M15.5 15h.01M8.5 18h.01M12 18h3.5"/>',
  card: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 10h18M7 15h3"/>',
  file: '<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5M8.5 13h7M8.5 17h5"/>',
  key: '<circle cx="8" cy="15" r="4.5"/><path d="M11.2 11.8 20 3M16.5 6.5l3 3M14 9l2 2"/>',
  lock: '<rect x="4.5" y="10.5" width="15" height="10.5" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3M12 14.5v2.5"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  sliders: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
  table: '<rect x="3" y="3.5" width="18" height="17" rx="2.5"/><path d="M3 9h18M3 14.5h18M9.5 9v11.5"/>',
  plus: '<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/>',
  exit: '<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M10 8l-4 4 4 4M6 12h10"/>',
  upload: '<path d="M12 15V4M7.5 8.5 12 4l4.5 4.5M4 15v3.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V15"/>',
  monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  chart: '<path d="M4 20V11M10 20V5M16 20v-6M3 20h18"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
};
const icon = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;
const paintIcons = (root = document) => $$('i[data-i]', root).forEach(el => { if (!el.firstChild) el.innerHTML = icon(el.dataset.i); });
paintIcons();

/* ---------- toast ---------- */
const toastEl = $('#toast');
let toastT;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

/* ---------- animated numbers ---------- */
function animNum(el, to, { dur = 700, fmt = tl } = {}) {
  const from = el._v ?? 0;
  el._v = to;
  if (REDUCED || from === to) { el.textContent = fmt(to); return; }
  const t0 = performance.now();
  cancelAnimationFrame(el._raf);
  const step = t => {
    const k = clamp((t - t0) / dur, 0, 1);
    el.textContent = fmt(lerp(from, to, 1 - Math.pow(1 - k, 3)));
    if (k < 1) el._raf = requestAnimationFrame(step);
  };
  el._raf = requestAnimationFrame(step);
}

/* ==========================================================
   NAVIGATION · presentation controls
   ========================================================== */
const sections = $$('.sec');
const ids = sections.map(s => s.id);
const pad2 = n => String(n).padStart(2, '0');
let cur = -1;
const entered = new Set();
const onEnter = {};

// chapter chips, rail, overview
const chapters = $('#chapters');
const rail = $('#rail');
const ovGrid = $('#ovGrid');
sections.forEach((s, i) => {
  const t = s.dataset.title;
  chapters.insertAdjacentHTML('beforeend', `<button data-idx="${i}"><span class="cn">${pad2(i)}</span><span class="lbl">${t}</span></button>`);
  rail.insertAdjacentHTML('beforeend', `<button data-idx="${i}" aria-label="${t}"><span>${pad2(i)} · ${t}</span></button>`);
  ovGrid.insertAdjacentHTML('beforeend', `<button class="ov-card" data-idx="${i}"><span class="n">${pad2(i)}</span><b>${t}</b><small>${s.dataset.sub || ''}</small>${i < 10 ? `<kbd>${i}</kbd>` : ''}</button>`);
});
$('#totIdx').textContent = pad2(sections.length - 1);

function go(i, smooth = true) {
  i = clamp(i, 0, sections.length - 1);
  window.scrollTo({ top: i === 0 ? 0 : sections[i].offsetTop, behavior: smooth && !REDUCED ? 'smooth' : 'instant' });
}
function goId(id, tab) {
  const i = ids.indexOf(id);
  if (i < 0) return;
  if (tab) setTab(tab);
  closeOverlays();
  go(i);
}
// smart paging: page within tall sections before jumping
function next() {
  const r = sections[cur].getBoundingClientRect();
  if (r.bottom > innerHeight + 40) window.scrollBy({ top: Math.min(innerHeight * .8, r.bottom - innerHeight), behavior: REDUCED ? 'instant' : 'smooth' });
  else go(cur + 1);
}
function prev() {
  const r = sections[cur].getBoundingClientRect();
  if (r.top < -40) go(cur);
  else go(cur - 1);
}

function setCurrent(i) {
  if (i === cur) return;
  cur = i;
  $$('#chapters button').forEach((b, k) => b.classList.toggle('is-on', k === i));
  $$('#rail button').forEach((b, k) => b.classList.toggle('is-on', k === i));
  $$('.ov-card').forEach((b, k) => b.classList.toggle('is-on', k === i));
  const on = $(`#chapters button[data-idx="${i}"]`);
  on && on.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  $('#curIdx').textContent = pad2(i);
  $('#pagerLabel').textContent = sections[i].dataset.title;
  $('#prevBtn').disabled = i === 0;
  $('#nextBtn').disabled = i === sections.length - 1;
  history.replaceState(null, '', '#' + ids[i]);
  const id = ids[i];
  if (!entered.has(id)) { entered.add(id); onEnter[id] && onEnter[id](); }
}

let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    const line = innerHeight * .42;
    let idx = 0;
    sections.forEach((s, k) => { if (s.getBoundingClientRect().top <= line) idx = k; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) idx = sections.length - 1;
    setCurrent(idx);
    const max = document.documentElement.scrollHeight - innerHeight;
    $('#progressBar').style.width = (max > 0 ? scrollY / max * 100 : 0) + '%';
  });
}
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);

document.addEventListener('click', e => {
  const idxBtn = e.target.closest('[data-idx]');
  if (idxBtn && (idxBtn.closest('#chapters') || idxBtn.closest('#rail') || idxBtn.closest('#ovGrid'))) {
    closeOverlays(); go(+idxBtn.dataset.idx); return;
  }
  const g = e.target.closest('[data-goto]');
  if (g) { e.preventDefault(); goId(g.dataset.goto, g.dataset.tab); return; }
  const a = e.target.closest('[data-action="overview"]');
  if (a) { openOverlay('overview'); return; }
  if (e.target.closest('[data-close]') || e.target.classList.contains('overlay')) closeOverlays();
});
$('#prevBtn').onclick = prev;
$('#nextBtn').onclick = next;

// overlays
function openOverlay(id) { closeOverlays(); const o = $('#' + id); o.hidden = false; setTimeout(() => $('button', o)?.focus(), 30); }
function closeOverlays() { $$('.overlay').forEach(o => o.hidden = true); }
const anyOverlay = () => $$('.overlay').some(o => !o.hidden);
$('#btnOverview').onclick = () => $('#overview').hidden ? openOverlay('overview') : closeOverlays();
$('#btnHelp').onclick = () => $('#help').hidden ? openOverlay('help') : closeOverlays();

// presentation mode
let idleT;
function setIdle() {
  document.body.classList.remove('idle');
  clearTimeout(idleT);
  if (document.body.classList.contains('present')) idleT = setTimeout(() => document.body.classList.add('idle'), 2400);
}
function togglePresent(force) {
  const on = force ?? !document.body.classList.contains('present');
  document.body.classList.toggle('present', on);
  document.documentElement.classList.toggle('present', on);
  $('#btnPresent').classList.toggle('is-on', on);
  if (on) {
    document.documentElement.requestFullscreen?.().catch(() => {});
    toast('Sunum modu açık · ← → ile gezin · P ile çıkın');
  } else {
    if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
    document.body.classList.remove('idle');
  }
  setIdle();
}
$('#btnPresent').onclick = () => togglePresent();
document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && document.body.classList.contains('present')) togglePresent(false); });
addEventListener('mousemove', setIdle, { passive: true });

// keyboard
document.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const t = e.target;
  const typing = /^(INPUT|SELECT|TEXTAREA)$/.test(t.tagName) || t.isContentEditable;
  if (e.key === 'Escape') { closeOverlays(); return; }
  if (typing) return;
  setIdle();
  const k = e.key;
  if (k === 'ArrowRight' || k === 'PageDown' || (k === ' ' && t.tagName !== 'BUTTON')) { e.preventDefault(); closeOverlays(); next(); }
  else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); closeOverlays(); prev(); }
  else if (k === 'Home') { e.preventDefault(); go(0); }
  else if (k === 'End') { e.preventDefault(); go(sections.length - 1); }
  else if (k === 'o' || k === 'O') $('#overview').hidden ? openOverlay('overview') : closeOverlays();
  else if (k === 'p' || k === 'P') togglePresent();
  else if (k === '?') $('#help').hidden ? openOverlay('help') : closeOverlays();
  else if (/^[0-9]$/.test(k) && !anyOverlay()) go(+k);
  else if (/^[0-9]$/.test(k)) { closeOverlays(); go(+k); }
});

// reveal on scroll, staggered per section
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target;
    const sib = $$('.reveal', el.closest('.sec'));
    el.style.transitionDelay = (sib.indexOf(el) % 6) * 70 + 'ms';
    el.classList.add('in');
    io.unobserve(el);
  });
}, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
$$('.reveal').forEach(el => io.observe(el));

/* ==========================================================
   00 · HERO — counters + orbit
   ========================================================== */
onEnter.giris = () => {
  $$('[data-count]').forEach((el, i) => setTimeout(() => animNum(el, +el.dataset.count, { dur: 1400, fmt: v => Math.round(v) }), 400 + i * 120));
};

const orbitData = [
  { l: 'İKON',          s: 'İK verileri · DB Link',          i: 'users',   d: 'in',  to: 'ikon' },
  { l: 'Eureko BES',    s: 'Katkı payı ve iptaller',        i: 'shield',  d: 'in',  to: 'bes' },
  { l: 'LDAP',          s: 'Kurumsal kimlik doğrulama',     i: 'key',     d: 'in',  to: 'guvenlik' },
  { l: 'Ödeme',         s: 'Toplu / kişi bazlı aktarım',    i: 'card',    d: 'out', to: 'odeme' },
  { l: 'Muhasebe',      s: 'Otomatik muhasebeleştirme',     i: 'file',    d: 'out', to: 'odeme' },
  { l: 'Kredi sistemi', s: 'Çalışan gelir entegrasyonu',    i: 'bank',    d: 'out', to: 'ozel', tab: 'bordro' },
  { l: 'Bütçe',         s: 'Gerçekleşen bordro verisi',     i: 'chart',   d: 'out', to: 'akislar' },
  { l: 'Mobil',         s: 'Cepten bordro görüntüleme',     i: 'phone',   d: 'out', to: 'akislar' },
  { l: 'Self servis',   s: 'Web üzerinden bordro',          i: 'monitor', d: 'out', to: 'akislar' },
];
(function buildOrbit() {
  const lines = $('#orbitLines'), nodes = $('#orbitNodes');
  const NS = 'http://www.w3.org/2000/svg';
  orbitData.forEach((n, k) => {
    const a = (-90 + k * (360 / orbitData.length)) * Math.PI / 180;
    const x = 50 + 40 * Math.cos(a), y = 50 + 40 * Math.sin(a);
    const x0 = 50 + 16.5 * Math.cos(a), y0 = 50 + 16.5 * Math.sin(a);
    const x1 = 50 + 36 * Math.cos(a), y1 = 50 + 36 * Math.sin(a);
    const line = document.createElementNS(NS, 'line');
    line.setAttribute('x1', x0); line.setAttribute('y1', y0); line.setAttribute('x2', x1); line.setAttribute('y2', y1);
    line.setAttribute('class', 'o-line');
    lines.appendChild(line);
    for (let p = 0; p < 2; p++) {
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('r', '.75');
      c.setAttribute('class', 'o-pk ' + n.d);
      const m = document.createElementNS(NS, 'animateMotion');
      const path = n.d === 'in' ? `M${x1} ${y1} L${x0} ${y0}` : `M${x0} ${y0} L${x1} ${y1}`;
      const dur = 2.6 + (k % 3) * .5;
      m.setAttribute('path', path);
      m.setAttribute('dur', dur + 's');
      m.setAttribute('begin', (k * .37 + p * dur / 2).toFixed(2) + 's');
      m.setAttribute('repeatCount', 'indefinite');
      const o = document.createElementNS(NS, 'animate');
      o.setAttribute('attributeName', 'opacity');
      o.setAttribute('values', '0;1;1;0');
      o.setAttribute('dur', dur + 's');
      o.setAttribute('begin', m.getAttribute('begin'));
      o.setAttribute('repeatCount', 'indefinite');
      c.append(m, o);
      if (!REDUCED) lines.appendChild(c);
    }
    const b = document.createElement('button');
    b.className = 'o-node ' + n.d;
    b.style.left = x + '%'; b.style.top = y + '%';
    b.innerHTML = `<span class="o-ic">${icon(n.i)}</span>${n.l}<span class="o-sub">${n.s}</span>`;
    b.querySelector('.o-ic').innerHTML = `<i data-i="${n.i}">${icon(n.i)}</i>`;
    b.dataset.goto = n.to;
    if (n.tab) b.dataset.tab = n.tab;
    b.addEventListener('mouseenter', () => line.classList.add('hot'));
    b.addEventListener('mouseleave', () => line.classList.remove('hot'));
    b.addEventListener('focus', () => line.classList.add('hot'));
    b.addEventListener('blur', () => line.classList.remove('hot'));
    nodes.appendChild(b);
  });
})();

/* ==========================================================
   01 · KAPSAM — expanding environment cards
   ========================================================== */
$$('.env').forEach(env => {
  const open = () => $$('.env').forEach(e => e.classList.toggle('is-open', e === env));
  env.addEventListener('click', e => { if (!e.target.closest('[data-goto]')) open(); });
  env.addEventListener('keydown', e => { if (e.key === 'Enter') open(); });
});

/* ==========================================================
   02 · İKON — data groups through DB Link
   ========================================================== */
const ikon = [
  { k: 'ozluk', t: 'Özlük', s: 'Sicil, ad soyad, T.C. kimlik', i: 'user',
    f: [['Sicil no', '10•••47'], ['Ad soyad', 'A•••• Y••••'], ['T.C. kimlik no', '•••••••••36'], ['İşe giriş', '03.09.2012']] },
  { k: 'org', t: 'Organizasyon', s: 'İşyeri, bölüm, birim, görev', i: 'network',
    f: [['İşyeri', 'Genel Müdürlük'], ['Bölüm', 'Operasyon'], ['Birim', 'Bordro Hizmetleri'], ['Görev', 'Uzman']] },
  { k: 'ucret', t: 'Ücret', s: 'Net/brüt yapı, 12 ve 16 maaş', i: 'card',
    f: [['Ücret tipi', 'Brüt'], ['Maaş uygulaması', '16 maaş'], ['Aylık ücret', '₺85.000,00'], ['Geçerlilik', '01.12.2026']] },
  { k: 'ek', t: 'Ek gelir ve kesinti', s: 'Dil, tazminat, ikramiye, prim…', i: 'plus',
    f: [['Yabancı dil ödemesi', '₺4.200,00'], ['Kasa tazminatı', '₺3.600,00'], ['Kira yardımı', '₺7.500,00'], ['Aktarım', 'Dönemsel · otomatik']] },
  { k: 'vergi', t: 'Vergi indirimleri', s: 'Entegrasyonla aktarılır', i: 'calc',
    f: [['İndirim türü', 'Vergi indirimi'], ['Tutar', '₺1.100,00'], ['Kaynak', 'İKON entegrasyonu']] },
  { k: 'hesap', t: 'Banka hesap', s: 'Maaş hesabı bilgileri', i: 'bank',
    f: [['IBAN', 'TR•• •••• •••• •••• •••• 4521'], ['Hesap türü', 'Maaş hesabı']] },
  { k: 'adres', t: 'Adres', s: 'İletişim ve adres', i: 'pin',
    f: [['İl / ilçe', 'İstanbul / Beşiktaş'], ['Adres', '•••• Mah. •••• Sok. No: ••']] },
];
const grpWrap = $('#ikonGroups');
ikon.forEach(g => grpWrap.insertAdjacentHTML('beforeend',
  `<button class="grp" data-k="${g.k}" role="tab"><span class="g-ico">${icon(g.i)}</span><span><b>${g.t}</b><small>${g.s}</small></span><span class="g-done">${icon('check')}</span></button>`));
$$('.grp .g-ico svg, .grp .g-done svg').forEach(s => { s.style.cssText = 'width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round'; });

function typeText(el, text, speed = 18) {
  return new Promise(res => {
    if (REDUCED) { el.textContent = text; return res(); }
    let n = 0;
    el.innerHTML = '<span class="caret"></span>';
    const tick = () => {
      n++;
      el.innerHTML = esc(text.slice(0, n)) + (n < text.length ? '<span class="caret"></span>' : '');
      if (n < text.length) setTimeout(tick, speed); else res();
    };
    tick();
  });
}
let ikonRun = 0, ikonBusy = false;
async function runGroup(k) {
  const my = ++ikonRun;
  const g = ikon.find(x => x.k === k);
  $$('.grp').forEach(b => b.classList.toggle('is-on', b.dataset.k === k));
  const pipe = $('#ikonPipe');
  pipe.classList.add('flowing');
  $('#pipeSub').textContent = 'aktarılıyor…';
  $('#recTitle').textContent = g.t + ' · aktarılıyor';
  $('#recFields').innerHTML = '';
  await sleep(950);
  if (my !== ikonRun) return;
  pipe.classList.remove('flowing');
  $('#pipeSub').textContent = g.f.length + ' alan';
  $('#recTitle').textContent = g.t + ' · bordro kaydı';
  const dl = $('#recFields');
  for (const [label, val] of g.f) {
    if (my !== ikonRun) return;
    const row = document.createElement('div');
    row.innerHTML = `<dt>${label}</dt><dd></dd>`;
    dl.appendChild(row);
    await typeText(row.querySelector('dd'), val);
    await sleep(60);
  }
  $(`.grp[data-k="${k}"]`).classList.add('done');
  const log = $('#ikonLog');
  log.insertAdjacentHTML('afterbegin', `<div>${now()} · <b>${g.t.toLocaleUpperCase('tr-TR')}</b> · ${g.f.length} alan aktarıldı</div>`);
  while (log.children.length > 4) log.lastChild.remove();
}
grpWrap.addEventListener('click', e => {
  const b = e.target.closest('.grp');
  if (b && !ikonBusy) runGroup(b.dataset.k);
});
$('#ikonSyncAll').onclick = async () => {
  if (ikonBusy) return;
  ikonBusy = true;
  const btn = $('#ikonSyncAll');
  btn.disabled = true;
  for (const g of ikon) await runGroup(g.k);
  btn.disabled = false;
  ikonBusy = false;
  toast('7 veri grubu İKON’dan bordroya aktarıldı');
};
onEnter.ikon = () => setTimeout(() => { if (!$('.grp.is-on')) runGroup('ozluk'); }, 700);

/* ==========================================================
   03 · EK GELİR — payslip simulator + 12/16 salary
   ========================================================== */
const BASE = 85000;
const items = [
  { g: 'gelir', id: 'dil',   n: 'Yabancı dil ödemesi', a: 4200 },
  { g: 'gelir', id: 'kasa',  n: 'Kasa tazminatı',      a: 3600 },
  { g: 'gelir', id: 'gorev', n: 'Görev tazminatı',     a: 5200 },
  { g: 'gelir', id: 'ikr',   n: 'İkramiye',            a: 42500 },
  { g: 'gelir', id: 'bonus', n: 'Bonus',               a: 12000 },
  { g: 'gelir', id: 'prim',  n: 'Prim',                a: 6500 },
  { g: 'gelir', id: 'kira',  n: 'Kira yardımı',        a: 7500 },
  { g: 'gelir', id: 'yak',   n: 'Yakacak yardımı',     a: 2400 },
  { g: 'kes',   id: 'bes',   n: 'BES katkı payı',      a: 1500 },
  { g: 'kes',   id: 'ozk',   n: 'Özel kesinti',        a: 2000 },
  { g: 'ind',   id: 'vi',    n: 'Vergi indirimi',      a: 1100 },
];
const groupsMeta = [
  { g: 'gelir', t: 'Ek gelirler', cls: '', c: 'var(--g)' },
  { g: 'kes',   t: 'Kesintiler',  cls: 'neg', c: 'var(--red)' },
  { g: 'ind',   t: 'Vergi indirimleri', cls: 'tax', c: 'var(--blue)' },
];
const on = new Set();
const ig = $('#itemGroups');
groupsMeta.forEach(m => {
  const list = items.filter(x => x.g === m.g).map(x =>
    `<button class="it ${m.cls}" data-id="${x.id}" aria-pressed="false"><span class="sw"></span><span class="nm">${x.n}</span><span class="am">${tl(x.a)}</span></button>`).join('');
  ig.insertAdjacentHTML('beforeend', `<div><div class="ig-title"><span class="lg" style="background:${m.c}"></span>${m.t}</div><div class="ig-list">${list}</div></div>`);
});
const slipRows = $('#slipRows');
slipRows.innerHTML = `<div class="srow base"><span>Temel ücret</span><b>${tl(BASE)}</b></div>` +
  items.map(x => `<div class="srow ${x.g === 'kes' ? 'neg' : x.g === 'ind' ? 'tax' : ''}" data-row="${x.id}"><span>${x.n}</span><b>${x.g === 'kes' ? '−' : '+'}${tl(x.a)}</b></div>`).join('');

function recalc() {
  const sum = g => items.filter(x => x.g === g && on.has(x.id)).reduce((s, x) => s + x.a, 0);
  const brut = BASE + sum('gelir');
  const yasal = Math.round(brut * .3);
  const ozel = sum('kes');
  const ind = sum('ind');
  const net = brut - yasal - ozel + ind;
  animNum($('#sBrut'), brut);
  animNum($('#sYasal'), yasal, { fmt: v => '−' + tl(v) });
  animNum($('#sOzel'), ozel, { fmt: v => (v ? '−' : '') + tl(v) });
  animNum($('#sInd'), ind, { fmt: v => (v ? '+' : '') + tl(v) });
  animNum($('#sNet'), net, { dur: 900 });
  const n = $('.slip-net'); n.classList.remove('bump'); void n.offsetWidth; n.classList.add('bump');
}
function setItem(id, state) {
  state ? on.add(id) : on.delete(id);
  const b = $(`.it[data-id="${id}"]`);
  b.classList.toggle('is-on', state);
  b.setAttribute('aria-pressed', state);
  $(`.srow[data-row="${id}"]`).classList.toggle('show', state);
}
ig.addEventListener('click', e => {
  const b = e.target.closest('.it');
  if (!b) return;
  setItem(b.dataset.id, !on.has(b.dataset.id));
  recalc();
});
let importing = false;
$('#autoImport').onclick = async () => {
  if (importing) return;
  importing = true;
  items.forEach(x => setItem(x.id, false));
  recalc();
  await sleep(350);
  for (const x of items) {
    setItem(x.id, true);
    const b = $(`.it[data-id="${x.id}"]`);
    b.classList.remove('fly'); void b.offsetWidth; b.classList.add('fly');
    recalc();
    await sleep(170);
  }
  importing = false;
  toast('Dönem kalemleri İKON’dan otomatik aktarıldı');
};
recalc();
onEnter.ekgelir = () => setTimeout(() => { if (!on.size) $('#autoImport').click(); }, 800);

// 12 / 16 maaş
const MONTHS = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
const EXTRA = [2, 5, 8, 11];
$('#months').innerHTML = MONTHS.map((m, i) => `<div class="mo" data-m="${i}"><div class="mo-bar"><div class="mo-base"></div><div class="mo-extra"></div></div><span>${m}</span></div>`).join('');
function setMaas(n) {
  $$('#maasSeg button').forEach(b => b.classList.toggle('is-on', +b.dataset.maas === n));
  $$('.mo').forEach((m, i) => {
    setTimeout(() => m.classList.toggle('has-extra', n === 16 && EXTRA.includes(i)), i * 40);
  });
  animNum($('#annual'), BASE * n, { dur: 900 });
}
$('#maasSeg').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setMaas(+b.dataset.maas); });
setMaas(12);

/* ==========================================================
   04 · BES — sequence diagram
   ========================================================== */
const C = [100 / 6, 50, 500 / 6];
const scenarios = {
  guncelle: { start: { st: ['Aktif', 'ok'], amt: '₺1.500', line: 'BES kesintisi' },
    msgs: [{ f: 0, t: 1, l: 'Katkı payı güncellendi: ₺1.500 → ₺2.250' }, { f: 1, t: 2, l: 'Çalışan bazlı tutar aktarıldı' }, { f: 2, t: 2, l: 'Hesap pusulasına yansıtıldı ✓' }],
    end: { st: ['Aktif', 'ok'], amt: '₺2.250', line: 'BES kesintisi · güncel' } },
  iptal: { start: { st: ['Aktif', 'ok'], amt: '₺2.250', line: 'BES kesintisi' },
    msgs: [{ f: 0, t: 1, l: 'Sözleşme iptal bildirimi', red: 1 }, { f: 1, t: 2, l: 'Kesinti durdurma talebi', red: 1 }, { f: 2, t: 2, l: 'BES kesintisi kaldırıldı ✓' }],
    end: { st: ['İptal edildi', 'bad'], amt: '₺0', line: 'Kesinti yok' } },
  yeni: { start: { st: ['Kayıt yok', 'idle'], amt: '—', line: '—' },
    msgs: [{ f: 0, t: 1, l: 'Yeni katılım: aylık ₺1.500' }, { f: 1, t: 2, l: 'Yeni kesinti kalemi oluşturuldu' }, { f: 2, t: 2, l: 'İlk dönem kesintisi planlandı ✓' }],
    end: { st: ['Aktif', 'ok'], amt: '₺1.500', line: 'BES kesintisi · yeni' } },
};
let besSc = 'guncelle', besRun = 0;
function besCard(s, flash) {
  $('#besStatus').innerHTML = `<span class="pill ${s.st[1]}">${s.st[0]}</span>`;
  $('#besAmt').textContent = s.amt;
  $('#besLine').textContent = s.line;
  if (flash) { const kv = $('#besKv'); kv.classList.remove('flash'); void kv.offsetWidth; kv.classList.add('flash'); }
}
function besReset() {
  besRun++;
  $('#seqMsgs').innerHTML = '<p class="seq-empty">Senaryoyu oynatın; mesajlar burada akacak.</p>';
  besCard(scenarios[besSc].start);
  $('#besSync').textContent = '—';
}
async function besPlay() {
  const my = ++besRun;
  const sc = scenarios[besSc];
  const box = $('#seqMsgs');
  box.innerHTML = '';
  besCard(sc.start);
  const btn = $('#besPlay');
  btn.disabled = true;
  for (const m of sc.msgs) {
    if (my !== besRun) break;
    const el = document.createElement('div');
    const self = m.f === m.t;
    el.className = 'msg' + (self ? ' self' : '') + (m.f > m.t ? ' rev' : '') + (m.red ? ' red' : '');
    if (self) {
      el.innerHTML = `<span class="loop" style="left:${C[m.f]}%"></span><span class="label" style="left:${C[m.f]}%">${m.l}</span>`;
    } else {
      const a = Math.min(C[m.f], C[m.t]), w = Math.abs(C[m.t] - C[m.f]);
      el.innerHTML = `<span class="arrow" style="left:${a}%;width:${w}%"></span><span class="label" style="left:${a + w / 2}%">${m.l}</span><span class="packet"></span>`;
    }
    box.appendChild(el);
    await sleep(40);
    el.classList.add('go');
    const pk = $('.packet', el);
    if (pk && !REDUCED) pk.animate([{ left: `calc(${C[m.f]}% - 6px)`, opacity: 0 }, { opacity: 1, offset: .2 }, { left: `calc(${C[m.t]}% - 6px)`, opacity: 0 }], { duration: 900, easing: 'cubic-bezier(.65,0,.35,1)' });
    await sleep(1150);
  }
  if (my === besRun) {
    besCard(sc.end, true);
    $('#besSync').textContent = now();
  }
  btn.disabled = false;
}
$('#besSeg').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  $$('#besSeg button').forEach(x => x.classList.toggle('is-on', x === b));
  besSc = b.dataset.sc;
  besReset();
  $('#besPlay').disabled = false;
  besPlay();
});
$('#besPlay').onclick = besPlay;
besReset();
onEnter.bes = () => setTimeout(besPlay, 700);

/* ==========================================================
   05 · ÖDEME — pipeline, payments, ledger
   ========================================================== */
const emps = [
  ['AY', 'A•••• Y••••', 62450, '4521'], ['MK', 'M•••• K••••', 58120, '0937'], ['SD', 'S•••• D••••', 71300, '1186'],
  ['EB', 'E•••• B••••', 49870, '7702'], ['ZÇ', 'Z•••• Ç••••', 83640, '3358'], ['HT', 'H•••• T••••', 55210, '6014'],
  ['NÖ', 'N•••• Ö••••', 66980, '2479'], ['BA', 'B•••• A••••', 60150, '8843'],
];
let payMode = 'toplu', payBusy = false, paid = new Set(), ledgerB = 0, ledgerA = 0;
const payBody = $('#payTable tbody');
function payRender() {
  payBody.innerHTML = emps.map((e, i) => `<tr data-i="${i}"><td class="name"><span class="avatar">${e[0]}</span>${e[1]}</td><td class="mono">TR•• •••• ${e[3]}</td><td class="r mono amt">—</td><td class="st"><span class="pill idle">Bekliyor</span></td></tr>`).join('');
}
function stepTo(n, doneAll) {
  $$('#stepper li').forEach((li, i) => {
    li.classList.toggle('done', doneAll ? true : i < n);
    li.classList.toggle('active', !doneAll && i === n);
  });
}
function ledgerAdd(side, acc, sub, amt) {
  const L = $('#ledger');
  $('.ledger-empty', L)?.remove();
  L.insertAdjacentHTML('beforeend', `<div class="lrow"><span class="side ${side === 'B' ? 'b' : 'a'}">${side === 'B' ? 'BORÇ' : 'ALACAK'}</span><span class="acc">${acc}<small>${sub}</small></span><b>${tl(amt)}</b></div>`);
  L.scrollTop = L.scrollHeight;
  if (side === 'B') ledgerB += amt; else ledgerA += amt;
  animNum($('#lgB'), ledgerB); animNum($('#lgA'), ledgerA);
  $('#ledgerFoot').classList.toggle('balanced', Math.round(ledgerB) === Math.round(ledgerA) && ledgerB > 0);
}
function payReset() {
  payBusy = false; paid = new Set(); ledgerB = 0; ledgerA = 0;
  payRender(); stepTo(-1);
  $('#ledger').innerHTML = '<p class="ledger-empty">Ödeme sonrası kayıtlar burada oluşur.</p>';
  $('#lgB')._v = 0; $('#lgA')._v = 0; $('#lgB').textContent = '₺0'; $('#lgA').textContent = '₺0';
  $('#ledgerFoot').classList.remove('balanced');
  $('#batchFill').style.width = '0';
  $('#batchTxt').textContent = 'Ödeme talimatı bekleniyor';
  $('#payRun').disabled = false;
  $$('#payMode button').forEach(b => b.disabled = false);
}
const setSt = (i, html) => { $(`tr[data-i="${i}"] .st`, payBody).innerHTML = html; };
async function payRunFn() {
  if (payBusy) return;
  payReset();
  payBusy = true;
  $('#payRun').disabled = true;
  $$('#payMode button').forEach(b => b.disabled = true);
  // 0 hesaplama
  stepTo(0);
  for (let i = 0; i < emps.length; i++) {
    const cell = $(`tr[data-i="${i}"] .amt`, payBody);
    animNum(cell, emps[i][2], { dur: 500 });
    setSt(i, '<span class="pill info">Hesaplandı</span>');
    await sleep(110);
  }
  await sleep(350);
  // 1 kontrol
  stepTo(1);
  for (let i = 0; i < emps.length; i++) { setSt(i, '<span class="pill ok">Kontrol ✓</span>'); await sleep(90); }
  await sleep(350);
  // 2 onay
  stepTo(2);
  $('#batchTxt').textContent = 'Çift onay bekleniyor…';
  await sleep(800);
  emps.forEach((_, i) => setSt(i, '<span class="pill ok">Onaylandı</span>'));
  toast('Ödeme listesi çift onayla onaylandı');
  await sleep(500);
  // 3 ödeme
  stepTo(3);
  const total = emps.reduce((s, e) => s + e[2], 0);
  if (payMode === 'toplu') {
    for (let i = 0; i < emps.length; i++) {
      setSt(i, '<span class="pill ok">Aktarıldı ✓</span>');
      $(`tr[data-i="${i}"]`, payBody).classList.add('hl');
      $('#batchFill').style.width = ((i + 1) / emps.length * 100) + '%';
      $('#batchTxt').textContent = `Toplu ödeme talimatı · ${i + 1}/${emps.length}`;
      await sleep(160);
    }
    await sleep(300);
    stepTo(4);
    const brut = Math.round(total / .7);
    ledgerAdd('B', 'Personel ücret giderleri', 'Dönem: Aralık 2026 · toplu', brut);
    await sleep(380);
    ledgerAdd('A', 'Personel maaş hesapları', `${emps.length} çalışan · net ödeme`, total);
    await sleep(380);
    ledgerAdd('A', 'Ödenecek vergi ve yasal kesintiler', 'Otomatik ayrıştırma', brut - total);
    await sleep(300);
    stepTo(5, true);
    $('#batchTxt').textContent = `Tamamlandı · ${tl(total)} aktarıldı`;
    toast('Ödeme ve muhasebeleştirme otomatik tamamlandı');
    payBusy = false;
    $('#payRun').disabled = false;
    $$('#payMode button').forEach(b => b.disabled = false);
  } else {
    $('#batchTxt').textContent = 'Kişi bazlı ödeme · bir çalışana “Öde” deyin';
    emps.forEach((_, i) => setSt(i, `<button class="paybtn" data-pay="${i}">Öde</button>`));
  }
}
payBody.addEventListener('click', async e => {
  const b = e.target.closest('[data-pay]');
  if (!b) return;
  const i = +b.dataset.pay;
  if (paid.has(i)) return;
  paid.add(i);
  setSt(i, '<span class="pill ok">Aktarıldı ✓</span>');
  $(`tr[data-i="${i}"]`, payBody).classList.add('hl');
  $('#batchFill').style.width = (paid.size / emps.length * 100) + '%';
  $('#batchTxt').textContent = `Kişi bazlı ödeme · ${paid.size}/${emps.length}`;
  stepTo(4);
  ledgerAdd('B', 'Personel ücret gideri', `${emps[i][1]} · kişi bazlı`, emps[i][2]);
  await sleep(200);
  ledgerAdd('A', 'Personel maaş hesabı', `IBAN •••• ${emps[i][3]}`, emps[i][2]);
  if (paid.size === emps.length) {
    stepTo(5, true);
    $('#batchTxt').textContent = 'Tüm kişi bazlı ödemeler tamamlandı';
    payBusy = false;
    $('#payRun').disabled = false;
    $$('#payMode button').forEach(x => x.disabled = false);
  }
});
$('#payMode').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || b.disabled) return;
  $$('#payMode button').forEach(x => x.classList.toggle('is-on', x === b));
  payMode = b.dataset.mode;
  payReset();
});
$('#payRun').onclick = payRunFn;
$('#payReset').onclick = payReset;
payReset();

/* ==========================================================
   06 · GÜVENLİK — pillars + console demos
   ========================================================== */
const consoleTitles = { ldap: 'ldap://kurumsal-dizin', log: 'audit_log · canlı akış', enc: 'db://bordro · şifreli kolonlar', dual: 'workflow://cift-onay' };
let pillar = 'ldap';
$('#pillars').addEventListener('click', e => {
  const b = e.target.closest('.pillar'); if (!b) return;
  pillar = b.dataset.p;
  $$('.pillar').forEach(x => x.classList.toggle('is-on', x === b));
  $$('.cpanel').forEach(p => p.classList.toggle('is-on', p.dataset.cp === pillar));
  $('#consoleTitle').textContent = consoleTitles[pillar];
  if (pillar === 'dual') dualPlay();
});

// LDAP
let ldapBusy = false;
$('#ldapGo').onclick = async () => {
  if (ldapBusy) return;
  ldapBusy = true;
  const btn = $('#ldapGo');
  const steps = $$('#ldapSteps li');
  steps.forEach(s => s.className = '');
  btn.textContent = 'Doğrulanıyor…';
  for (const s of steps) { s.className = 'run'; await sleep(650); s.className = 'ok'; }
  btn.textContent = 'Oturum açıldı ✓ · tekrar dene';
  auditAdd('GÜNCELLEME', 'Oturum açıldı · LDAP doğrulaması', 'bordro.uzmani');
  ldapBusy = false;
};

// Audit log
const auditTxt = {
  'EKLEME': ['Ek gelir kalemi eklendi · Yabancı dil', 'Yeni çalışan kaydı · Sicil 10•••91', 'Kesinti tanımı eklendi · Avans'],
  'GÜNCELLEME': ['Asgari ücret parametresi güncellendi', 'Kıdem tavanı güncellendi', 'Banka hesap bilgisi · Sicil 10•••47'],
  'SİLME': ['Hatalı kesinti satırı silindi', 'Mükerrer ek gelir kaydı silindi'],
};
const users = ['bordro.uzmani', 'bordro.yonetici', 'ik.entegrasyon'];
const pick = a => a[Math.floor(Math.random() * a.length)];
function auditAdd(type, text, user) {
  const A = $('#audit');
  A.insertAdjacentHTML('afterbegin', `<div class="arow"><span class="t">${now()}</span><span class="k ${type}">${type}</span><span class="d">${text || pick(auditTxt[type])}</span><span class="u">${user || pick(users)}</span></div>`);
  while (A.children.length > 9) A.lastChild.remove();
}
['EKLEME', 'GÜNCELLEME', 'EKLEME', 'SİLME', 'GÜNCELLEME'].forEach(t => auditAdd(t));
$$('[data-log]').forEach(b => b.onclick = () => auditAdd(b.dataset.log));
setInterval(() => {
  if (pillar === 'log' && ids[cur] === 'guvenlik' && !document.hidden) auditAdd(pick(['EKLEME', 'GÜNCELLEME', 'GÜNCELLEME', 'SİLME']));
}, 2800);

// Encryption
const encRec = [['Sicil no', '1045•47'], ['Ad soyad', 'Ayşe Y.'], ['T.C. kimlik no', '•••••••••36'], ['IBAN', 'TR•• •••• •••• 4521'], ['Net ücret', '₺62.450,00'], ['Dönem', 'Aralık 2026']];
const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
const rnd = n => Array.from({ length: n }, () => B64[Math.floor(Math.random() * 64)]).join('');
const cipher = encRec.map(([, v]) => rnd(24 + (v.length % 3) * 8) + '==');
$('#encRec').innerHTML = encRec.map(([k], i) => `<div><dt>${k}</dt><dd data-e="${i}"></dd></div>`).join('');
let encView = 'db';
function scramble(el, target, dur = 520) {
  if (REDUCED) { el.textContent = target; return; }
  const t0 = performance.now();
  const step = t => {
    const k = clamp((t - t0) / dur, 0, 1);
    const n = Math.floor(target.length * k);
    el.textContent = target.slice(0, n) + rnd(Math.max(0, Math.min(target.length - n, 26)));
    if (k < 1) requestAnimationFrame(step); else el.textContent = target;
  };
  requestAnimationFrame(step);
}
function encRender(anim) {
  $('#encRec').classList.toggle('cipher', encView === 'db');
  $$('#encRec dd').forEach((dd, i) => {
    const target = encView === 'db' ? cipher[i] : encRec[i][1];
    anim ? setTimeout(() => scramble(dd, target), i * 60) : (dd.textContent = target);
  });
}
$('#encSeg').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  $$('#encSeg button').forEach(x => x.classList.toggle('is-on', x === b));
  encView = b.dataset.v;
  encRender(true);
});
encRender(false);

// Dual approval
let dualRun = 0;
async function dualPlay() {
  const my = ++dualRun;
  const st = $$('.dual-step'), ln = $$('.dual-line');
  st.forEach(s => s.classList.remove('on')); ln.forEach(l => l.classList.remove('on'));
  await sleep(250);
  for (let i = 0; i < 3; i++) {
    if (my !== dualRun) return;
    st[i].classList.add('on');
    if (ln[i]) { await sleep(550); if (my !== dualRun) return; ln[i].classList.add('on'); await sleep(650); }
  }
}
$('#dualGo').onclick = dualPlay;

/* ==========================================================
   07 · ÖZEL GELİŞTİRMELER
   ========================================================== */
function inkTo(btn) {
  if (!btn || !btn.offsetWidth) return;
  const ink = $('.tab-ink', btn.parentElement);
  ink.style.left = btn.offsetLeft + 'px';
  ink.style.width = btn.offsetWidth + 'px';
}
const tabHooks = {};
function setTab(name) {
  const btn = $(`.tab[data-tab="${name}"]`);
  if (!btn) return;
  const bar = btn.parentElement, root = bar.parentElement;
  $$('.tab', bar).forEach(t => { t.classList.toggle('is-on', t === btn); t.setAttribute('aria-selected', t === btn); });
  $$(':scope > .tabpanel', root).forEach(p => {
    const show = p.dataset.panel === name;
    p.classList.toggle('is-on', show);
    p.classList.remove('entering');
    if (show) { void p.offsetWidth; p.classList.add('entering'); $$('.reveal', p).forEach(r => r.classList.add('in')); }
  });
  inkTo(btn);
  tabHooks[name] && tabHooks[name]();
}
$$('.tabs').forEach(bar => bar.addEventListener('click', e => { const b = e.target.closest('.tab'); if (b) setTab(b.dataset.tab); }));
const inkAll = () => $$('.tab.is-on').forEach(inkTo);
addEventListener('resize', inkAll);
document.fonts?.ready.then(inkAll);
setTab('tanim');

/* --- Tanımlama: maker / checker --- */
const params = [
  { id: 'asgari',  n: 'Asgari ücret',             s: 'Brüt aylık',                   v: 30000 },
  { id: 'taban',   n: 'SGK taban',                s: 'Prime esas kazanç alt sınırı', v: 30000 },
  { id: 'tavan',   n: 'SGK tavan',                s: 'Prime esas kazanç üst sınırı', v: 225000 },
  { id: 'dilim',   n: 'Vergi dilimi · 1. dilim',   s: 'Yıllık üst sınır',             v: 190000 },
  { id: 'kidem',   n: 'Kıdem tavanı',             s: 'Dönemsel tavan',               v: 53000 },
  { id: 'ozel',    n: 'Özel ek gelir · EK-014',   s: 'Yabancı dil ödemesi',          v: 4200 },
].map(p => ({ ...p, status: 'live', pend: null, edit: false }));
let role = 'maker';
const pTbody = $('#paramTbl tbody');
function plog(cls, txt, who) {
  const L = $('#paramLog');
  $('.empty', L)?.remove();
  L.insertAdjacentHTML('afterbegin', `<li class="${cls}">${txt}<small>${now()} · ${who}</small></li>`);
}
function pRender(flashId) {
  pTbody.innerHTML = params.map(p => {
    let val = `<span class="val">${tl(p.v)}</span>`;
    let st = '<span class="pill ok">Yürürlükte</span>';
    let act = '';
    if (p.status === 'pending') {
      val = `<span class="val"><span class="old">${tl(p.v)}</span><span class="new">${tl(p.pend)}</span></span>`;
      st = '<span class="pill warn">Onay bekliyor · 1/2</span>';
    }
    if (p.edit) {
      val = `<input type="text" inputmode="numeric" value="${nf.format(p.v)}" data-in="${p.id}" aria-label="${p.n} yeni değer">`;
      act = `<span class="act"><button data-a="cancel" data-p="${p.id}">Vazgeç</button><button class="pri" data-a="send" data-p="${p.id}">Onaya gönder</button></span>`;
    } else if (role === 'maker') {
      act = p.status === 'pending'
        ? `<span class="act"><button disabled title="Kendi talebinizi onaylayamazsınız">Onaylayanda</button></span>`
        : `<span class="act"><button data-a="edit" data-p="${p.id}">Güncelle</button></span>`;
    } else {
      act = p.status === 'pending'
        ? `<span class="act"><button class="red" data-a="reject" data-p="${p.id}">Reddet</button><button class="pri" data-a="approve" data-p="${p.id}">Onayla</button></span>`
        : `<span class="act"><button disabled>Salt okunur</button></span>`;
    }
    return `<tr data-row="${p.id}" class="${p.id === flashId ? 'just' : ''}"><td class="pname"><b>${p.n}</b><small>${p.s}</small></td><td class="r">${val}</td><td>${st}</td><td class="r">${act}</td></tr>`;
  }).join('');
  const inp = $('input[data-in]', pTbody);
  if (inp) { inp.focus(); inp.select(); }
}
function pSend(id) {
  const p = params.find(x => x.id === id);
  const inp = $(`input[data-in="${id}"]`, pTbody);
  const v = parseInt((inp?.value || '').replace(/\D/g, ''), 10);
  if (!v || v === p.v) { toast('Mevcut değerden farklı geçerli bir tutar girin'); inp?.focus(); return; }
  p.edit = false; p.status = 'pending'; p.pend = v;
  plog('warn', `Güncelleme talebi · ${p.n}: ${tl(p.v)} → ${tl(v)}`, 'bordro.uzmani (hazırlayan)');
  auditAdd('GÜNCELLEME', `Onaya gönderildi · ${p.n}`, 'bordro.uzmani');
  pRender();
  toast('Onaya gönderildi — şimdi oturumu “Onaylayan” olarak değiştirin');
}
pTbody.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b) return;
  const p = params.find(x => x.id === b.dataset.p);
  const a = b.dataset.a;
  if (a === 'edit') { params.forEach(x => x.edit = false); p.edit = true; pRender(); }
  else if (a === 'cancel') { p.edit = false; pRender(); }
  else if (a === 'send') pSend(p.id);
  else if (a === 'approve') {
    plog('ok', `Onaylandı ve yürürlüğe alındı · ${p.n}: ${tl(p.pend)}`, 'bordro.yonetici (onaylayan)');
    auditAdd('GÜNCELLEME', `Parametre yürürlüğe alındı · ${p.n}`, 'bordro.yonetici');
    p.v = p.pend; p.pend = null; p.status = 'live';
    pRender(p.id);
    toast('Çift onay tamamlandı · değişiklik loglandı');
  } else if (a === 'reject') {
    plog('bad', `Reddedildi · ${p.n}: ${tl(p.pend)}`, 'bordro.yonetici (onaylayan)');
    p.pend = null; p.status = 'live';
    pRender(p.id);
  }
});
pTbody.addEventListener('keydown', e => {
  const inp = e.target.closest('input[data-in]'); if (!inp) return;
  if (e.key === 'Enter') pSend(inp.dataset.in);
  if (e.key === 'Escape') { params.find(x => x.id === inp.dataset.in).edit = false; pRender(); }
});
const roleHints = {
  maker: 'Hazırlayan olarak bir parametreyi güncelleyin ve onaya gönderin. Ardından oturumu “Onaylayan” olarak değiştirin.',
  checker: 'Onaylayan olarak bekleyen talepleri onaylayın veya reddedin. Hazırlayan kendi talebini onaylayamaz.',
};
$('#roleSeg').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  $$('#roleSeg button').forEach(x => x.classList.toggle('is-on', x === b));
  role = b.dataset.role;
  params.forEach(x => x.edit = false);
  $('#roleHint').textContent = roleHints[role];
  plog('', `Oturum değişti · ${role === 'maker' ? 'Hazırlayan' : 'Onaylayan'} (LDAP)`, role === 'maker' ? 'bordro.uzmani' : 'bordro.yonetici');
  pRender();
});
pRender();

/* --- Bordro: flexible fields --- */
$('#extraAdd').onclick = () => {
  const sel = $('#extraSel');
  if (!sel.value) return;
  const [k, v] = sel.value.split('|');
  $('#extraFields').insertAdjacentHTML('beforeend', `<div class="new-field"><dt>${k}</dt><dd>${v}</dd></div>`);
  sel.selectedOptions[0].remove();
  if (!sel.options.length) { sel.disabled = true; $('#extraAdd').disabled = true; sel.insertAdjacentHTML('beforeend', '<option>Tüm alanlar eklendi</option>'); }
  toast(`“${k}” alanı çalışan kartına eklendi`);
};

/* --- Bordro: credit income --- */
$('#crGo').onclick = async () => {
  const c = $('#credit'), sp = $('.spark'), btn = $('#crGo');
  btn.disabled = true;
  c.classList.remove('run'); void c.offsetWidth; c.classList.add('run');
  sp.classList.remove('on'); $('#crOk').hidden = true; $('#crAmt').textContent = 'sorgulanıyor…';
  const vals = [58200, 59100, 60400, 61800, 62450, 63100];
  const mn = Math.min(...vals) - 1500, mx = Math.max(...vals) + 1000;
  $('#crSpark').setAttribute('points', vals.map((v, i) => `${(i / (vals.length - 1) * 196 + 2).toFixed(1)},${(54 - (v - mn) / (mx - mn) * 50).toFixed(1)}`).join(' '));
  await sleep(1900);
  sp.classList.add('on');
  const last3 = vals.slice(-3);
  $('#crAmt')._v = 0;
  animNum($('#crAmt'), last3.reduce((a, b) => a + b, 0) / 3, { dur: 900 });
  $('#crOk').hidden = false;
  btn.disabled = false;
  btn.textContent = 'Tekrar sorgula';
};

/* --- Bordro: exit calculation --- */
$('#exitGo').onclick = async () => {
  const reason = $('#exitReason').value;
  const out = $('#exitOut');
  const btn = $('#exitGo');
  btn.disabled = true;
  out.innerHTML = '<p class="muted" style="font-size:13px">Hesaplanıyor…</p>';
  await sleep(700);
  const kidem = reason === 'İstifa' ? null : 53000 * 14;
  const rows = [
    ['Son ay ücreti (kıst)', tl(85000 * 31 / 31)],
    ['Kullanılmayan izin ücreti', tl(85000 / 30 * 12)],
    ['Kıdem tazminatı', kidem ? tl(kidem) + ' · tavan uygulandı' : 'Hak edilmedi'],
    ['İhbar tazminatı', reason === 'Karşılıklı anlaşma' ? tl(85000 * 2) : '—'],
  ];
  out.innerHTML = `<dl class="kv tight">${rows.map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl><div class="forms"></div>`;
  const forms = ['İbraname', 'Çalışma belgesi', 'Çıkış hesap pusulası', 'Ayrılış bildirimi'];
  const f = $('.forms', out);
  for (const n of forms) { f.insertAdjacentHTML('beforeend', `<span class="form-chip">${icon('file')}${n}.pdf</span>`); await sleep(160); }
  $$('.form-chip svg', f).forEach(s => s.style.cssText = 'width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2');
  btn.disabled = false;
  btn.textContent = 'Yeniden hesapla';
  toast(`${forms.length} form çalışan bazında otomatik üretildi (temsili)`);
};

/* --- Bordro: Excel import --- */
const xlRows = [
  ['10•••47', 'Var', 'Yok', '2421.07', '5510', true],
  ['10•••82', 'Yok', 'Var', '3312.02', '5510', true],
  ['10•••15', 'Var', 'Var', '', '5434', false],
  ['10•••91', 'Var', 'Yok', '2411.05', '5434', true],
  ['10•••33', 'Yok', 'Yok', '4110.01', '5510', true],
];
async function xlLoad() {
  const d = $('#drop');
  if (d.classList.contains('loaded')) return;
  d.classList.add('loaded');
  d.innerHTML = `${icon('table')}<span><b>tahakkuk_alanlari.xlsx</b> · 5 satır okundu</span>`;
  $('svg', d).style.cssText = 'width:24px;height:24px;fill:none;stroke:var(--g);stroke-width:1.8';
  $('#xlPrev').hidden = false;
  const body = $('#xlBody');
  body.innerHTML = '';
  for (const r of xlRows) {
    body.insertAdjacentHTML('beforeend', `<tr><td class="mono">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td class="mono">${r[3] || '<span class="xbad">eksik</span>'}</td><td class="mono">${r[4]}</td><td>${r[5] ? '<span class="vchk">✓</span>' : '<span class="xbad">✕</span>'}</td></tr>`);
    await sleep(170);
  }
  const ok = xlRows.filter(r => r[5]).length;
  $('#xlStat').innerHTML = `<span class="vchk">${ok} geçerli</span> · <span class="xbad">${xlRows.length - ok} hatalı</span>`;
  $('#xlCommit').disabled = false;
}
$('#drop').onclick = xlLoad;
['dragenter', 'dragover'].forEach(ev => $('#drop').addEventListener(ev, e => { e.preventDefault(); $('#drop').classList.add('over'); }));
['dragleave', 'drop'].forEach(ev => $('#drop').addEventListener(ev, e => { e.preventDefault(); $('#drop').classList.remove('over'); if (ev === 'drop') xlLoad(); }));
$('#xlCommit').onclick = () => {
  const ok = xlRows.filter(r => r[5]).length;
  $('#xlCommit').disabled = true;
  $('#xlCommit').textContent = 'Aktarıldı ✓';
  toast(`${ok} satır tahakkuka aktarıldı · ${xlRows.length - ok} satır hata raporunda`);
  auditAdd('EKLEME', `Excel toplu aktarım · ${ok} satır`, 'bordro.uzmani');
};

/* --- Raporlama: batch SQL → one workbook --- */
const queries = [
  { id: 'neg', n: 'Negatif net ücret kontrolü', sheet: 'Negatif_Net',
    sql: 'SELECT sicil, ad_soyad, net_ucret\n  FROM bordro_sonuc\n WHERE donem = :donem\n   AND net_ucret < 0;',
    cols: ['Sicil', 'Ad soyad', 'Net ücret'], rows: [] },
  { id: 'tavan', n: 'SGK tavan aşım kontrolü', sheet: 'SGK_Tavan',
    sql: 'SELECT b.sicil, b.ad_soyad, b.pek, p.sgk_tavan\n  FROM bordro_sonuc b\n  JOIN parametre p ON p.donem = b.donem\n WHERE b.donem = :donem\n   AND b.pek > p.sgk_tavan;',
    cols: ['Sicil', 'Ad soyad', 'PEK', 'Tavan'], rows: [['10•••12', 'K•••• A••••', '₺241.300', '₺225.000'], ['10•••58', 'T•••• E••••', '₺233.900', '₺225.000'], ['10•••04', 'F•••• S••••', '₺229.150', '₺225.000']] },
  { id: 'iban', n: 'Eksik / hatalı IBAN kontrolü', sheet: 'IBAN',
    sql: "SELECT sicil, ad_soyad, iban\n  FROM calisan_hesap\n WHERE iban IS NULL\n    OR LENGTH(iban) <> 26;",
    cols: ['Sicil', 'Ad soyad', 'IBAN', 'Hata'], rows: [['10•••77', 'G•••• Y••••', '—', 'IBAN yok'], ['10•••26', 'O•••• K••••', 'TR12 0006 2…', 'Uzunluk']] },
  { id: 'muk', n: 'Mükerrer ödeme kontrolü', sheet: 'Mukerrer',
    sql: 'SELECT sicil, odeme_turu, COUNT(*)\n  FROM odeme\n WHERE donem = :donem\n GROUP BY sicil, odeme_turu\nHAVING COUNT(*) > 1;',
    cols: ['Sicil', 'Ödeme türü', 'Adet'], rows: [] },
  { id: 'fark', n: 'Önceki döneme göre %20+ fark', sheet: 'Donem_Fark',
    sql: "SELECT a.sicil, b.net AS onceki, a.net AS bu_donem\n  FROM bordro_sonuc a\n  JOIN bordro_sonuc b ON b.sicil = a.sicil\n   AND b.donem = :onceki\n WHERE a.donem = :donem\n   AND ABS(a.net - b.net) / b.net > 0.20;",
    cols: ['Sicil', 'Ad soyad', 'Önceki net', 'Bu dönem', 'Fark'], rows: [['10•••82', 'M•••• K••••', '₺44.300', '₺58.120', '%31,2'], ['10•••15', 'S•••• D••••', '₺55.900', '₺71.300', '%27,5'], ['10•••63', 'R•••• U••••', '₺61.000', '₺48.200', '−%21,0'], ['10•••09', 'İ•••• C••••', '₺39.800', '₺50.600', '%27,1']] },
  { id: 'dilim', n: 'Vergi dilimi geçişleri', sheet: 'Vergi_Dilim',
    sql: 'SELECT sicil, onceki_dilim, yeni_dilim\n  FROM vergi_matrah_v\n WHERE donem = :donem\n   AND yeni_dilim > onceki_dilim;',
    cols: ['Sicil', 'Ad soyad', 'Önceki dilim', 'Yeni dilim'], rows: [['10•••47', 'A•••• Y••••', '%27', '%35'], ['10•••31', 'D•••• P••••', '%20', '%27'], ['10•••88', 'L•••• M••••', '%27', '%35'], ['10•••19', 'V•••• N••••', '%20', '%27']] },
];
const qList = $('#queries');
qList.innerHTML = queries.map((q, i) => `<li class="q${i === 0 ? ' sel' : ''}" data-q="${q.id}"><input type="checkbox" checked aria-label="${q.n}"><span><b>${q.n}</b><small>sheet: ${q.sheet}</small></span><span class="qs">hazır</span></li>`).join('');
function hl(sql) {
  return esc(sql)
    .replace(/\b(SELECT|FROM|WHERE|AND|OR|JOIN|ON|GROUP BY|HAVING|ORDER BY|AS|IS NULL|COUNT|ABS|LENGTH)\b/g, '<span class="kw">$1</span>')
    .replace(/(:\w+)/g, '<span class="str">$1</span>');
}
function showSql(id) {
  $$('.q').forEach(x => x.classList.toggle('sel', x.dataset.q === id));
  $('#sqlPreview').innerHTML = hl(queries.find(q => q.id === id).sql);
}
qList.addEventListener('click', e => {
  const li = e.target.closest('.q'); if (!li) return;
  if (e.target.tagName !== 'INPUT') showSql(li.dataset.q);
});
showSql('neg');
function sheetHtml(q) {
  const head = `<tr><th class="rn"></th>${q.cols.map((c, i) => `<th>${String.fromCharCode(65 + i)} · ${c}</th>`).join('')}</tr>`;
  const body = q.rows.length
    ? q.rows.map((r, i) => `<tr><td class="rn">${i + 1}</td>${r.map(c => `<td class="${/^[−%₺\d]/.test(c) && !/•/.test(c) ? 'num' : ''}">${c}</td>`).join('')}</tr>`).join('')
    : `<tr class="okrow"><td class="rn">1</td><td colspan="${q.cols.length}">Kayıt bulunamadı — kontrol temiz ✓</td></tr>`;
  return `<table class="sheet"><thead>${head}</thead><tbody>${body}</tbody></table>`;
}
function openSheet(id) {
  $$('#xlTabs button').forEach(b => b.classList.toggle('is-on', b.dataset.s === id));
  $('#xlGrid').innerHTML = sheetHtml(queries.find(q => q.id === id));
}
$('#xlTabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) openSheet(b.dataset.s); });
let sqlBusy = false;
$('#sqlRun').onclick = async () => {
  if (sqlBusy) return;
  const sel = $$('.q').filter(li => $('input', li).checked).map(li => queries.find(q => q.id === li.dataset.q));
  if (!sel.length) { toast('En az bir sorgu seçin'); return; }
  sqlBusy = true;
  $('#sqlRun').disabled = true;
  $('#xlTabs').innerHTML = '';
  $('#xlGrid').innerHTML = `<div class="xl-empty">${icon('table')}<p>Sorgular çalışıyor…</p></div>`;
  $('#xlStatus').textContent = 'oluşturuluyor…';
  $$('.q .qs').forEach(s => { s.className = 'qs'; s.textContent = 'sırada'; });
  $$('.q').forEach(li => { if (!$('input', li).checked) $('.qs', li).textContent = 'atlandı'; });
  for (const q of sel) {
    const s = $(`.q[data-q="${q.id}"] .qs`);
    showSql(q.id);
    s.innerHTML = '<span class="spin"></span>çalışıyor';
    await sleep(420 + Math.random() * 380);
    const n = q.rows.length;
    s.className = 'qs ' + (n ? 'warn' : 'ok');
    s.textContent = n ? `${n} satır` : 'temiz ✓';
    $('#xlTabs').insertAdjacentHTML('beforeend', `<button data-s="${q.id}">${q.sheet}<span class="cnt${n ? '' : ' z'}">${n}</span></button>`);
    if (q === sel[0]) openSheet(q.id);
  }
  const firstHit = sel.find(q => q.rows.length);
  if (firstHit) openSheet(firstHit.id);
  $('#xlStatus').textContent = `${sel.length} sheet · hazır`;
  toast(`${sel.length} kontrol sorgusu → tek Excel dosyası, ${sel.length} sheet`);
  sqlBusy = false;
  $('#sqlRun').disabled = false;
};

/* ==========================================================
   08 · VERİ AKIŞLARI
   ========================================================== */
const slips = [
  { m: 'Aralık 2026', b: 85000, e: 21300, k: 1500 },
  { m: 'Kasım 2026',  b: 85000, e: 11200, k: 1500 },
  { m: 'Ekim 2026',   b: 85000, e: 9800,  k: 1500 },
  { m: 'Eylül 2026',  b: 85000, e: 52500, k: 1500 },
];
const slipCalc = s => { const br = s.b + s.e; const y = Math.round(br * .3); return { br, y, net: br - y - s.k }; };
$('#ssList').innerHTML = slips.map((s, i) => `<li><button data-s="${i}" class="${i === 0 ? 'is-on' : ''}">${s.m}</button></li>`).join('');
function ssShow(i) {
  const s = slips[i], c = slipCalc(s);
  $$('#ssList button').forEach(b => b.classList.toggle('is-on', +b.dataset.s === i));
  $('#ssMain').innerHTML = `<h5>${s.m} · Hesap pusulası</h5><span class="demo-badge" style="justify-self:start">Temsili</span>
    <dl class="kv"><div><dt>Temel ücret</dt><dd>${tl(s.b)}</dd></div><div><dt>Ek gelirler</dt><dd>+${tl(s.e)}</dd></div>
    <div><dt>Yasal kesintiler</dt><dd>−${tl(c.y)}</dd></div><div><dt>BES katkı payı</dt><dd>−${tl(s.k)}</dd></div></dl>
    <div class="br-net"><span>Net ödenen</span><b>${tl(c.net)}</b></div>`;
}
$('#ssList').addEventListener('click', e => { const b = e.target.closest('button'); if (b) ssShow(+b.dataset.s); });
ssShow(0);
let phI = 0;
function phShow() {
  const s = slips[phI], c = slipCalc(s);
  $('#phMonth').textContent = s.m;
  animNum($('#phNet'), c.net, { dur: 600 });
  $('#phRows').innerHTML = [['Brüt kazanç', tl(c.br)], ['Ek gelirler', '+' + tl(s.e)], ['Yasal kesintiler', '−' + tl(c.y)], ['BES katkı', '−' + tl(s.k)]].map(r => `<li><span>${r[0]}</span><b>${r[1]}</b></li>`).join('');
  $('#phPrev').disabled = phI === slips.length - 1;
  $('#phNext').disabled = phI === 0;
}
$('#phPrev').onclick = () => { phI = Math.min(slips.length - 1, phI + 1); phShow(); };
$('#phNext').onclick = () => { phI = Math.max(0, phI - 1); phShow(); };
phShow();

const budget = [72, 74, 88, 75, 76, 90, 78, 79, 93, 80, 81, 97];
$('#bars').innerHTML = budget.map((v, i) => `<div class="bar${i < 11 ? ' sent' : ''}" data-b="${i}"><div class="b-fill" data-h="${v}"></div><span>${MONTHS[i]}</span></div>`).join('');
function barsGrow() { $$('#bars .b-fill').forEach((b, i) => setTimeout(() => b.style.height = b.dataset.h + '%', i * 50)); }
function setDest(d) {
  $$('.dest').forEach(x => x.classList.toggle('is-on', x.dataset.d === d));
  $$('.stage-view').forEach(v => v.classList.toggle('is-on', v.dataset.v === d));
  if (d === 'butce') { $$('#bars .b-fill').forEach(b => b.style.height = '0'); requestAnimationFrame(() => requestAnimationFrame(barsGrow)); }
}
$('#dests').addEventListener('click', e => { const b = e.target.closest('.dest'); if (b) setDest(b.dataset.d); });
let distBusy = false;
$('#distGo').onclick = async () => {
  if (distBusy) return;
  distBusy = true;
  const btn = $('#distGo');
  btn.disabled = true;
  $$('.dest').forEach(d => d.classList.remove('sent', 'sending'));
  $('.bar[data-b="11"]').classList.remove('sent');
  for (const d of $$('.dest')) {
    setDest(d.dataset.d);
    d.classList.add('sending');
    await sleep(d.dataset.d === 'butce' ? 1100 : 900);
    if (d.dataset.d === 'butce') { $('.bar[data-b="11"]').classList.add('sent'); await sleep(600); }
    d.classList.remove('sending');
    d.classList.add('sent');
    await sleep(350);
  }
  btn.disabled = false;
  distBusy = false;
  toast('Aralık 2026 bordrosu tüm hedef sistemlere dağıtıldı');
};

/* ==========================================================
   09 · İŞTİRAKLER — consolidation
   ========================================================== */
const starts = [[15, 16], [39, 11], [63, 13], [86, 18], [9, 45], [91, 46], [14, 80], [37, 89], [62, 87], [86, 81], [28, 38], [72, 63]];
const consNodes = $('#consNodes');
consNodes.innerHTML = starts.map((p, i) => `<div class="cnode" style="left:${p[0]}%;top:${p[1]}%"><span class="c-db">${icon('db')}</span><span>Uygulama ${pad2(i + 1)}<small>DB ${pad2(i + 1)} · ayrı</small></span></div>`).join('');
$$('.cnode svg').forEach(s => s.style.cssText = 'width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.8');
let consT = 0, consAnim;
function consApply(t) {
  consT = t;
  const e = easeIO(t);
  $$('.cnode').forEach((n, i) => {
    const [x, y] = starts[i];
    n.style.left = lerp(x, 50, e) + '%';
    n.style.top = lerp(y, 50, e) + '%';
    n.style.opacity = t < .62 ? 1 : clamp(1 - (t - .62) / .25, 0, 1);
    n.style.transform = `translate(-50%,-50%) scale(${1 - .35 * e})`;
  });
  const tg = $('#consTarget');
  const k = clamp((t - .55) / .35, 0, 1);
  tg.style.opacity = k;
  tg.style.transform = `translate(-50%,-50%) scale(${.85 + .15 * k})`;
  const r = $('#consRange');
  r.value = Math.round(t * 100);
  r.style.setProperty('--p', r.value + '%');
  const pct = Math.round(t * 100);
  $('#kApp').textContent = t < .03 ? '10+' : t > .97 ? '1 · hedef' : 'Taşınıyor';
  $('#kDb').textContent = t < .03 ? '10+ ayrı' : t > .97 ? '1 · hedef' : 'Birleşiyor';
  $('#kHist').textContent = t < .03 ? 'Kaynakta' : t > .97 ? 'Yeni yapıda' : `%${pct} taşınıyor`;
  $('#kEnc').textContent = t > .97 ? 'Şifreli · tek yapı' : 'Banka ile paralel';
  const ph = t < .25 ? 0 : t < .8 ? 1 : 2;
  $$('.phase').forEach((b, i) => b.classList.toggle('is-on', i === ph));
}
function consTween(to, dur = 1400) {
  cancelAnimationFrame(consAnim);
  const from = consT, t0 = performance.now();
  if (REDUCED) { consApply(to); return; }
  const step = n => {
    const k = clamp((n - t0) / dur, 0, 1);
    consApply(lerp(from, to, easeIO(k)));
    if (k < 1) consAnim = requestAnimationFrame(step);
  };
  consAnim = requestAnimationFrame(step);
}
$('#consRange').addEventListener('input', e => { cancelAnimationFrame(consAnim); consApply(e.target.value / 100); });
$('#phases').addEventListener('click', e => { const b = e.target.closest('.phase'); if (b) consTween(+b.dataset.t); });
$('#consPlay').onclick = () => { consApply(0); setTimeout(() => consTween(1, 3600), 300); };
consApply(0);
onEnter.istirakler = () => setTimeout(() => { if (consT === 0) consTween(1, 3600); }, 900);

/* ==========================================================
   10 · FAZ II · Oracle Forms → .NET MVC
   ========================================================== */
const cmp = $('#compare'), cmpR = $('#cmpRange');
let cmpAnim;
const setCmp = v => { cmp.style.setProperty('--x', v + '%'); cmpR.value = v; };
function cmpTween(to, dur = 1000) {
  const from = +cmpR.value, t0 = performance.now();
  cancelAnimationFrame(cmpAnim);
  return new Promise(res => {
    if (REDUCED) { setCmp(to); return res(); }
    const st = t => { const k = clamp((t - t0) / dur, 0, 1); setCmp(lerp(from, to, easeIO(k))); k < 1 ? (cmpAnim = requestAnimationFrame(st)) : res(); };
    cmpAnim = requestAnimationFrame(st);
  });
}
cmpR.addEventListener('input', e => { cancelAnimationFrame(cmpAnim); cmpUser = true; setCmp(+e.target.value); });
let cmpUser = false;
setCmp(50);

const WP = [
  { t: 'Analiz ve Planlama', ic: 'list', d: 'Faz II kapsamındaki modüllerin analizi ve proje planlaması.' },
  { t: 'Mimari Tasarım ve Altyapı', ic: 'network', d: '.NET MVC mimarisi; Faz I’de kurulan web tabanlı uygulamayla bütünleşik altyapı.' },
  { t: 'Bütçe Modülü', ic: 'chart', go: 'butce', d: 'Personel maliyetlerini aylık ve yıllık bazda senaryolarla öngören bütçe modülü.', items: ['Senaryo tanımlama', 'Yasal parametre tanımlama', 'Ek kişi tanımlama', 'Kişilerin oluşturulması', 'Bütçe satır ve kalemleri', 'Bütçe bordro hesaplatma', 'Raporlama'] },
  { t: 'SGK İşlemleri', ic: 'shield', go: 'moduller', tab: 'sgk', d: 'Tahakkuktan üretilen SGK verileri işyeri ve dönem bazında hazırlanır ve doğrulanır.', items: ['Prim bilgileri işlemleri', 'Devir SGK işlemleri', 'SGK giriş ve çıkış işlemleri', 'Raporlar'] },
  { t: 'Bordro Muhasebeleştirme', ic: 'file', go: 'moduller', tab: 'muh', d: 'Tahakkuk sonuçlarından muhasebe kayıtları oluşturulur ve finans sistemine aktarılır.', items: ['Departman hesap kodları', 'Şirket hesap kodları', 'Hesap planı', 'Bordro fiş satırları', 'Bordro alanı · fiş satırı ilişkisi', 'Bordro muhasebeleştirme'] },
  { t: 'Ücret Artış', ic: 'sliders', go: 'moduller', tab: 'ucret', d: 'Artışlar oran, tutar ve geçerlilik tarihine göre kişi bazında veya toplu uygulanır.', items: ['Ücret artış grupları', 'Ücret artış senaryoları', 'Ücret artış hesaplama', 'Ücret artış kesinleştirme', 'Raporlar'] },
  { t: 'Şifreli Veri Saklama', ic: 'lock', go: 'moduller', tab: 'sifre', d: 'Kritik bordro verilerinin veritabanında şifreli saklanması; mevcut kayıtların şifreli yapıya geçişi.' },
  { t: 'YZ Destekli Kontrol', ic: 'spark', go: 'yz', d: 'Kesinleştirme öncesi olağan dışı değişimleri önceliklendiren karar destek modülü.' },
  { t: 'Sistem Testleri', ic: 'check', d: 'Birim, entegrasyon ve kullanıcı kabul testleri. Bütçe, SGK, muhasebe ve ücret artışı çıktıları mevcut uygulama sonuçlarıyla karşılaştırılır; canlıya geçiş kabul sonuçlarına göre planlanır.' },
];
const wpTrack = $('#wpTrack'), wpPanel = $('#wpPanel');
wpTrack.innerHTML = WP.map((w, i) => `<button class="wp-b" role="tab" data-i="${i}"><span class="wp-n">${pad2(i + 1)}</span><span class="wp-t">${w.t}</span></button>`).join('') + '<span class="wp-fill"></span>';
let wpCur = -1, wpAuto;
function wpSet(i) {
  wpCur = i;
  const w = WP[i];
  $$('.wp-b', wpTrack).forEach((b, k) => { b.classList.toggle('is-on', k === i); b.classList.toggle('past', k < i); b.setAttribute('aria-selected', k === i); });
  $('.wp-fill', wpTrack).style.width = `calc((100% - 40px) * ${i / (WP.length - 1)})`;
  wpPanel.innerHTML = `
    <div class="wp-ph"><span class="wp-ic"><i data-i="${w.ic}"></i></span><div><span class="mono-label">${pad2(i + 1)}. İş paketi</span><b>${w.t}</b></div>
    ${w.go ? `<button class="btn btn-ghost btn-sm" data-goto="${w.go}"${w.tab ? ` data-tab="${w.tab}"` : ''}>Canlı örnek <i data-i="arrow"></i></button>` : ''}</div>
    <p>${w.d}</p>
    ${w.items ? `<ul class="wp-items">${w.items.map((t, k) => `<li style="--d:${k * 60}ms"><i data-i="check"></i>${t}</li>`).join('')}</ul>` : ''}`;
  paintIcons(wpPanel);
  wpPanel.classList.remove('flip'); void wpPanel.offsetWidth; wpPanel.classList.add('flip');
}
wpTrack.addEventListener('click', e => { const b = e.target.closest('.wp-b'); if (!b) return; clearInterval(wpAuto); wpSet(+b.dataset.i); });
wpSet(2);
onEnter.faz2 = async () => {
  await sleep(500);
  if (!cmpUser) { await cmpTween(88, 700); await sleep(250); if (!cmpUser) await cmpTween(10, 1500); await sleep(400); if (!cmpUser) await cmpTween(50, 900); }
  let k = 0;
  wpSet(0);
  clearInterval(wpAuto);
  wpAuto = setInterval(() => { k++; if (k >= WP.length) { clearInterval(wpAuto); wpSet(2); return; } wpSet(k); }, 1500);
};

/* ==========================================================
   11 · PERSONEL BORDRO BÜTÇESİ
   ========================================================== */
const MON = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
const MONL = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const mn = v => Math.abs(v) < 500 ? '₺0' : Math.abs(v) >= 1e6
  ? '₺' + (v / 1e6).toLocaleString('tr-TR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' mn'
  : '₺' + nf.format(Math.round(v / 1000)) + ' bin';
const sgn = v => (v > 0 ? '+' : v < 0 ? '−' : '');
const BUD = { head: 420, avg: 88000, side: 6500 };
const IKR_M = [2, 5, 8, 11];
const SC = {
  A: { rate: 25, rateM: 0, primM: 3, emp: .205, ikr: true, hires: [{ pos: 'Yazılım Uzmanı', sal: 110000, cnt: 5, m: 3 }] },
  B: { rate: 30, rateM: 0, primM: 3, emp: .205, ikr: true, hires: [{ pos: 'Yazılım Uzmanı', sal: 110000, cnt: 10, m: 2 }, { pos: 'Şube Personeli', sal: 62000, cnt: 20, m: 6 }] },
};
const KAL = [['ucret', 'Ücret · mevcut çalışanlar'], ['ek', 'Ücret · ek kişiler'], ['ikr', 'İkramiye'], ['prim', 'Prim'], ['yan', 'Yemek, yol, yan haklar'], ['isv', 'İşveren primleri']];
let bSel = 'A', bMonth = -1, budReady = false;
function budCalc(s) {
  return MON.map((_, m) => {
    const ucret = BUD.head * BUD.avg * (m >= s.rateM ? 1 + s.rate / 100 : 1);
    const ek = s.hires.reduce((a, h) => a + (m >= h.m ? h.cnt * h.sal : 0), 0);
    const heads = BUD.head + s.hires.reduce((a, h) => a + (m >= h.m ? h.cnt : 0), 0);
    const ikr = s.ikr && IKR_M.includes(m) ? ucret + ek : 0;
    const prim = m === s.primM ? ucret * .8 : 0;
    const yan = heads * BUD.side;
    const isv = (ucret + ek + ikr + prim) * s.emp;
    return { ucret, ek, ikr, prim, yan, isv, tot: ucret + ek + ikr + prim + yan + isv };
  });
}
['#bRateM', '#bPrimM', '#hMon'].forEach(s => { $(s).innerHTML = MONL.map((m, i) => `<option value="${i}">${m}</option>`).join(''); });
$('#hMon').value = 5;
const gbars = $('#gbars');
gbars.innerHTML = MON.map((m, i) => `<button class="gb" data-m="${i}" aria-label="${MONL[i]}"><span class="gb-col"><i class="a"></i><i class="b"></i></span><small>${m}</small></button>`).join('');
const paintRange = el => el.style.setProperty('--p', ((el.value - el.min) / (el.max - el.min) * 100) + '%');

function budRender() {
  budReady = true;
  const a = budCalc(SC.A), b = budCalc(SC.B);
  const ta = a.reduce((s, r) => s + r.tot, 0), tb = b.reduce((s, r) => s + r.tot, 0), d = tb - ta;
  animNum($('#kA'), ta, { fmt: mn }); animNum($('#kB'), tb, { fmt: mn });
  animNum($('#kD'), d, { fmt: v => sgn(v) + mn(Math.abs(v)) });
  $('#kDp').textContent = sgn(d) + '%' + Math.abs(d / ta * 100).toLocaleString('tr-TR', { maximumFractionDigits: 1 });
  $('.bud-kpis .diff').classList.toggle('neg', d < 0);
  const max = Math.max(...a.map(r => r.tot), ...b.map(r => r.tot)) * 1.04;
  $$('.gb', gbars).forEach((g, i) => {
    const [ia, ib] = $$('i', g);
    ia.style.height = (a[i].tot / max * 100) + '%';
    ib.style.height = (b[i].tot / max * 100) + '%';
    g.title = `${MONL[i]} · A ${mn(a[i].tot)} · B ${mn(b[i].tot)}`;
    g.classList.toggle('is-on', i === bMonth);
  });
  gbars.classList.toggle('picked', bMonth >= 0);
  const pick = (arr, k) => bMonth < 0 ? arr.reduce((s, r) => s + r[k], 0) : arr[bMonth][k];
  const rows = KAL.map(([k, l]) => ({ l, A: pick(a, k), B: pick(b, k) }));
  const maxD = Math.max(1, ...rows.map(r => Math.abs(r.B - r.A)));
  $('#why').innerHTML = `<div class="why-row why-h"><span>Bütçe kalemi</span><span>A</span><span>B</span><span></span><span>Fark</span></div>` + rows.map(r => {
    const dd = r.B - r.A, cls = dd > 0 ? 'up' : dd < 0 ? 'dn' : '';
    return `<div class="why-row"><span>${r.l}</span><b>${mn(r.A)}</b><b>${mn(r.B)}</b><div class="why-bar"><i class="${cls}" style="width:${Math.abs(dd) / maxD * 50}%"></i></div><em class="${cls}">${Math.abs(dd) < 1 ? '—' : sgn(dd) + mn(Math.abs(dd))}</em></div>`;
  }).join('');
  $('#whyTitle').textContent = bMonth < 0 ? 'Yıl geneli · bütçe kalemine göre' : `${MONL[bMonth]} 2027 · bütçe kalemine göre`;
  $('#budChartTitle').textContent = bMonth < 0 ? 'Bir ay seçerek farkı inceleyin' : `${MONL[bMonth]}: A ${mn(a[bMonth].tot)} · B ${mn(b[bMonth].tot)}`;
  $('#whyAll').hidden = bMonth < 0;
}
function hireRender() {
  const s = SC[bSel];
  $('#hireList').innerHTML = s.hires.length ? s.hires.map((h, i) => `<li><span class="hire-cnt">${h.cnt}×</span><div><b>${h.pos}</b><small>${MONL[h.m]} 2027’den itibaren · ${tl(h.sal)} brüt</small></div><button class="hire-x" data-i="${i}" aria-label="Kaldır"><i data-i="x"></i></button></li>`).join('')
    : '<li class="hire-empty">Planlanan işe alım yok</li>';
  paintIcons($('#hireList'));
}
function budLoad() {
  const s = SC[bSel];
  $('#bRate').value = s.rate; $('#bRateV').textContent = '%' + s.rate; paintRange($('#bRate'));
  $('#bRateM').value = s.rateM; $('#bPrimM').value = s.primM; $('#bEmp').value = String(s.emp); $('#bIkr').checked = s.ikr;
  $$('#budSc button').forEach(b => b.classList.toggle('is-on', b.dataset.s === bSel));
  $('.bud-ctrl').dataset.sc = bSel;
  hireRender();
}
const budUpd = () => { if (budReady) budRender(); };
$('#budSc').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; bSel = b.dataset.s; budLoad(); });
$('#bRate').addEventListener('input', e => { SC[bSel].rate = +e.target.value; $('#bRateV').textContent = '%' + e.target.value; paintRange(e.target); budUpd(); });
$('#bRateM').addEventListener('change', e => { SC[bSel].rateM = +e.target.value; budUpd(); });
$('#bPrimM').addEventListener('change', e => { SC[bSel].primM = +e.target.value; budUpd(); });
$('#bEmp').addEventListener('change', e => { SC[bSel].emp = +e.target.value; budUpd(); });
$('#bIkr').addEventListener('change', e => { SC[bSel].ikr = e.target.checked; budUpd(); });
$('#hireList').addEventListener('click', e => { const x = e.target.closest('.hire-x'); if (!x) return; SC[bSel].hires.splice(+x.dataset.i, 1); hireRender(); budUpd(); });
$('#hAdd').addEventListener('click', () => {
  const [pos, sal] = $('#hPos').value.split('|');
  const h = { pos, sal: +sal, cnt: +$('#hCnt').value, m: +$('#hMon').value };
  SC[bSel].hires.push(h); hireRender(); budUpd();
  toast(`Senaryo ${bSel}: ${h.cnt} ${pos}, ${MONL[h.m]} ayından itibaren hesaba katıldı`);
});
gbars.addEventListener('click', e => { const g = e.target.closest('.gb'); if (!g) return; bMonth = bMonth === +g.dataset.m ? -1 : +g.dataset.m; budRender(); });
$('#whyAll').addEventListener('click', () => { bMonth = -1; budRender(); });
budLoad();
onEnter.butce = () => setTimeout(() => {
  budRender();
  setTimeout(() => {
    if (bMonth >= 0) return;
    const a = budCalc(SC.A), b = budCalc(SC.B);
    let best = 0;
    a.forEach((r, i) => { if (Math.abs(b[i].tot - r.tot) > Math.abs(b[best].tot - a[best].tot)) best = i; });
    bMonth = best; budRender();
  }, 1900);
}, 450);

/* ==========================================================
   12 · FAZ II MODÜLLERİ
   ========================================================== */
// --- SGK
const SGK = [
  ['104•7', 142500, 30, ''], ['104•2', 98400, 30, ''], ['104•5', 118440, 28, '2 gün · 01 İstirahat'],
  ['105•3', 87300, 30, ''], ['106•1', 60900, 25, '5 gün · 07 Puantaj'], ['103•7', 158000, 30, ''],
];
const SGK_F = [1, .86, .74];
let sgkBusy = false;
function sgkReset(msg = 'İşyeri ve dönem seçip verileri hazırlayın.') {
  $('#sgkTbl tbody').innerHTML = `<tr><td colspan="7" class="empty-row">${msg}</td></tr>`;
  $('#sgkCmp').disabled = true; $('#sgkPrep').disabled = false;
  $('#sgkFill').style.width = '0'; $('#sgkTxt').textContent = 'Paralel doğrulama bekleniyor';
}
async function sgkPrep() {
  if (sgkBusy) return; sgkBusy = true;
  $('#sgkPrep').disabled = true;
  const f = SGK_F[$('#sgkIs').selectedIndex] * ($('#sgkDon').selectedIndex ? .97 : 1);
  const tb = $('#sgkTbl tbody'); tb.innerHTML = '';
  for (const [id, pek, gun, eks] of SGK) {
    const v = Math.round(pek * f);
    tb.insertAdjacentHTML('beforeend', `<tr class="row-in"><td class="mono">${id}</td><td class="r mono">${tl(v)}</td><td class="r mono">${gun}</td><td>${eks ? `<span class="pill warn">${eks}</span>` : '<span class="muted">—</span>'}</td><td class="r mono">${tl(v)}</td><td class="r mono cmpv" data-v="${v}"><span class="muted">—</span></td><td class="st"></td></tr>`);
    await sleep(130);
  }
  $('#sgkTxt').textContent = `${SGK.length} kayıt hazır · ${$('#sgkIs').value.split(' · ')[0]}`;
  $('#sgkCmp').disabled = false; sgkBusy = false;
}
async function sgkCmp() {
  if (sgkBusy) return; sgkBusy = true;
  $('#sgkCmp').disabled = true;
  const rows = $$('#sgkTbl tbody tr');
  for (let i = 0; i < rows.length; i++) {
    const c = $('.cmpv', rows[i]);
    c.textContent = tl(+c.dataset.v);
    $('.st', rows[i]).innerHTML = '<span class="pill ok">Eşleşti</span>';
    rows[i].classList.add('hl'); setTimeout(() => rows[i].classList.remove('hl'), 600);
    $('#sgkFill').style.width = ((i + 1) / rows.length * 100) + '%';
    $('#sgkTxt').textContent = `${i + 1} / ${rows.length} kayıt karşılaştırıldı`;
    await sleep(260);
  }
  $('#sgkTxt').textContent = `${rows.length} / ${rows.length} kayıt mevcut sistemle birebir eşleşti · fark ₺0`;
  sgkBusy = false;
}
$('#sgkPrep').onclick = sgkPrep;
$('#sgkCmp').onclick = sgkCmp;
['#sgkIs', '#sgkDon'].forEach(s => $(s).addEventListener('change', () => { if (!sgkBusy) sgkReset('Seçim değişti · verileri yeniden hazırlayın.'); }));
sgkReset();

// --- Muhasebeleştirme
const MUH = [
  ['Brüt ücret', 'Ücret gideri', 'B', '740.10', 12480000],
  ['İkramiye', 'İkramiye gideri', 'B', '740.11', 3120000],
  ['SGK işveren payı', 'SGK işveren prim gideri', 'B', '740.20', 2886000],
  ['İşsizlik sig. işveren payı', 'İşsizlik sigortası işveren gideri', 'B', '740.21', 312000],
  ['Gelir vergisi', 'Ödenecek gelir vergisi', 'A', '360.01', 2580000],
  ['Damga vergisi', 'Ödenecek damga vergisi', 'A', '360.02', 118404],
  ['SGK primleri (işçi + işveren)', 'Ödenecek SGK primleri', 'A', '361.01', 5538000],
  ['BES katkı payı', 'Ödenecek BES katkıları', 'A', '369.01', 468000],
  ['Net ödeme', 'Personele borçlar', 'A', '335.01', 0],
];
const MUH_F = { '01': 1, '02': .62, '03': 1.85 };
let muhAmts = [], muhBusy = false;
function muhBuild() {
  const dep = $('#muhDep').value, f = MUH_F[dep];
  muhAmts = MUH.map(r => Math.round(r[4] * f));
  const borc = muhAmts.reduce((s, v, i) => s + (MUH[i][2] === 'B' ? v : 0), 0);
  const alacakExNet = muhAmts.reduce((s, v, i) => s + (MUH[i][2] === 'A' && i < MUH.length - 1 ? v : 0), 0);
  muhAmts[MUH.length - 1] = borc - alacakExNet;
  $('#muhTbl tbody').innerHTML = MUH.map((r, i) => `<tr data-i="${i}"><td>${r[0]}</td><td><span class="side ${r[2]}">${r[2]}</span>${r[1]}</td>
    <td><select class="map-sel" aria-label="${r[0]} hesap kodu"><option value="1">${r[3]}.${dep}</option><option value="">Eşlenmedi</option></select></td><td class="r mono">${tl(muhAmts[i])}</td></tr>`).join('');
  ['#rB', '#rA', '#rT'].forEach(s => { $(s).textContent = '—'; $(s)._v = 0; });
  $('#rRes').innerHTML = '<span class="pill idle">Henüz çalıştırılmadı</span>';
}
async function muhRun() {
  if (muhBusy) return; muhBusy = true;
  $('#muhGo').disabled = true;
  const rows = $$('#muhTbl tbody tr');
  let b = 0, a = 0, t = 0, miss = 0;
  rows.forEach(r => r.classList.remove('bad'));
  for (let i = 0; i < rows.length; i++) {
    const ok = $('.map-sel', rows[i]).value === '1', side = MUH[i][2], v = muhAmts[i];
    if (side === 'B') t += v;
    rows[i].classList.add('hl');
    if (!ok) { miss++; rows[i].classList.add('bad'); }
    else if (side === 'B') b += v; else a += v;
    animNum($('#rB'), b, { dur: 300 }); animNum($('#rA'), a, { dur: 300 });
    await sleep(170);
    rows[i].classList.remove('hl');
  }
  animNum($('#rT'), t);
  await sleep(450);
  $('#rRes').innerHTML = miss
    ? `<span class="pill bad">${miss} alan eşlenmedi · aktarım durduruldu</span><small>Fark: ${tl(Math.abs(b - a))}</small>`
    : `<span class="pill ok"><i data-i="check"></i>Borç = Alacak = Tahakkuk</span><small>Fiş finans sistemine aktarıma hazır</small>`;
  paintIcons($('#rRes'));
  $('#muhGo').disabled = false; muhBusy = false;
}
$('#muhDep').addEventListener('change', muhBuild);
$('#muhGo').onclick = muhRun;
$('#muhTbl').addEventListener('change', e => { if (e.target.matches('.map-sel')) $('#rRes').innerHTML = '<span class="pill idle">Eşleştirme değişti · yeniden çalıştırın</span>'; });
muhBuild();

// --- Ücret artışı
const UA_G = { gm: 'Genel Müdürlük', sube: 'Şube', uzman: 'Uzman kadro' };
const UA = [
  { n: 'A•••• Y••••', i: 'AY', g: 'gm', s: 85000 }, { n: 'M•••• K••••', i: 'MK', g: 'sube', s: 58200 },
  { n: 'S•••• D••••', i: 'SD', g: 'uzman', s: 91400 }, { n: 'E•••• T••••', i: 'ET', g: 'sube', s: 61800 },
  { n: 'B•••• Ö••••', i: 'BÖ', g: 'gm', s: 112000 }, { n: 'C•••• A••••', i: 'CA', g: 'uzman', s: 96500 },
].map(r => ({ ...r, on: true }));
const uaGrp = { gm: true, sube: true, uzman: true };
let uaType = 'oran';
$('#uaGroups').innerHTML = '<span class="mono-label">Artış grupları</span>' + Object.entries(UA_G).map(([k, l]) => `<button class="chip is-on" data-g="${k}"><i data-i="check"></i>${l}</button>`).join('');
paintIcons($('#uaGroups'));
function uaRender(dirty = true) {
  const v = +$('#uaVal').value;
  $('#uaValV').textContent = uaType === 'oran' ? '%' + v : tl(v);
  paintRange($('#uaVal'));
  let n = 0, sum = 0;
  $('#uaTbl tbody').innerHTML = UA.map((r, i) => {
    const inc = r.on && uaGrp[r.g];
    const nw = inc ? Math.round(uaType === 'oran' ? r.s * (1 + v / 100) : r.s + v) : r.s;
    if (inc) { n++; sum += nw - r.s; }
    return `<tr class="${inc ? '' : 'off'}"><td><input type="checkbox" class="ua-ck" data-i="${i}" ${r.on ? 'checked' : ''} aria-label="${r.n} kapsamda"></td>
      <td class="name"><span class="avatar">${r.i}</span>${r.n}</td><td>${UA_G[r.g]}</td><td class="r mono">${tl(r.s)}</td><td class="r mono"><b>${tl(nw)}</b></td>
      <td class="r">${inc && nw > r.s ? `<span class="pill ok">+${tl(nw - r.s)}</span>` : '<span class="muted">—</span>'}</td></tr>`;
  }).join('');
  $('#uaSum').innerHTML = `<b>${n} çalışan</b> · aylık toplam artış <b>${tl(sum)}</b> · geçerlilik ${$('#uaDate').value}`;
  if (dirty) { const f = $('#uaFix'); f.disabled = false; f.classList.remove('done'); f.textContent = 'Kesinleştir'; }
  return n;
}
$('#uaType').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  uaType = b.dataset.t;
  $$('#uaType button').forEach(x => x.classList.toggle('is-on', x === b));
  const r = $('#uaVal');
  if (uaType === 'oran') { r.max = 60; r.step = 1; r.value = 25; $('#uaValL').firstChild.textContent = 'Artış oranı '; }
  else { r.max = 40000; r.step = 500; r.value = 15000; $('#uaValL').firstChild.textContent = 'Artış tutarı '; }
  uaRender();
});
$('#uaVal').addEventListener('input', () => uaRender());
$('#uaDate').addEventListener('change', () => uaRender());
$('#uaGroups').addEventListener('click', e => { const c = e.target.closest('.chip'); if (!c) return; uaGrp[c.dataset.g] = !uaGrp[c.dataset.g]; c.classList.toggle('is-on', uaGrp[c.dataset.g]); uaRender(); });
$('#uaTbl').addEventListener('change', e => { if (e.target.matches('.ua-ck')) { UA[+e.target.dataset.i].on = e.target.checked; uaRender(); } });
$('#uaFix').onclick = () => {
  const n = uaRender(false);
  if (!n) { toast('Kapsamda çalışan yok'); return; }
  $$('#uaTbl tbody tr:not(.off)').forEach((tr, i) => setTimeout(() => tr.classList.add('hl'), i * 90));
  $('#uaFix').disabled = true; $('#uaFix').classList.add('done'); $('#uaFix').textContent = 'Kesinleştirildi ✓';
  toast(`${n} çalışanın ücret kaydı ${$('#uaDate').value} geçerlilikle güncellendi`);
};
uaRender(false);

// --- Şifreli geçiş
const ENC = [
  ['TC kimlik no', '12••••••••46'], ['IBAN', 'TR•• 0006 2••• •••• 4471'], ['Brüt ücret', '85.000,00'],
  ['Net ücret', '63.412,18'], ['Prim / ek ödemeler', '12.750,00'], ['Kesinti tutarları', '4.380,00'],
];
const cipherN = n => Array.from({ length: n }, () => B64[Math.random() * 64 | 0]).join('');
let encState = 'idle';
function encBuild() {
  $('#encFields').innerHTML = ENC.map(([k, v], i) => `<li data-i="${i}"><label><input type="checkbox" class="ua-ck" checked> <span>${k}</span></label><code>${v}</code><span class="pill idle">Açık metin</span></li>`).join('');
  $('#encProg').innerHTML = '';
  $$('#encVerify li').forEach(li => { li.className = ''; const s = $('small', li); s && s.remove(); });
  $('#encGo').innerHTML = '<i data-i="play"></i> Geçişi başlat'; paintIcons($('#encGo'));
  encState = 'idle';
}
async function encRun() {
  if (encState === 'run') return;
  if (encState === 'done') { encBuild(); return; }
  const lis = $$('#encFields li').filter(li => $('input', li).checked);
  if (!lis.length) { toast('Şifreleme kapsamında alan yok'); return; }
  encState = 'run'; $('#encGo').disabled = true;
  $$('#encFields input').forEach(c => c.disabled = true);
  const TOTAL = 1248000;
  $('#encProg').innerHTML = `<div class="batchbar"><span id="encTxt">Mevcut kayıtlar şifreli yapıya geçiriliyor</span><div class="bb-track"><span id="encFill"></span></div><b class="mono" id="encN">0</b></div>`;
  const steps = 24;
  for (let s = 1; s <= steps; s++) {
    $('#encFill').style.width = (s / steps * 100) + '%';
    $('#encN').textContent = nf.format(Math.round(TOTAL * s / steps));
    const li = lis[Math.floor((s - 1) / steps * lis.length)];
    const code = $('code', li);
    if (!li.classList.contains('enc')) { li.classList.add('enc'); scr(code); $('.pill', li).className = 'pill ok'; $('.pill', li).textContent = 'Şifreli'; }
    await sleep(70);
  }
  $('#encTxt').textContent = `${nf.format(TOTAL)} kayıt · ${lis.length} alan şifreli`;
  const res = ['Fark: 0', 'Birebir', 'Karşılaştırıldı', 'Aktif'];
  for (const li of $$('#encVerify li')) { await sleep(380); li.classList.add('ok'); li.insertAdjacentHTML('beforeend', `<small>${res[li.dataset.v]}</small>`); }
  encState = 'done'; $('#encGo').disabled = false;
  $('#encGo').innerHTML = '<i data-i="refresh"></i> Sıfırla'; paintIcons($('#encGo'));
}
function scr(el) {
  const len = 28; let k = 0;
  const t = setInterval(() => { el.textContent = cipherN(len) + '=='; if (++k > 8) clearInterval(t); }, 45);
}
$('#encGo').onclick = encRun;
encBuild();

// first-visit autoplay per tab
const tabSeen = new Set();
tabHooks.sgk = () => {};
tabHooks.muh = () => { if (!tabSeen.has('muh')) { tabSeen.add('muh'); setTimeout(muhRun, 500); } };
tabHooks.sifre = () => { if (!tabSeen.has('sifre')) { tabSeen.add('sifre'); setTimeout(encRun, 600); } };
onEnter.moduller = () => setTimeout(async () => {
  if (!$('#sgkTbl .cmpv')) { await sgkPrep(); await sleep(400); }
  if ($('#sgkTbl .cmpv .muted')) sgkCmp();
}, 700);

/* ==========================================================
   13 · YAPAY ZEKÂ DESTEKLİ KONTROL
   ========================================================== */
const AI = [
  { id: '10482', n: 'M•••• K••••', i: 'MK', s: 94, t: 'Fazla mesai, 12 dönem ortalamasının 3,4 katı', c: { 'Ücret': 0, 'Prim': 0, 'Fazla mesai': 18400, 'Kesinti': 0 }, rule: true,
    why: 'Fazla mesai tutarı geçmiş dönem ortalamasının çok üzerinde; aynı birimdeki benzer çalışanlarda böyle bir artış görülmüyor.' },
  { id: '10415', n: 'S•••• D••••', i: 'SD', s: 88, t: 'BES katkı kesintisi bu dönem hesaplanmamış', c: { 'Ücret': 0, 'Prim': 0, 'Fazla mesai': 0, 'Kesinti': 2740 }, rule: false,
    why: 'Çalışanın BES kaydı aktif ancak kesinti oluşmamış. Toplam değişim küçük olduğu için eşik kurallarına takılmaz.' },
  { id: '10457', n: 'A•••• Y••••', i: 'AY', s: 81, t: 'Ücret artışı grup ortalamasının üzerinde', c: { 'Ücret': 15300, 'Prim': 0, 'Fazla mesai': 0, 'Kesinti': 0 }, rule: true,
    why: 'Ücret artışı %42; artış grubunun ortalaması %25. Ücret artış kaydının geçerlilik tarihi kontrol edilmeli.' },
  { id: '10533', n: 'E•••• T••••', i: 'ET', s: 72, t: 'Performans primi iki dönemde hesaplanmış', c: { 'Ücret': 0, 'Prim': 22000, 'Fazla mesai': 0, 'Kesinti': 0 }, rule: true,
    why: 'Prim Kasım döneminde ödenmiş, Aralık’ta yeniden hesaplanmış görünüyor.' },
  { id: '10601', n: 'B•••• Ö••••', i: 'BÖ', s: 58, t: 'Net ödeme %18 düşmüş', c: { 'Ücret': 0, 'Prim': 0, 'Fazla mesai': -1200, 'Kesinti': -9800 }, rule: false,
    why: 'Yeni bir icra kesintisi başlamış; tutarın yasal sınır içinde olduğu doğrulanmalı.' },
  { id: '10377', n: 'C•••• A••••', i: 'CA', s: 41, t: 'Prim %35 artmış · birim ortalamasıyla uyumlu', c: { 'Ücret': 0, 'Prim': 3200, 'Fazla mesai': 0, 'Kesinti': 0 }, rule: true,
    why: 'Değişim birimdeki genel prim artışıyla uyumlu; düşük öncelikli, bilgi amaçlı.' },
];
const NOISE = [
  { id: '10288', n: 'K•••• Ş••••', i: 'KŞ', t: 'Brüt %100 artmış · ikramiye ayı', d: 64000 },
  { id: '10342', n: 'H•••• G••••', i: 'HG', t: 'Brüt %100 artmış · ikramiye ayı', d: 71500 },
  { id: '10519', n: 'N•••• E••••', i: 'NE', t: 'Brüt %100 artmış · ikramiye ayı', d: 58200 },
  { id: '10655', n: 'D•••• U••••', i: 'DU', t: 'Önceki dönem kaydı yok · yeni giriş', d: 0 },
  { id: '10662', n: 'Ö•••• B••••', i: 'ÖB', t: 'Önceki dönem kaydı yok · yeni giriş', d: 0 },
];
let aiMode = 'ai', aiItems = [], aiSel = -1, aiBusy = false, aiDone = false;
const delta = r => r.c ? Object.values(r.c).reduce((a, b) => a + b, 0) : r.d;
const prio = s => s >= 75 ? ['Yüksek', 'bad'] : s >= 50 ? ['Orta', 'warn'] : ['Düşük', 'idle'];
function aiList() {
  const L = $('#aiList');
  L.innerHTML = aiItems.map((r, k) => {
    const rv = r.rv ? `<span class="pill ${r.rv === 'err' ? 'bad' : 'ok'}">${r.rv === 'err' ? 'Hata · düzeltilecek' : 'Onaylandı'}</span>` : '';
    const lead = aiMode === 'ai' ? `<span class="ai-score ${prio(r.s)[1]}">${r.s}</span>` : `<span class="ai-score rule">!</span>`;
    const tag = aiMode === 'ai' ? (r.rule ? '' : '<span class="ai-tag">Kural tabanlıda yakalanmaz</span>') : '<span class="ai-tag">Kural: değişim &gt; %30</span>';
    return `<li class="ai-it ${k === aiSel ? 'is-on' : ''} ${r.rv ? 'done' : ''}" data-k="${k}" style="--d:${k * 70}ms"><button>${lead}<div><b>${r.n} <small class="mono">· ${r.id}</small></b><span class="ai-t">${r.t}</span>${tag}</div>${rv || (aiMode === 'ai' ? `<span class="pill ${prio(r.s)[1]}">${prio(r.s)[0]}</span>` : '')}</button></li>`;
  }).join('');
  const n = aiItems.filter(r => r.rv).length;
  $('#aiProg').textContent = `${n} / ${aiItems.length} kayıt incelendi`;
  $('#aiFill').style.width = (aiItems.length ? n / aiItems.length * 100 : 0) + '%';
  $('#aiFinal').disabled = aiDone || !aiItems.length || n < aiItems.length;
}
function spark(r) {
  const base = 52000 + (+r.id % 97) * 180, d = delta(r);
  const pts = Array.from({ length: 12 }, (_, i) => i === 11 ? base + d : base * (1 + Math.sin(i * 1.7 + +r.id) * .025));
  const mx = Math.max(...pts) * 1.05, mi = Math.min(...pts) * .95;
  const xy = pts.map((v, i) => [i / 11 * 236 + 2, 58 - (v - mi) / (mx - mi) * 54]);
  return `<svg viewBox="0 0 240 62" class="ai-spark" aria-hidden="true"><polyline points="${xy.slice(0, 11).map(p => p.join(',')).join(' ')}" class="hist"/><polyline points="${xy.slice(10).map(p => p.join(',')).join(' ')}" class="now"/><circle cx="${xy[11][0]}" cy="${xy[11][1]}" r="4" class="dot"/></svg>`;
}
function aiDetail() {
  const D = $('#aiDetail'), r = aiItems[aiSel];
  if (!r) { D.innerHTML = '<div class="ai-ph"><i data-i="spark"></i><p>Bir kaydı seçin; farka katkı yapan bordro kalemleri burada görünür.</p></div>'; paintIcons(D); return; }
  const d = delta(r);
  let body;
  if (aiMode === 'ai') {
    const mx = Math.max(1, ...Object.values(r.c).map(Math.abs));
    const C = 2 * Math.PI * 26;
    body = `
      <div class="ai-top"><div class="gauge"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="26" class="g-bg"/><circle cx="32" cy="32" r="26" class="g-fg ${prio(r.s)[1]}" style="stroke-dasharray:${C * r.s / 100} ${C}"/></svg><b>${r.s}</b></div>
      <div><span class="mono-label">Anomali skoru · ${prio(r.s)[0]} öncelik</span><p class="ai-why">${r.why}</p></div></div>
      <span class="mono-label">Son 12 dönem · ilgili kalemler</span>${spark(r)}
      <span class="mono-label">Farka katkı yapan kalemler</span>
      <div class="contrib">${Object.entries(r.c).map(([k, v]) => `<div class="cb"><span>${k}</span><div class="why-bar"><i class="${v > 0 ? 'up' : v < 0 ? 'dn' : ''}" style="width:${Math.abs(v) / mx * 50}%"></i></div><em class="${v > 0 ? 'up' : v < 0 ? 'dn' : ''}">${v ? sgn(v) + tl(Math.abs(v)) : '—'}</em></div>`).join('')}</div>`;
  } else {
    body = `<div class="ai-rule"><span class="ai-score rule">!</span><div><span class="mono-label">Tetiklenen kural</span><b>Dönemsel toplam değişim &gt; %30</b><p class="ai-why">Bu örnekte kural yalnızca eşiği aşan toplam değişimi raporlar; farkın hangi kalemden geldiği ve önceliği uzman tarafından ayrıca incelenir.</p></div></div>
      <div class="kv"><div><span>Toplam değişim</span><b>${d ? sgn(d) + tl(Math.abs(d)) : 'Önceki dönem yok'}</b></div><div><span>Öncelik</span><b class="muted">Yok</b></div></div>`;
  }
  D.innerHTML = `<div class="card-head"><div class="row-gap" style="align-items:center"><span class="avatar">${r.i}</span><div><span class="mono-label">Sicil ${r.id}</span><b>${r.n}</b></div></div><span class="demo-badge">Temsili</span></div>
    ${body}
    <div class="ai-act"><button class="btn btn-ghost btn-sm" data-rv="err"><i data-i="x"></i> Hata · düzeltilecek</button><button class="btn btn-primary btn-sm" data-rv="ok"><i data-i="check"></i> Olağan · onayla</button></div>`;
  paintIcons(D);
}
function aiPick(k) { aiSel = k; aiList(); aiDetail(); }
async function aiRun() {
  if (aiBusy) return; aiBusy = true; aiDone = false;
  $('#aiRun').disabled = true; aiSel = -1; aiItems = [];
  $('#aiList').innerHTML = ''; aiDetail(); aiList();
  $('#aiFinal').textContent = 'Bordroyu kesinleştir'; $('#aiFinal').classList.remove('done');
  $('#aiScan').innerHTML = `<div class="batchbar"><span id="aiTxt">${aiMode === 'ai' ? '1.248 kayıt son 12 dönemle karşılaştırılıyor' : '1.248 kayda eşik kuralları uygulanıyor'}</span><div class="bb-track"><span id="aiSF"></span></div></div>`;
  $('#aiHead').textContent = 'Analiz ediliyor…';
  for (let s = 1; s <= 20; s++) { $('#aiSF').style.width = s * 5 + '%'; await sleep(55); }
  aiItems = aiMode === 'ai' ? AI.map(r => ({ ...r })) : [...AI.filter(r => r.rule).map(r => ({ ...r })), ...NOISE.map(r => ({ ...r }))];
  $('#aiTxt').textContent = aiMode === 'ai' ? `${aiItems.length} kayıt önceliklendirildi · 1.248 kayıt tarandı` : `${aiItems.length} uyarı · öncelik sırası yok`;
  $('#aiHead').textContent = aiMode === 'ai' ? 'İncelenecek kayıtlar · öncelik sırasıyla' : 'Eşik kuralı uyarıları';
  aiList();
  aiBusy = false; $('#aiRun').disabled = false;
  await sleep(500);
  if (aiSel < 0 && aiItems.length) aiPick(0);
}
$('#aiRun').onclick = aiRun;
$('#aiMode').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || aiBusy || b.dataset.m === aiMode) return;
  aiMode = b.dataset.m;
  $$('#aiMode button').forEach(x => x.classList.toggle('is-on', x === b));
  aiRun();
});
$('#aiList').addEventListener('click', e => { const li = e.target.closest('.ai-it'); if (li) aiPick(+li.dataset.k); });
$('#aiDetail').addEventListener('click', e => {
  const b = e.target.closest('[data-rv]'); if (!b || !aiItems[aiSel]) return;
  aiItems[aiSel].rv = b.dataset.rv;
  const nx = aiItems.findIndex(r => !r.rv);
  if (nx >= 0) aiPick(nx); else { aiSel = -1; aiList(); aiDetail(); toast('Tüm kayıtlar incelendi · bordro kesinleştirilebilir'); }
});
$('#aiFinal').onclick = () => {
  const errs = aiItems.filter(r => r.rv === 'err').length;
  aiDone = true; aiList();
  $('#aiFinal').textContent = 'Kesinleştirildi ✓'; $('#aiFinal').classList.add('done');
  $('#aiHead').textContent = 'Aralık 2026 bordrosu uzman onayıyla kesinleştirildi';
  toast(`Bordro kesinleştirildi · ${errs} kayıt düzeltme için işaretlendi`);
};
onEnter.yz = () => setTimeout(() => { if (!aiItems.length && !aiBusy) aiRun(); }, 700);

/* ---------- boot ---------- */
const startId = location.hash.slice(1);
if (startId && ids.includes(startId)) { setTimeout(() => go(ids.indexOf(startId), false), 60); }
onScroll();
setTimeout(onScroll, 100);
})();
