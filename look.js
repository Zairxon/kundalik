// Оформление: свой фон приложения и живые переходы (по образцу «Митти юрак»).
/* ================= СВОЙ ФОН ================= */
// Картинка лежит в IndexedDB, а не в localStorage: там записи ежедневника, и место занимать нельзя.
const WALL_DIMS = [['1', 'wallDim1'], ['2', 'wallDim2'], ['3', 'wallDim3']];
let wallUrl = '';
const wallDim = () => localStorage.getItem(KEY + '.wallDim') || '2';
function wallStore(mode, run) {
  return new Promise((done, fail) => {
    const open = indexedDB.open('kundalik-wall', 1);
    open.onupgradeneeded = () => open.result.createObjectStore('img');
    open.onerror = () => fail(open.error);
    open.onsuccess = () => {
      const tx = open.result.transaction('img', mode), req = run(tx.objectStore('img'));
      tx.oncomplete = () => { open.result.close(); done(req.result); };
      tx.onerror = tx.onabort = () => { open.result.close(); fail(tx.error); };
    };
  });
}
function wallPaint(blob) {
  const root = document.documentElement;
  if (wallUrl) URL.revokeObjectURL(wallUrl);
  wallUrl = blob ? URL.createObjectURL(blob) : '';
  root.classList.toggle('has-wall', !!blob);
  root.dataset.wall = wallDim();
  if (blob) root.style.setProperty('--wall', `url("${wallUrl}")`); else root.style.removeProperty('--wall');
}
// большую фотографию уменьшаем: экрану хватает 1920 точек по длинной стороне
async function wallShrink(file) {
  const img = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const k = Math.min(1, 1920 / Math.max(img.width, img.height, 1)), c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(img.width * k)); c.height = Math.max(1, Math.round(img.height * k));
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); img.close();
  return new Promise((done, fail) => c.toBlob(b => b ? done(b) : fail(new Error('toBlob')), 'image/jpeg', 0.85));
}
const wallBlock = () => `<h3>${t('wallTitle')}</h3><div class="card">
    ${wallUrl ? `<img class="wall-thumb" src="${wallUrl}" alt=""><div class="note">${t('wallDim')}</div>
      <div class="seg wall-seg">${WALL_DIMS.map(([v, k]) => `<button data-walldim="${v}" class="${wallDim() === v ? 'on' : ''}">${t(k)}</button>`).join('')}</div>` : ''}
    <div class="bk-btns"><button class="btn small" id="wallPick">${t(wallUrl ? 'wallOther' : 'wallPick')}</button>
      ${wallUrl ? `<button class="btn ghost small" id="wallReset">${t('wallReset')}</button>` : ''}</div>
    <div class="note">${t('wallNote')}</div><input type="file" id="wallFile" accept="image/*" hidden></div>`;
async function wallSet(file) {
  try {
    const blob = await wallShrink(file);
    await wallStore('readwrite', s => s.put(blob, 'bg'));
    wallPaint(blob); render(); toast(t('wallSaved'));
  } catch (e) { console.warn('wall', e); toast(t('wallBad')); }
}
function wallClick(e) {
  if (e.target.closest('#wallPick')) { $('#wallFile').click(); return true; }
  const d = e.target.closest('[data-walldim]');
  if (d) { localStorage.setItem(KEY + '.wallDim', d.dataset.walldim); document.documentElement.dataset.wall = d.dataset.walldim; render(); return true; }
  if (!e.target.closest('#wallReset')) return false;
  wallStore('readwrite', s => s.delete('bg')).then(() => { wallPaint(null); render(); toast(t('wallBack')); }).catch(() => toast(t('wallBad')));
  return true;
}
function initWall() {
  wallStore('readonly', s => s.get('bg')).then(b => { if (b) { wallPaint(b); if (tab === 'settings') render(); } }).catch(() => { /* хранилище недоступно: остаётся фон темы */ });
}

/* ================= ЖИВЫЕ ПЕРЕХОДЫ ================= */
const EASE = 'cubic-bezier(.22,1,.36,1)';
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches || !Element.prototype.animate;

// где нажали: оттуда раскрываются окна
let fxPoint = null, fxTick = '';
document.addEventListener('pointerdown', e => { if (!e.target.closest('.sheet')) fxPoint = { x: e.clientX, y: e.clientY, t: Date.now() }; }, true);
// какую галочку нажали: после перерисовки она «отпружинит»
document.addEventListener('click', e => {
  const b = e.target.closest('.check,.shop,.hab-chips button,.hab-d button'); fxTick = '';
  if (!b) return;
  const own = b.matches('.shop') ? [] : Object.entries(b.dataset).filter(([, v]) => v), row = own.length ? b : b.closest('.crow,.card');
  const at = own.length ? own : row ? Object.entries(row.dataset).filter(([k]) => k !== 'grp') : [];
  if (!at.length) return;
  fxTick = at.map(([k, v]) => `[data-${k.replace(/[A-Z]/g, c => '-' + c.toLowerCase())}="${CSS.escape(v)}"]`).join('') + (own.length ? '' : ' .check');
}, true);

const sheetFrom = (c, p) => {
  if (!p) return 'translateY(30px) scale(.97)';
  const r = c.getBoundingClientRect();
  return `translate(${Math.round(p.x - r.left - r.width / 2)}px,${Math.round(p.y - r.top - r.height / 2)}px) scale(.15)`;
};
function sheetOpen(bd) {
  document.querySelectorAll('.fx-ghost').forEach(x => x.remove()); // одно окно сменило другое
  if (still()) return;
  const c = bd.firstElementChild;
  bd.fxFrom = fxPoint && Date.now() - fxPoint.t < 1500 ? fxPoint : null;
  bd.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180 });
  c.animate([{ transform: sheetFrom(c, bd.fxFrom), opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: EASE });
}
function sheetClose(bd) {
  if (still() || !bd.isConnected) { bd.remove(); return; }
  const c = bd.firstElementChild, top = c.scrollTop;
  document.activeElement && bd.contains(document.activeElement) && document.activeElement.blur();
  bd.classList.add('fx-ghost'); document.body.appendChild(bd); c.scrollTop = top;
  c.animate([{ transform: 'none', opacity: 1 }, { transform: sheetFrom(c, bd.fxFrom), opacity: 0 }], { duration: 220, easing: 'ease-in', fill: 'forwards' });
  bd.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: 'ease-in', fill: 'forwards' });
  setTimeout(() => bd.remove(), 225);
}

// кольцо замыкается и само рисует галочку: цель достигнута, все дела на сегодня сделаны
function celebrate(text) {
  document.querySelector('.fx-done')?.remove();
  const el = document.createElement('div'); el.className = 'fx-done'; el.setAttribute('role', 'status');
  el.innerHTML = `<div><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28" pathLength="1"/><path d="M19 33l9 9 17-19" pathLength="1"/></svg><b>${esc(text)}</b></div>`;
  document.body.appendChild(el); setTimeout(() => el.remove(), 2000);
}
// кнопка показывает ход дела: спиннер, потом прежний вид
async function busyBtn(b, text, job) {
  if (!b || b.disabled) return;
  const html = b.innerHTML; b.style.minWidth = b.offsetWidth + 'px'; b.disabled = true; b.classList.add('fx-busy');
  b.innerHTML = `<span class="fx-in"><i class="fx-spin"></i>${esc(text)}</span>`;
  try { await job(); } finally { b.disabled = false; b.classList.remove('fx-busy'); b.style.minWidth = ''; b.innerHTML = html; }
}

// перерисовка экрана: новый экран въезжает, на том же экране двигаются только изменения
const TAB_ORDER = ['home', 'goals', 'tasks', 'buy', 'food', 'money', 'settings'], ENTER_MS = 900;
const ROLL = '.total,.m-left b,.h-tn b,.h-ring b,.m-cat>b,.g-cnt,.qv,.hab-s';
const fxSeen = new Map();
let fxScreen = null, fxStart = 0, fxTimer = 0;
const rowsOf = v => { const n = {}; return [...v.querySelectorAll('.crow[data-id],.crow[data-pid]')].map(el => { const k = el.dataset.id || el.dataset.pid; n[k] = (n[k] || 0) + 1; return [k + '#' + n[k], el]; }); };
function fxBefore(v) {
  if (still() || fxScreen !== screenId()) return null;
  return new Map(rowsOf(v).slice(0, 80).map(([k, el]) => [k, el.getBoundingClientRect().top]));
}
function fxAfter(v, was) {
  const now = screenId(), first = fxScreen === null;
  if (now !== fxScreen) {
    const a = TAB_ORDER.indexOf((fxScreen || '').split(':')[0]), b = TAB_ORDER.indexOf(tab);
    fxScreen = now;
    if (!first) {
      fxStart = Date.now(); v.style.setProperty('--dx', a === b ? '0px' : a < b ? '26px' : '-26px'); v.classList.add('enter');
      clearTimeout(fxTimer); fxTimer = setTimeout(() => v.classList.remove('enter'), ENTER_MS);
    }
  }
  // перерисовали посреди появления: продолжаем с того же места
  if (v.classList.contains('enter')) v.style.setProperty('--gd', fxStart - Date.now() + 'ms');
  const quiet = still(), count = new Map();
  v.querySelectorAll(ROLL).forEach(el => {
    const val = el.textContent, label = now.split(':')[0] + (el.closest('[data-id],[data-pid]')?.textContent || el.parentElement.textContent).replace(/[\d\s.,:−-]+/g, '') + el.className;
    const n = count.get(label) || 0; count.set(label, n + 1);
    const key = label + '#' + n, old = fxSeen.get(key); fxSeen.set(key, val);
    if (quiet || old === undefined || old === val || !/\d/.test(val)) return;
    if (getComputedStyle(el).display === 'inline') el.style.display = 'inline-block';
    el.animate([{ transform: 'translateY(.55em)', opacity: 0, filter: 'blur(3px)' }, { transform: 'none', opacity: 1, filter: 'blur(0)' }], { duration: 320, easing: EASE });
  });
  if (was && was.size && !quiet) rowsOf(v).slice(0, 80).forEach(([k, el]) => {
    if (!was.has(k)) { el.animate([{ opacity: 0, transform: 'translateY(-8px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: EASE }); return; }
    const dy = was.get(k) - el.getBoundingClientRect().top;
    if (Math.abs(dy) > 1) el.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 300, easing: EASE });
  });
  if (fxTick && !quiet) v.querySelector(fxTick)?.animate([{ transform: 'scale(.7)' }, { transform: 'scale(1.18,.92)' }, { transform: 'scale(.96,1.05)' }, { transform: 'none' }], { duration: 380, easing: 'ease-out' });
  fxTick = '';
  const i = TAB_ORDER.indexOf(tab), bar = $('#tabs');
  bar.classList.toggle('none', i > 5); if (i < 6) bar.style.setProperty('--t', i);
}
