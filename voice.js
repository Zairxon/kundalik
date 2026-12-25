'use strict';
/* Разбор сказанной фразы: «потратил 50 тысяч на такси», «завтра в 9 позвонить врачу», «Алишер должен мне 500 тысяч».
   Слова сравниваются в латинской записи без апострофов, поэтому кириллица и латиница работают одинаково. */
const VOICE = (() => {
  const TR = { а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'yo',ж:'j',з:'z',и:'i',й:'y',к:'k',л:'l',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'x',ц:'ts',ч:'ch',ш:'sh',щ:'sh',ъ:'',ы:'i',ь:'',э:'e',ю:'yu',я:'ya',ў:'o',қ:'q',ғ:'g',ҳ:'h' };
  const key = w => w.toLowerCase().replace(/[ʻʼ’‘`']/g, '').replace(/[а-яёўқғҳ]/g, c => TR[c] ?? c).replace(/[^a-z0-9:.,]/g, '').replace(/[.,:]+$/, '');
  const NUM = {
    odin:1,odna:1,odnu:1,dva:2,dve:2,tri:3,chetire:4,pyat:5,shest:6,sem:7,vosem:8,devyat:9,desyat:10,odinnadtsat:11,dvenadtsat:12,trinadtsat:13,chetirnadtsat:14,pyatnadtsat:15,shestnadtsat:16,semnadtsat:17,vosemnadtsat:18,devyatnadtsat:19,dvadtsat:20,tridtsat:30,sorok:40,pyatdesyat:50,shestdesyat:60,semdesyat:70,vosemdesyat:80,devyanosto:90,sto:100,dvesti:200,trista:300,chetiresta:400,pyatsot:500,shestsot:600,semsot:700,vosemsot:800,devyatsot:900,poltora:1.5,
    bir:1,ikki:2,uch:3,tort:4,besh:5,olti:6,yetti:7,etti:7,sakkiz:8,toqqiz:9,yigirma:20,ottiz:30,qirq:40,ellik:50,oltmish:60,yetmish:70,etmish:70,sakson:80,toqson:90,
    one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,twelve:12,fifteen:15,twenty:20,thirty:30,forty:40,fifty:50,sixty:60,seventy:70,eighty:80,ninety:90,
  };
  const mult = k => /^(tisyach\w*|tis|ming|thousand|k)$/.test(k) ? 1e3 : /^(million\w*|mln|milyon)$/.test(k) ? 1e6 : 0;
  const isMoney = k => /^(sum|suma|sumov|som|soms|soma|somga)$/.test(k);
  // число, начиная с i-го слова: { v, n — сколько слов, big — был множитель }
  function readNum(K, i, lang) {
    let total = 0, cur = 0, n = 0, big = false, seen = false;
    for (let j = i; j < K.length; j++) {
      const k = K[j]; let v = null;
      if (/^\d+$/.test(k)) {
        if (seen && /^\d{3}$/.test(k) && /^\d{1,3}$/.test(K[j - 1])) { cur = cur * 1000 + +k; n++; continue; } // «50 000»
        if (seen && /^\d+$/.test(K[j - 1])) break;
        v = +k;
      } else if (/^\d{1,3}([.,]\d{3})+$/.test(k)) v = +k.replace(/[.,]/g, '');
      else if (/^\d+[.,]\d{1,2}$/.test(k)) v = +k.replace(',', '.');
      else if (k === 'on' && lang !== 'en') v = 10;
      else if (Object.hasOwn(NUM, k)) v = NUM[k];
      if (v != null) { cur += v; seen = true; n++; continue; }
      if (k === 'yuz' || k === 'hundred') { cur = (cur || 1) * 100; seen = true; n++; continue; }
      if (k === 'yarim' && seen) { cur += 0.5; n++; continue; }
      const m = mult(k);
      if (m && (seen || k !== 'k')) { total += (cur || 1) * m; cur = 0; seen = true; big = true; n++; continue; }
      break;
    }
    return seen ? { v: Math.round((total + cur) * 100) / 100, n, big } : null;
  }
  const WD = [/^(ponedelnik\w*|dushanba\w*|monday)$/, /^(vtornik\w*|seshanba\w*|tuesday)$/, /^(sred[aue]|chorshanba\w*|wednesday)$/, /^(chetverg\w*|payshanba\w*|thursday)$/, /^(pyatnits\w*|juma|jumada|friday)$/, /^(subbot\w*|shanba\w*|saturday)$/, /^(voskresen\w*|yakshanba\w*|sunday)$/];
  const MON = [/^(yanvar\w*|january)$/, /^(fevral\w*|february)$/, /^(mart\w*|march)$/, /^(aprel\w*|april)$/, /^(may|maya|mayda)$/, /^(iyun\w*|june)$/, /^(iyul\w*|july)$/, /^(avgust\w*|august)$/, /^(sent\w*br\w*|september)$/, /^(okt\w*br\w*|october)$/, /^(no\w*br\w*|november)$/, /^(dek\w*br\w*|december)$/];
  const PREP = /^(v|vo|na|k|ko|za|do|o|s|i|va|at|on|for|to|the|by|uchun|soat|kuni|kun|kunga|chisla)$/;
  const FILL = /^(nado|nujno|napomni\w*|eslat\w*|kerak|please|pojaluysta|remind|need|menga|mne|me|iltimos)$/;
  const V = {
    income: /^(poluchil\w*|zarabotal\w*|prishl[ao]|daromad\w*|doxod\w*|received|earned|income)$/, salary: /^(zarplat\w*|oylik\w*|maosh\w*|salary)$/,
    spent: /^(potratil\w*|zaplatil\w*|oplatil\w*|otdal\w*|kupil\w*|rasxod\w*|sarfla\w*|toladim|tolladim|xarajat\w*|spent|paid|bought|oldim)$/,
    buy: /^(kupit|kupi|priobresti|buy|xarid|olish|olishim|olib)$/, debt: /^(doljen|doljna|doljni|dolg\w*|odoljil\w*|zanyal\w*|qarz\w*|owes?|debt)$/,
  };
  const CAT = [
    ['trans', /^(taksi\w*|taxi\w*|benzin\w*|metan\w*|propan\w*|zapravk\w*|avtobus\w*|metro\w*|yoqilgi\w*|proezd\w*|fuel|bus|yolkira\w*)$/],
    ['health', /^(aptek\w*|dorixona\w*|dori|doriga|lekarstv\w*|vrach\w*|doktor\w*|shifokor\w*|analiz\w*|stomatolog\w*|medicine|doctor)$/],
    ['comm', /^(internet\w*|telefon\w*|svyaz|tarif\w*|aloqa\w*|phone)$/],
    ['home', /^(svet|elektr\w*|gaz|gazga|voda|vodu|suv|suvga|kommunal\w*|kvartplat\w*|arend\w*|ijara\w*|remont\w*|rent|svetga)$/],
    ['cloth', /^(odejd\w*|kiyim\w*|obuv\w*|krossovk\w*|kurtk\w*|rubashk\w*|poyabzal\w*|shoes|clothes)$/],
    ['edu', /^(uchyob\w*|ucheb\w*|kurs\w*|knig\w*|kitob\w*|shkol\w*|maktab\w*|kontrakt\w*|repetitor\w*|school|books?)$/],
    ['gift', /^(podar\w*|sovga\w*|gift\w*|toyga|toyana\w*)$/],
    ['fun', /^(kino\w*|kafe\w*|restoran\w*|kontsert\w*|cafe|cinema)$/],
    ['food', /^(produkt\w*|bazar\w*|bozor\w*|magazin\w*|dokon\w*|korzinka\w*|makro|xleb\w*|non|nonga|myas\w*|gosht\w*|molok\w*|sut|sutga|obed\w*|tushlik\w*|ovqat\w*|food|grocer\w*|lunch|yayts\w*|tuxum\w*|frukt\w*|ovosh\w*)$/],
  ];
  function parse(text, today, lang) {
    const words = text.trim().split(/\s+/).filter(w => key(w)), K = words.map(key), used = K.map(() => false);
    const mark = (i, n = 1) => { for (let j = i; j < i + n; j++) used[j] = true; };
    const pad = n => String(n).padStart(2, '0'), [ty, tm, td] = today.split('-').map(Number);
    const plus = n => { const d = new Date(ty, tm - 1, td + n); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
    const r = { date: '', time: '', amount: 0, cat: '', kind: 'task', title: '', dir: 'in', remind: K.some(k => /^(napomni\w*|eslat\w*|remind)$/.test(k)) };
    // дата
    K.forEach((k, i) => {
      if (r.date) return;
      const near = { segodnya: 0, bugun: 0, bugunga: 0, today: 0, zavtra: 1, ertaga: 1, tomorrow: 1, poslezavtra: 2, indinga: 2, vchera: -1, kecha: -1, yesterday: -1 };
      if (Object.hasOwn(near, k)) { r.date = plus(near[k]); mark(i); return; }
      const w = WD.findIndex(x => x.test(k));
      if (w >= 0) { r.date = plus(((w - (new Date(ty, tm - 1, td).getDay() + 6) % 7) + 7) % 7 || 7); mark(i); if (i && /^(v|vo|on)$/.test(K[i - 1])) mark(i - 1); return; }
      const m = MON.findIndex(x => x.test(k));
      if (m >= 0) {
        const j = i && /^\d{1,2}(chi)?$/.test(K[i - 1]) ? i - 1 : /^\d{1,2}$/.test(K[i + 1] || '') ? i + 1 : -1;
        if (j < 0) return;
        const d = parseInt(K[j]), y = m + 1 < tm || (m + 1 === tm && d < td) ? ty + 1 : ty;
        if (d < 1 || d > new Date(y, m + 1, 0).getDate()) return;
        r.date = `${y}-${pad(m + 1)}-${pad(d)}`; mark(i); mark(j);
      }
    });
    // время
    const pm = /^(vechera|vecherom|dnya|kechqurun|kechki|kechasi|pm|tushdan|evening|afternoon)$/, am = /^(utra|utrom|ertalab|nochi|am|morning)$/;
    for (let i = 0; i < K.length && !r.time; i++) {
      if (used[i]) continue;
      let h = -1, mi = 0, n = 0, from = i;
      const pre = /^(v|vo|k|ko|soat|at)$/.test(K[i - 1] || '');
      let mt = K[i].match(/^(\d{1,2}):(\d{2})(da|ga)?$/) || (pre && K[i].match(/^(\d{1,2})\.(\d{2})$/));
      if (mt) { h = +mt[1]; mi = +mt[2]; n = 1; }
      else if (pre) {
        const x = /^\d{1,2}(da|ga)$/.test(K[i]) ? { v: parseInt(K[i]), n: 1 } : readNum(K, i, lang);
        if (x && !x.big && Number.isInteger(x.v) && x.v < 24 && !isMoney(K[i + x.n] || '')) {
          h = x.v; n = x.n;
          if (/^\d{2}$/.test(K[i + n] || '') && +K[i + n] < 60) { mi = +K[i + n]; n++; }
        }
      }
      if (h < 0 || h > 23 || mi > 59) continue;
      if (pre) { from = i - 1; n++; }
      while (/^(chasov|chasa|chas|da|ga|oclock)$/.test(K[from + n] || '')) n++;
      const p = K.findIndex((k, j) => !used[j] && (pm.test(k) || am.test(k)));
      if (p >= 0) { if (pm.test(K[p]) && h < 12) h += 12; mark(p); }
      r.time = `${pad(h)}:${pad(mi)}`; mark(from, n);
    }
    // сумма: со словом «тысяч/сум» или от 1000
    for (let i = 0; i < K.length; i++) {
      if (used[i]) continue;
      const x = readNum(K, i, lang); if (!x) continue;
      const cur = isMoney(K[i + x.n] || '');
      if (x.v > 0 && (x.big || cur || x.v >= 1000)) { r.amount = Math.round(x.v); mark(i, x.n + (cur ? 1 : 0)); break; }
      i += x.n - 1;
    }
    const has = re => K.some(k => re.test(k)), drop = re => K.forEach((k, i) => { if (re.test(k)) used[i] = true; });
    if (r.amount && has(V.debt)) {
      r.kind = 'debt'; r.dir = has(/^(ya|men|i|zanyal\w*|qarzdorman|oldim)$/) && !has(/^(mne|menga|me)$/) ? 'out' : 'in';
      drop(V.debt); drop(/^(ya|men|i|mne|menga|me|u|oldim|berdim|dal|is|am|kerak|qaytar\w*)$/);
    } else if (r.amount && (has(V.income) || has(V.salary))) { r.kind = 'income'; drop(V.income); }
    else if (has(V.spent) && (r.amount || !r.date || r.date <= today)) { r.kind = 'expense'; drop(V.spent); drop(/^(sotib|qildim)$/); }
    else if (has(V.buy) || K.includes('sotib')) { r.kind = 'buy'; drop(V.buy); drop(/^(sotib)$/); }
    else if (r.amount && (!r.date || r.date <= today) && !r.time) r.kind = 'expense';
    if (r.kind === 'expense' || r.kind === 'buy') r.cat = (CAT.find(([, re]) => has(re)) || ['other'])[0];
    let rest = words.map((w, i) => [w, K[i], used[i]]).filter(x => !x[2] && !FILL.test(x[1]));
    while (rest.length && PREP.test(rest[0][1])) rest.shift();
    while (rest.length && PREP.test(rest[rest.length - 1][1])) rest.pop();
    let title = rest.map(x => x[0]).join(' ').replace(/[.,;:]+$/, '');
    if (r.kind === 'expense' && /^uz/.test(lang)) title = title.replace(/(\S{3,})(ga|га)$/i, '$1');
    r.title = title && title[0].toUpperCase() + title.slice(1);
    return r;
  }
  // какие продукты из справочника названы: names — [{id, names: [..]}]
  function findProducts(text, list) {
    const W = text.trim().split(/\s+/).map(key);
    return list.filter(p => p.names.some(n => { const k = n.trim().split(/\s+/).map(key).filter(Boolean); return k.length && k.every(x => W.some(w => x.length < 5 ? w === x : w.startsWith(x.slice(0, Math.max(4, x.length - 2))))); })).map(p => p.id);
  }
  return { parse, findProducts };
})();
if (typeof module !== 'undefined') module.exports = VOICE;
