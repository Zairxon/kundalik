'use strict';
/* Общий список продуктов с семьёй. Делятся только продукты и список покупок; цены, расходы и задачи остаются на телефоне.
   Доступ по коду списка. fam: { code, dev, name, since, sh: {ключ: последнее согласованное состояние}, who, members, at } */
const FAM_URL = 'https://tzxflegbfqqdbzdnhbnz.supabase.co/rest/v1/rpc/', FAM_KEY = 'sb_publishable_frJydxYBSrHlE7CB7LPXZg_Ar_3YVWn';
let fam = null; try { fam = JSON.parse(localStorage.getItem('kundalik.v1.fam')); } catch { /* не подключён */ }
let famTm = 0, famBusy = false, famAgain = false, famErr = '';
const famSave = () => fam ? localStorage.setItem(KEY + '.fam', JSON.stringify(fam)) : localStorage.removeItem(KEY + '.fam');
const famCode = c => c.slice(0, 5) + '-' + c.slice(5);
const famClean = c => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const famKeyOf = p => p.sid || p.id;
const famState = p => ({ n: (p.name || '').slice(0, 80), u: p.unit, pc: p.pc || 'other', l: p.inList ? 1 : 0, q: +p.qty || 1, g: p.inList && p.got ? 1 : 0 });
const famStr = d => JSON.stringify([d.n, d.u, d.pc, d.l, d.q, d.g]);
async function famRpc(fn, body) {
  const c = new AbortController(), tm = setTimeout(() => c.abort(), 12000);
  try {
    const r = await fetch(FAM_URL + fn, { method: 'POST', signal: c.signal, headers: { apikey: FAM_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (!r.ok) throw Error('http ' + r.status);
    return await r.json();
  } finally { clearTimeout(tm); }
}
// что изменилось у меня после последней сверки
function famDiff() {
  const out = [], seen = new Set();
  S.products.forEach(p => {
    const k = famKeyOf(p), d = famState(p), old = fam.sh[k]; seen.add(k);
    if (old ? old !== famStr(d) : p.inList) out.push({ id: k, d });
  });
  // удалённый у меня продукт убираем из общего списка
  Object.entries(fam.sh).forEach(([k, v]) => { if (seen.has(k)) return; const a = JSON.parse(v); if (a[3]) out.push({ id: k, d: { n: a[0], u: a[1], pc: a[2], l: 0, q: 1, g: 0 } }); });
  return out.slice(0, 300);
}
function famFind(id, d) {
  const p = S.products.find(x => famKeyOf(x) === id); if (p) return p;
  if (!d.n) return null;
  // тот же продукт, заведённый на двух телефонах отдельно: все сходятся на меньшем ключе
  const n = d.n.trim().toLowerCase(), same = S.products.find(x => (x.name ? [x.name] : Object.values(x.names || {})).some(y => y.toLowerCase() === n));
  if (!same) return null;
  if (id < famKeyOf(same)) { delete fam.sh[famKeyOf(same)]; same.sid = id; return same; }
  return 'skip';
}
// принять чужие изменения; join — первое подключение: мой список и общий складываются
function famApply(rows, sent, join) {
  const news = { add: [], got: [], who: '' }; let changed = false;
  rows.forEach(r => {
    const d = r && r.d; if (!d || !/^[\w-]{1,40}$/.test(r.id)) return;
    d.n = String(d.n || '').slice(0, 80); d.u = UNITS[d.u] ? d.u : 'pcs'; d.pc = String(d.pc || 'other').slice(0, 40); d.q = +d.q > 0 ? +d.q : 1; d.l = d.l ? 1 : 0; d.g = d.g ? 1 : 0;
    const str = famStr(d), known = fam.sh[r.id]; let p = famFind(r.id, d);
    if (p === 'skip') return;
    const mine = p ? famStr(famState(p)) : '';
    // пока шёл запрос, я это уже поменял: моё уйдёт следующим
    if (p && !join && known && mine !== known && mine !== str) return;
    fam.sh[r.id] = str; fam.who[r.id] = String(r.who || '').slice(0, 30);
    if (mine === str || (join && p && p.inList && !d.l)) return;
    if (!p) {
      if (!d.l) return;
      const seed = seedProducts().find(x => x.id === r.id);
      if (!seed && !d.n) { delete fam.sh[r.id]; return; }
      p = seed || { id: r.id, names: null, prices: {}, pdates: {}, hist: {} }; S.products.push(p);
    }
    const was = p.inList, wasGot = p.got;
    if (d.n && d.n !== prodName(p)) p.name = d.n;
    p.unit = d.u; p.pc = d.pc; p.inList = !!d.l; p.qty = d.l ? d.q : 1; p.got = !!d.g; changed = true;
    if (r.who !== fam.name) { if (!was && p.inList && !p.got) { news.add.push(prodName(p)); news.who = r.who; } else if (!wasGot && p.got) { news.got.push(prodName(p)); news.who = r.who; } }
  });
  if (changed) {
    localStorage.setItem(KEY, JSON.stringify(S));
    if ((tab === 'food' && foodSeg === 'list') || (tab === 'tasks' && taskSeg === 'today') || tab === 'home') render();
    const l = news.add.length ? news.add : news.got;
    if (l.length && !join) toast(t(news.add.length ? 'fAdded' : 'fGot', news.who, l.slice(0, 3).join(', ') + (l.length > 3 ? '…' : '')));
  }
}
async function famSync(join) {
  if (!fam) return ''; if (famBusy) { famAgain = true; return ''; }
  famBusy = true; const my = fam, sent = join ? [] : famDiff(), before = famErr;
  try {
    const r = await famRpc('kundalik_sync', { p_code: my.code, p_dev: my.dev, p_name: my.name, p_since: my.since, p_items: sent });
    if (fam !== my) return '';
    if (r.err) { famErr = r.err; return r.err; }
    famErr = '';
    sent.forEach(x => { my.sh[x.id] = famStr(x.d); });
    // свои же строки вернутся с тем же состоянием, если их никто не перебил
    famApply(r.items, sent, join);
    my.since = r.seq; my.members = r.members.map(String); my.at = Date.now(); famSave();
    if (join || famDiff().length) famAgain = true;
    return '';
  } catch { famErr = 'net'; return 'net'; } finally {
    famBusy = false;
    if (famErr !== before && tab === 'food' && foodSeg === 'list') render();
    if (famAgain && !famErr) { famAgain = false; clearTimeout(famTm); famTm = setTimeout(famSync, 300); }
  }
}
function famTouch() { if (fam && famDiff().length) { clearTimeout(famTm); famTm = setTimeout(famSync, 500); } }
// после восстановления копии списки складываются заново, чтобы старая копия не затёрла общий список
function famReset() { if (fam) { fam.since = 0; fam.sh = {}; famSave(); famSync(true); } }
async function famStart(name, code) {
  const dev = uid() + uid();
  try {
    if (!code) { const r = await famRpc('kundalik_create', {}); if (!r.code) return 'net'; code = r.code; }
  } catch { return 'net'; }
  fam = { code, dev: dev.replace(/\W/g, '').slice(0, 40), name, since: 0, sh: {}, who: {}, members: [], at: 0 };
  while (famBusy) await new Promise(r => setTimeout(r, 100));
  const e = await famSync(true);
  if (e) { fam = null; famErr = ''; famSave(); return e; }
  famSave(); render(); return '';
}
const famErrText = e => t({ code: 'fBadCode', full: 'fFull' }[e] || 'fNoNet');
function famForm(isJoin, v = {}) {
  const fields = [{ key: 'name', type: 'text', label: t('fMyName'), value: v.name, required: true }];
  if (isJoin) fields.push({ key: 'code', type: 'text', label: t('fCode'), value: v.code, required: true });
  openForm({
    title: t(isJoin ? 'fJoin' : 'fCreate'), fields,
    check: x => isJoin && famClean(x.code).length !== 10 ? { code: t('fBadLen') } : {},
    onSave: async x => {
      toast(t('fWait'));
      const e = await famStart(x.name.slice(0, 30), isJoin ? famClean(x.code) : '');
      if (e) { toast(famErrText(e)); return famForm(isJoin, x); }
      toast(t('fOn')); famSheet();
    },
  });
}
function famSheet() {
  if (!fam) return void sheet(`<h4>${t('fTitle')}</h4><p class="msg">${t('fAbout')}</p>
    <div class="fam-btns"><button class="btn" data-a="new">${t('fCreate')}</button><button class="btn ghost" data-a="join">${t('fJoin')}</button><button class="btn ghost" data-a="no">${t('cancel')}</button></div>`, (el, close) => {
    el.querySelector('[data-a=new]').onclick = () => { close(); famForm(false); };
    el.querySelector('[data-a=join]').onclick = () => { close(); famForm(true); };
    el.querySelector('[data-a=no]').onclick = close;
  });
  sheet(`<h4>${t('fTitle')}</h4><p class="msg">${t('fGive')}</p><div class="fam-code">${esc(famCode(fam.code))}</div>
    <div class="note" style="margin:10px 2px">${t('fMembers')}: <b>${fam.members.map(esc).join(', ')}</b></div>${famErr ? `<div class="err">${famErrText(famErr)}</div>` : ''}
    <div class="fam-btns"><button class="btn" data-a="send">${t('fSend')}</button><button class="btn ghost danger-t" data-a="out">${t('fLeave')}</button><button class="btn ghost" data-a="ok">${t('fClose')}</button></div>`, (el, close) => {
    el.querySelector('[data-a=ok]').onclick = close;
    el.querySelector('[data-a=send]').onclick = async () => {
      const text = t('fInvite', famCode(fam.code)) + '\nhttps://zairxon.github.io/kundalik/';
      try {
        if (NATIVE) await window.Capacitor.Plugins.Share.share({ text });
        else if (navigator.share) await navigator.share({ text });
        else { await navigator.clipboard.writeText(text); toast(t('fCopied')); }
      } catch { /* окно отправки закрыли */ }
    };
    el.querySelector('[data-a=out]').onclick = async () => {
      close();
      if (!await confirmBox({ title: t('fLeave'), msg: t(fam.members.length > 1 ? 'fLeaveAsk' : 'fLeaveLast'), ok: t('fLeave') })) return;
      const f = fam;
      try { await famRpc('kundalik_leave', { p_code: f.code, p_dev: f.dev }); } catch { return toast(t('fNoNet')); }
      fam = null; famErr = ''; famSave(); render(); toast(t('fOff'));
    };
  });
}
const famBar = () => `<button class="card fam-bar" id="famBar"><span>👪</span><span class="fam-t"><b>${t('fTitle')}</b><small class="${famErr ? 'late' : ''}">${fam ? famErr ? famErrText(famErr) : esc(fam.members.join(', ')) : t('fOffer')}</small></span>${ICON.right}</button>`;
const famWho = p => { const w = fam && fam.who[famKeyOf(p)]; return w && w !== fam.name ? `<small class="fam-who">${esc(w)}</small>` : ''; };
let famLast = 0;
function famLoop() {
  if (!fam || document.hidden) return;
  const fast = (tab === 'food' && foodSeg === 'list') || (tab === 'tasks' && taskSeg === 'today') || tab === 'home';
  if (Date.now() - famLast < (famErr ? 20000 : fast ? 4000 : 30000)) return;
  famLast = Date.now(); famSync();
}
window.addEventListener('online', () => { famLast = 0; famLoop(); });
