'use strict';
const APP_VERSION = '1.0.0';
const SITE = 'https://zairxon.github.io/kundalik/';
const APK_URL = 'https://github.com/Zairxon/kundalik/releases/download/latest/kundalik.apk';
const NATIVE = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());

/* ================= I18N ================= */
const LANGS = [
  ['uzc', 'Ўзбекча (кирилл)'],
  ['uzl', "O'zbekcha (lotin)"],
  ['ru', 'Русский'],
  ['en', 'English'],
];
const T = {
  tabGoals:     {ru:'Цели', uzc:'Мақсадлар', uzl:'Maqsadlar', en:'Goals'},
  tabTasks:     {ru:'Задачи', uzc:'Вазифалар', uzl:'Vazifalar', en:'Tasks'},
  tabBuy:       {ru:'Покупки', uzc:'Харидлар', uzl:'Xaridlar', en:'Purchases'},
  tabMoney:     {ru:'Расходы', uzc:'Харажатлар', uzl:'Xarajatlar', en:'Expenses'},
  tabSettings:  {ru:'Настройки', uzc:'Созламалар', uzl:'Sozlamalar', en:'Settings'},
  goalsTitle:   {ru:'Долгосрочные планы', uzc:'Узоқ муддатли режалар', uzl:'Uzoq muddatli rejalar', en:'Long-term plans'},
  tasksTitle:   {ru:'Краткосрочные планы', uzc:'Қисқа муддатли режалар', uzl:'Qisqa muddatli rejalar', en:'Short-term plans'},
  buyTitle:     {ru:'Плановые покупки', uzc:'Режалаштирилган харидлар', uzl:'Rejalashtirilgan xaridlar', en:'Planned purchases'},
  moneyTitle:   {ru:'Расходы по категориям', uzc:'Тоифалар бўйича харажатлар', uzl:"Toifalar bo'yicha xarajatlar", en:'Expenses by category'},
  updateAvailable:{ru:'Есть обновление', uzc:'Янгиланиш бор', uzl:'Yangilanish bor', en:'Update available'},
  updateNow:    {ru:'Обновить', uzc:'Янгилаш', uzl:'Yangilash', en:'Update'},
  checkUpdate:  {ru:'Проверить обновления', uzc:'Янгиланишни текшириш', uzl:'Yangilanishni tekshirish', en:'Check for updates'},
  upToDate:     {ru:'У вас последняя версия', uzc:'Сизда охирги версия', uzl:'Sizda oxirgi versiya', en:'You have the latest version'},
  noNet:        {ru:'Нет связи с сервером, проверка не удалась', uzc:'Сервер билан алоқа йўқ, текшириб бўлмади', uzl:"Server bilan aloqa yo'q, tekshirib bo'lmadi", en:'No connection, could not check'},
  version:      {ru:'Версия', uzc:'Версия', uzl:'Versiya', en:'Version'},
  language:     {ru:'Язык', uzc:'Тил', uzl:'Til', en:'Language'},
  save:         {ru:'Сохранить', uzc:'Сақлаш', uzl:'Saqlash', en:'Save'},
  cancel:       {ru:'Отмена', uzc:'Бекор қилиш', uzl:'Bekor qilish', en:'Cancel'},
  del:          {ru:'Удалить', uzc:'Ўчириш', uzl:"O'chirish", en:'Delete'},
  fName:        {ru:'Название', uzc:'Номи', uzl:'Nomi', en:'Title'},
  fNote:        {ru:'Заметка', uzc:'Изоҳ', uzl:'Izoh', en:'Note'},
  fDeadline:    {ru:'Срок', uzc:'Муддат', uzl:'Muddat', en:'Deadline'},
  fDate:        {ru:'Дата', uzc:'Сана', uzl:'Sana', en:'Date'},
  fPriority:    {ru:'Приоритет', uzc:'Муҳимлик', uzl:'Muhimlik', en:'Priority'},
  fPrice:       {ru:'Примерная цена', uzc:'Тахминий нарх', uzl:'Taxminiy narx', en:'Estimated price'},
  fAmount:      {ru:'Сумма', uzc:'Сумма', uzl:'Summa', en:'Amount'},
  fCategory:    {ru:'Категория', uzc:'Тоифа', uzl:'Toifa', en:'Category'},
  fProgress:    {ru:'Прогресс', uzc:'Бажарилиши', uzl:'Bajarilishi', en:'Progress'},
  prLow:        {ru:'Низкий', uzc:'Паст', uzl:'Past', en:'Low'},
  prMid:        {ru:'Средний', uzc:'Ўрта', uzl:"O'rta", en:'Medium'},
  prHigh:       {ru:'Высокий', uzc:'Юқори', uzl:'Yuqori', en:'High'},
  newGoal:      {ru:'Новая цель', uzc:'Янги мақсад', uzl:'Yangi maqsad', en:'New goal'},
  editGoal:     {ru:'Изменить цель', uzc:'Мақсадни таҳрирлаш', uzl:'Maqsadni tahrirlash', en:'Edit goal'},
  newTask:      {ru:'Новая задача', uzc:'Янги вазифа', uzl:'Yangi vazifa', en:'New task'},
  editTask:     {ru:'Изменить задачу', uzc:'Вазифани таҳрирлаш', uzl:'Vazifani tahrirlash', en:'Edit task'},
  newBuy:       {ru:'Новая покупка', uzc:'Янги харид', uzl:'Yangi xarid', en:'New purchase'},
  editBuy:      {ru:'Изменить покупку', uzc:'Харидни таҳрирлаш', uzl:'Xaridni tahrirlash', en:'Edit purchase'},
  newExpense:   {ru:'Новый расход', uzc:'Янги харажат', uzl:'Yangi xarajat', en:'New expense'},
  editExpense:  {ru:'Изменить расход', uzc:'Харажатни таҳрирлаш', uzl:'Xarajatni tahrirlash', en:'Edit expense'},
  sOverdue:     {ru:'Просрочено', uzc:'Муддати ўтган', uzl:"Muddati o'tgan", en:'Overdue'},
  sToday:       {ru:'Сегодня', uzc:'Бугун', uzl:'Bugun', en:'Today'},
  sUpcoming:    {ru:'Предстоящие', uzc:'Келгуси', uzl:'Kelgusi', en:'Upcoming'},
  sNoDate:      {ru:'Без даты', uzc:'Санасиз', uzl:'Sanasiz', en:'No date'},
  sDone:        {ru:'Выполнено', uzc:'Бажарилди', uzl:'Bajarildi', en:'Done'},
  goalsActive:  {ru:'В работе', uzc:'Жараёнда', uzl:'Jarayonda', en:'In progress'},
  goalsDone:    {ru:'Достигнуто', uzc:'Эришилди', uzl:'Erishildi', en:'Achieved'},
  buyPlanned:   {ru:'В планах', uzc:'Режада', uzl:'Rejada', en:'Planned'},
  buyBought:    {ru:'Куплено', uzc:'Сотиб олинди', uzl:'Sotib olindi', en:'Bought'},
  buyTotal:     {ru:'Нужно на покупки', uzc:'Харидлар учун керак', uzl:'Xaridlar uchun kerak', en:'Needed for purchases'},
  emptyGoals:   {ru:'Пока нет целей. Нажмите «+», чтобы добавить первую.', uzc:'Ҳозирча мақсад йўқ. Биринчисини қўшиш учун «+» ни босинг.', uzl:"Hozircha maqsad yo'q. Birinchisini qo'shish uchun «+» ni bosing.", en:'No goals yet. Tap “+” to add the first one.'},
  emptyTasks:   {ru:'Задач нет. Нажмите «+», чтобы запланировать.', uzc:'Вазифа йўқ. Режалаштириш учун «+» ни босинг.', uzl:"Vazifa yo'q. Rejalashtirish uchun «+» ni bosing.", en:'No tasks. Tap “+” to plan one.'},
  emptyBuy:     {ru:'Список покупок пуст. Нажмите «+».', uzc:'Харидлар рўйхати бўш. «+» ни босинг.', uzl:"Xaridlar ro'yxati bo'sh. «+» ni bosing.", en:'Shopping list is empty. Tap “+”.'},
  emptyMoney:   {ru:'В этом месяце расходов нет', uzc:'Бу ойда харажат йўқ', uzl:"Bu oyda xarajat yo'q", en:'No expenses this month'},
  monthTotal:   {ru:'Итого за месяц', uzc:'Ой бўйича жами', uzl:"Oy bo'yicha jami", en:'Month total'},
  records:      {ru:'Записи', uzc:'Ёзувлар', uzl:'Yozuvlar', en:'Records'},
  confirmTitle: {ru:'Удаление', uzc:'Ўчириш', uzl:"O'chirish", en:'Delete'},
  confirmDel:   {ru:'Удалить «%s»? Это действие нельзя отменить.', uzc:'«%s» ўчирилсинми? Буни қайтариб бўлмайди.', uzl:"«%s» o'chirilsinmi? Buni qaytarib bo'lmaydi.", en:'Delete “%s”? This cannot be undone.'},
  tSavedGoal:   {ru:'Цель «%s» сохранена', uzc:'«%s» мақсади сақланди', uzl:'«%s» maqsadi saqlandi', en:'Goal “%s” saved'},
  tSavedTask:   {ru:'Задача «%s» сохранена', uzc:'«%s» вазифаси сақланди', uzl:'«%s» vazifasi saqlandi', en:'Task “%s” saved'},
  tSavedBuy:    {ru:'Покупка «%s» добавлена в план', uzc:'«%s» харид режасига қўшилди', uzl:"«%s» xarid rejasiga qo'shildi", en:'Purchase “%s” added to plan'},
  tSavedExp:    {ru:'Расход %s записан', uzc:'%s харажат ёзилди', uzl:'%s xarajat yozildi', en:'Expense of %s recorded'},
  tDeleted:     {ru:'«%s» удалено', uzc:'«%s» ўчирилди', uzl:"«%s» o'chirildi", en:'“%s” deleted'},
  tTaskDone:    {ru:'Задача «%s» выполнена', uzc:'«%s» вазифаси бажарилди', uzl:'«%s» vazifasi bajarildi', en:'Task “%s” completed'},
  tGoalDone:    {ru:'Цель «%s» достигнута!', uzc:'«%s» мақсадига эришилди!', uzl:'«%s» maqsadiga erishildi!', en:'Goal “%s” achieved!'},
  tBought:      {ru:'«%s» отмечено как купленное', uzc:'«%s» сотиб олинган деб белгиланди', uzl:'«%s» sotib olingan deb belgilandi', en:'“%s” marked as bought'},
  askExpTitle:  {ru:'Записать в расходы?', uzc:'Харажатга ёзилсинми?', uzl:'Xarajatga yozilsinmi?', en:'Add to expenses?'},
  askExp:       {ru:'Покупка «%s» сделана. Записать её в расходы?', uzc:'«%s» сотиб олинди. Харажатларга ёзилсинми?', uzl:'«%s» sotib olindi. Xarajatlarga yozilsinmi?', en:'“%s” is bought. Record it as an expense?'},
  addExp:       {ru:'Записать', uzc:'Ёзиш', uzl:'Yozish', en:'Record'},
  skip:         {ru:'Не надо', uzc:'Керак эмас', uzl:'Kerak emas', en:'No thanks'},
  errName:      {ru:'Введите название', uzc:'Номини киритинг', uzl:'Nomini kiriting', en:'Enter a title'},
  errAmount:    {ru:'Введите сумму больше нуля', uzc:'Нолдан катта сумма киритинг', uzl:'Noldan katta summa kiriting', en:'Enter an amount above zero'},
  choose:       {ru:'Выберите', uzc:'Танланг', uzl:'Tanlang', en:'Choose'},
  todayBtn:     {ru:'Сегодня', uzc:'Бугун', uzl:'Bugun', en:'Today'},
  clear:        {ru:'Очистить', uzc:'Тозалаш', uzl:'Tozalash', en:'Clear'},
  categories:   {ru:'Категории расходов', uzc:'Харажат тоифалари', uzl:'Xarajat toifalari', en:'Expense categories'},
  addCategory:  {ru:'Добавить категорию', uzc:'Тоифа қўшиш', uzl:"Toifa qo'shish", en:'Add category'},
  catName:      {ru:'Название категории', uzc:'Тоифа номи', uzl:'Toifa nomi', en:'Category name'},
  tCatAdded:    {ru:'Категория «%s» добавлена', uzc:'«%s» тоифаси қўшилди', uzl:"«%s» toifasi qo'shildi", en:'Category “%s” added'},
  catInUse:     {ru:'В категории «%s» есть расходы (%n). Они перейдут в «Прочее». Удалить категорию?', uzc:'«%s» тоифасида харажатлар бор (%n). Улар «Бошқа»га ўтади. Тоифа ўчирилсинми?', uzl:"«%s» toifasida xarajatlar bor (%n). Ular «Boshqa»ga o'tadi. Toifa o'chirilsinmi?", en:'Category “%s” has %n expenses. They will move to “Other”. Delete category?'},
  backup:       {ru:'Резервная копия', uzc:'Захира нусха', uzl:'Zaxira nusxa', en:'Backup'},
  exportBtn:    {ru:'Сохранить в файл', uzc:'Файлга сақлаш', uzl:'Faylga saqlash', en:'Save to file'},
  importBtn:    {ru:'Загрузить из файла', uzc:'Файлдан юклаш', uzl:'Fayldan yuklash', en:'Load from file'},
  importAsk:    {ru:'Текущие данные будут заменены данными из файла. Продолжить?', uzc:'Жорий маълумотлар файлдагилар билан алмаштирилади. Давом этилсинми?', uzl:"Joriy ma'lumotlar fayldagilar bilan almashtiriladi. Davom etilsinmi?", en:'Current data will be replaced with the file contents. Continue?'},
  importTitle:  {ru:'Загрузка копии', uzc:'Нусхани юклаш', uzl:'Nusxani yuklash', en:'Restore backup'},
  importOk:     {ru:'Данные загружены из файла', uzc:'Маълумотлар файлдан юкланди', uzl:"Ma'lumotlar fayldan yuklandi", en:'Data restored from file'},
  importBad:    {ru:'Этот файл не подходит: это не копия ежедневника', uzc:'Бу файл мос эмас: бу кундалик нусхаси эмас', uzl:'Bu fayl mos emas: bu kundalik nusxasi emas', en:'This file is not a planner backup'},
  exportOk:     {ru:'Копия сохранена в файл', uzc:'Нусха файлга сақланди', uzl:'Nusxa faylga saqlandi', en:'Backup saved to file'},
  continueBtn:  {ru:'Продолжить', uzc:'Давом этиш', uzl:'Davom etish', en:'Continue'},
  langChanged:  {ru:'Язык интерфейса: Русский', uzc:'Интерфейс тили: Ўзбекча (кирилл)', uzl:"Interfeys tili: O'zbekcha (lotin)", en:'Interface language: English'},
  noCat:        {ru:'Без категории', uzc:'Тоифасиз', uzl:'Toifasiz', en:'No category'},
  downloadApk:  {ru:'Скачать приложение для Android (APK)', uzc:'Android учун иловани юклаб олиш (APK)', uzl:'Android uchun ilovani yuklab olish (APK)', en:'Download the Android app (APK)'},
  apkUpdate:    {ru:'Скачивается новая версия APK — установите её поверх, данные сохранятся', uzc:'APK нинг янги версияси юкланмоқда — устидан ўрнатинг, маълумотлар сақланади', uzl:"APK ning yangi versiyasi yuklanmoqda — ustidan o'rnating, ma'lumotlar saqlanadi", en:'Downloading the new APK — install it over the old one, your data stays'},
  sum:          {ru:'сум', uzc:'сўм', uzl:"so'm", en:'sum'},
};
const MONTHS = {
  ru:['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'],
  uzc:['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'],
  uzl:['Yanvar','Fevral','Mart','Aprel','May','Iyun','Iyul','Avgust','Sentabr','Oktabr','Noyabr','Dekabr'],
  en:['January','February','March','April','May','June','July','August','September','October','November','December'],
};
const WD_SHORT = {
  ru:['Пн','Вт','Ср','Чт','Пт','Сб','Вс'], uzc:['Ду','Се','Чо','Па','Жу','Ша','Як'],
  uzl:['Du','Se','Cho','Pa','Ju','Sha','Ya'], en:['Mo','Tu','We','Th','Fr','Sa','Su'],
};
const WD_FULL = {
  ru:['Понедельник','Вторник','Среда','Четверг','Пятница','Суббота','Воскресенье'],
  uzc:['Душанба','Сешанба','Чоршанба','Пайшанба','Жума','Шанба','Якшанба'],
  uzl:['Dushanba','Seshanba','Chorshanba','Payshanba','Juma','Shanba','Yakshanba'],
  en:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],
};
const DEFAULT_CATS = [
  ['food',   '#c2643b', {ru:'Продукты', uzc:'Озиқ-овқат', uzl:"Oziq-ovqat", en:'Groceries'}],
  ['trans',  '#4f7fa8', {ru:'Транспорт', uzc:'Транспорт', uzl:'Transport', en:'Transport'}],
  ['home',   '#8a6bb0', {ru:'Дом и коммунальные', uzc:'Уй ва коммунал', uzl:'Uy va kommunal', en:'Home & utilities'}],
  ['health', '#4f8a5b', {ru:'Здоровье', uzc:'Саломатлик', uzl:'Salomatlik', en:'Health'}],
  ['cloth',  '#c9922e', {ru:'Одежда', uzc:'Кийим', uzl:'Kiyim', en:'Clothing'}],
  ['comm',   '#3b9a9a', {ru:'Связь и интернет', uzc:'Алоқа ва интернет', uzl:'Aloqa va internet', en:'Phone & internet'}],
  ['fun',    '#c0453a', {ru:'Отдых и развлечения', uzc:'Дам олиш', uzl:'Dam olish', en:'Leisure'}],
  ['edu',    '#5a6fd0', {ru:'Образование', uzc:'Таълим', uzl:"Ta'lim", en:'Education'}],
  ['gift',   '#d0688f', {ru:'Подарки', uzc:'Совғалар', uzl:"Sovg'alar", en:'Gifts'}],
  ['other',  '#8a8176', {ru:'Прочее', uzc:'Бошқа', uzl:'Boshqa', en:'Other'}],
];
const COLORS = ['#c2643b','#4f7fa8','#8a6bb0','#4f8a5b','#c9922e','#3b9a9a','#c0453a','#5a6fd0','#d0688f','#7a8a3b','#a8704f'];

/* ================= STATE ================= */
const KEY = 'kundalik.v1';
function freshState() {
  return {
    lang: 'ru', goals: [], tasks: [], buys: [], expenses: [],
    cats: DEFAULT_CATS.map(([id, color, names]) => ({ id, color, names })),
  };
}
let S;
try { S = JSON.parse(localStorage.getItem(KEY)) || freshState(); } catch { S = freshState(); }
const persist = () => localStorage.setItem(KEY, JSON.stringify(S));
let tab = localStorage.getItem(KEY + '.tab') || 'tasks';
let monthCursor = (() => { const d = new Date(); return { y: d.getFullYear(), m: d.getMonth() }; })();

const t = (k, ...a) => {
  let s = (T[k] && (T[k][S.lang] || T[k].ru)) || k;
  a.forEach(v => { s = s.replace(/%[sn]/, v); });
  return s;
};
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const todayIso = () => iso(new Date());
const fmtDate = s => { if (!s) return ''; const [y, m, d] = s.split('-'); return `${d}.${m}.${y}`; };
const fmtMoney = n => Math.round(n || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ' + t('sum');
const catName = c => c ? (c.name || c.names[S.lang] || c.names.ru) : t('noCat');
const catById = id => S.cats.find(c => c.id === id);
const $ = s => document.querySelector(s);

const ICON = {
  edit: '<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
  del: '<svg viewBox="0 0 24 24"><path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/></svg>',
  cal: '<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/></svg>',
  down: '<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>',
  left: '<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>',
  right: '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
};

/* ================= UI PRIMITIVES ================= */
function toast(msg) {
  const el = $('#toast'); el.textContent = msg; el.classList.add('show');
  clearTimeout(toast.tm); toast.tm = setTimeout(() => el.classList.remove('show'), 2600);
}
function closePopups() { document.querySelectorAll('.dd,.cal').forEach(e => e.remove()); }
function sheet(html, onMount) {
  const bd = document.createElement('div');
  bd.className = 'backdrop';
  bd.innerHTML = `<div class="sheet">${html}</div>`;
  const close = () => { closePopups(); bd.remove(); };
  bd.addEventListener('mousedown', e => { if (e.target === bd) close(); });
  $('#layer').appendChild(bd);
  onMount && onMount(bd.querySelector('.sheet'), close);
  return close;
}
function confirmBox({ title, msg, ok, okClass = 'danger', cancel }) {
  return new Promise(res => {
    sheet(`<h4>${esc(title)}</h4><p class="msg">${esc(msg)}</p>
      <div class="actions"><button class="btn ghost" data-a="no">${esc(cancel || t('cancel'))}</button>
      <button class="btn ${okClass}" data-a="yes">${esc(ok)}</button></div>`, (el, close) => {
      el.querySelector('[data-a=no]').onclick = () => { close(); res(false); };
      el.querySelector('[data-a=yes]').onclick = () => { close(); res(true); };
    });
  });
}
function placePopup(pop, anchor) {
  const r = anchor.getBoundingClientRect();
  document.body.appendChild(pop);
  const ph = pop.offsetHeight, pw = Math.max(pop.offsetWidth, pop.classList.contains('dd') ? r.width : 0);
  if (pop.classList.contains('dd')) pop.style.width = r.width + 'px';
  let top = r.bottom + 6;
  if (top + ph > innerHeight - 8) top = Math.max(8, r.top - ph - 6);
  let left = Math.min(r.left, innerWidth - pw - 8);
  pop.style.top = top + 'px'; pop.style.left = Math.max(8, left) + 'px';
  setTimeout(() => {
    const off = e => { if (!pop.contains(e.target) && e.target !== anchor && !anchor.contains(e.target)) { pop.remove(); document.removeEventListener('mousedown', off); } };
    document.addEventListener('mousedown', off);
  });
}
function dropdown(anchor, options, current, onPick) {
  closePopups();
  const dd = document.createElement('div'); dd.className = 'dd';
  dd.innerHTML = options.map(o => `<button data-v="${esc(o.value)}" class="${o.value === current ? 'on' : ''}">${o.color ? `<span class="dot" style="background:${o.color}"></span>` : ''}${esc(o.label)}</button>`).join('');
  dd.onclick = e => { const b = e.target.closest('button'); if (!b) return; dd.remove(); onPick(b.dataset.v); };
  placePopup(dd, anchor);
}
function calendar(anchor, value, onPick) {
  closePopups();
  const base = value ? new Date(value + 'T00:00') : new Date();
  let y = base.getFullYear(), m = base.getMonth();
  const cal = document.createElement('div'); cal.className = 'cal';
  const draw = () => {
    const first = (new Date(y, m, 1).getDay() + 6) % 7;
    const days = new Date(y, m + 1, 0).getDate();
    let cells = WD_SHORT[S.lang].map(w => `<div class="wd">${w}</div>`).join('');
    for (let i = 0; i < first; i++) cells += '<div></div>';
    for (let d = 1; d <= days; d++) {
      const v = `${y}-${pad(m + 1)}-${pad(d)}`;
      cells += `<button data-d="${v}" class="${v === todayIso() ? 'today' : ''} ${v === value ? 'sel' : ''}">${d}</button>`;
    }
    cal.innerHTML = `<div class="cal-head"><button class="icon-btn" data-n="-1">${ICON.left}</button>
      <span>${MONTHS[S.lang][m]} ${y}</span><button class="icon-btn" data-n="1">${ICON.right}</button></div>
      <div class="cal-grid">${cells}</div>
      <div class="cal-foot"><button data-x="clear">${t('clear')}</button><button data-x="today">${t('todayBtn')}</button></div>`;
  };
  cal.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.n) { m += +b.dataset.n; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } draw(); return; }
    if (b.dataset.d) { cal.remove(); onPick(b.dataset.d); }
    if (b.dataset.x === 'clear') { cal.remove(); onPick(''); }
    if (b.dataset.x === 'today') { cal.remove(); onPick(todayIso()); }
  };
  draw(); placePopup(cal, anchor);
}

/* ================= FORM ================= */
// fields: {key, type: text|textarea|date|select|priority|amount|range, label, value, options, required}
function openForm({ title, fields, onSave, onDelete }) {
  const vals = {}; fields.forEach(f => vals[f.key] = f.value ?? (f.type === 'priority' ? 'mid' : f.type === 'range' ? 0 : ''));
  const prOpts = [['low', 'prLow'], ['mid', 'prMid'], ['high', 'prHigh']];
  const fieldHtml = f => {
    const lab = `<label>${esc(f.label)}</label>`;
    switch (f.type) {
      case 'textarea': return `${lab}<textarea class="input" data-k="${f.key}">${esc(vals[f.key])}</textarea>`;
      case 'date': return `${lab}<button type="button" class="input picker" data-k="${f.key}" data-pick="date"></button>`;
      case 'select': return `${lab}<button type="button" class="input picker" data-k="${f.key}" data-pick="select"></button>`;
      case 'priority': return `${lab}<div class="chips-pick" data-k="${f.key}">${prOpts.map(([v, k]) => `<button type="button" data-v="${v}">${t(k)}</button>`).join('')}</div>`;
      case 'amount': return `${lab}<input class="input" inputmode="numeric" data-k="${f.key}" placeholder="0" value="${vals[f.key] ? fmtNum(vals[f.key]) : ''}">`;
      case 'range': return `<label>${esc(f.label)}: <b data-rv>${vals[f.key]}%</b></label><input type="range" min="0" max="100" step="5" data-k="${f.key}" value="${vals[f.key]}">`;
      default: return `${lab}<input class="input" data-k="${f.key}" value="${esc(vals[f.key])}">`;
    }
  };
  sheet(`<h4>${esc(title)}</h4>${fields.map(f => `<div class="field" data-f="${f.key}">${fieldHtml(f)}<div class="err hidden"></div></div>`).join('')}
    <div class="actions">${onDelete ? `<button class="btn ghost" data-a="del" style="flex:0;color:var(--red)">${t('del')}</button>` : ''}
    <button class="btn ghost" data-a="cancel">${t('cancel')}</button><button class="btn" data-a="save">${t('save')}</button></div>`, (el, close) => {
    const refresh = () => fields.forEach(f => {
      const node = el.querySelector(`[data-k="${f.key}"]`);
      if (f.type === 'date') node.innerHTML = vals[f.key] ? `<span>${fmtDate(vals[f.key])}</span>${ICON.cal}` : `<span class="ph">${t('choose')}</span>${ICON.cal}`;
      if (f.type === 'select') { const o = f.options.find(o => o.value === vals[f.key]); node.innerHTML = o ? `<span>${o.color ? `<span class="dot" style="background:${o.color}"></span>` : ''}${esc(o.label)}</span>${ICON.down}` : `<span class="ph">${t('choose')}</span>${ICON.down}`; }
      if (f.type === 'priority') node.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.v === vals[f.key]));
    });
    refresh();
    el.addEventListener('click', e => {
      const p = e.target.closest('[data-pick]');
      if (p) {
        const f = fields.find(f => f.key === p.dataset.k);
        if (p.dataset.pick === 'date') calendar(p, vals[f.key], v => { vals[f.key] = v; refresh(); });
        else dropdown(p, f.options, vals[f.key], v => { vals[f.key] = v; refresh(); });
      }
      const chip = e.target.closest('.chips-pick button');
      if (chip) { vals[chip.parentElement.dataset.k] = chip.dataset.v; refresh(); }
    });
    el.querySelectorAll('input[data-k],textarea[data-k]').forEach(inp => inp.addEventListener('input', () => {
      const f = fields.find(f => f.key === inp.dataset.k);
      if (f.type === 'amount') {
        const digits = inp.value.replace(/\D/g, '').slice(0, 13);
        vals[f.key] = digits ? +digits : '';
        inp.value = digits ? fmtNum(+digits) : '';
      } else if (f.type === 'range') {
        vals[f.key] = +inp.value; el.querySelector('[data-rv]').textContent = inp.value + '%';
      } else vals[f.key] = inp.value;
    }));
    el.querySelector('[data-a=cancel]').onclick = close;
    if (onDelete) el.querySelector('[data-a=del]').onclick = async () => { close(); await onDelete(); };
    el.querySelector('[data-a=save]').onclick = () => {
      let ok = true;
      fields.forEach(f => {
        const box = el.querySelector(`[data-f="${f.key}"] .err`);
        let msg = '';
        if (f.required && f.type === 'amount' && !(vals[f.key] > 0)) msg = t('errAmount');
        else if (f.required && !String(vals[f.key]).trim()) msg = t('errName');
        box.textContent = msg; box.classList.toggle('hidden', !msg);
        if (msg) ok = false;
      });
      if (!ok) return;
      fields.forEach(f => { if (typeof vals[f.key] === 'string') vals[f.key] = vals[f.key].trim(); });
      close(); onSave(vals);
    };
    const first = el.querySelector('input.input'); if (first && !('ontouchstart' in window)) first.focus();
  });
}
const fmtNum = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

/* ================= GOALS ================= */
function goalForm(g) {
  openForm({
    title: g ? t('editGoal') : t('newGoal'),
    fields: [
      { key: 'title', type: 'text', label: t('fName'), value: g?.title, required: true },
      { key: 'note', type: 'textarea', label: t('fNote'), value: g?.note },
      { key: 'deadline', type: 'date', label: t('fDeadline'), value: g?.deadline },
      { key: 'progress', type: 'range', label: t('fProgress'), value: g?.progress ?? 0 },
    ],
    onSave: v => {
      if (g) Object.assign(g, v); else S.goals.unshift({ id: uid(), created: todayIso(), ...v });
      const item = g || S.goals[0];
      if (item.progress >= 100 && !item.doneAt) { item.doneAt = todayIso(); toast(t('tGoalDone', item.title)); }
      else { if (item.progress < 100) item.doneAt = null; toast(t('tSavedGoal', item.title)); }
      persist(); render();
    },
    onDelete: g && (() => delItem('goals', g)),
  });
}
function renderGoals() {
  const active = S.goals.filter(g => !g.doneAt), done = S.goals.filter(g => g.doneAt);
  const card = g => {
    const late = g.deadline && !g.doneAt && g.deadline < todayIso();
    return `<div class="card item ${g.doneAt ? 'done' : ''}" data-id="${g.id}">
      <div class="body"><div class="name">${esc(g.title)}</div>
      ${g.note ? `<div class="meta">${esc(g.note)}</div>` : ''}
      <div class="meta">${g.deadline ? `<span class="chip ${late ? 'late' : ''}">${t('fDeadline')}: ${fmtDate(g.deadline)}</span>` : ''}<span class="chip">${g.progress || 0}%</span></div>
      <div class="progress"><i style="width:${g.progress || 0}%;${g.doneAt ? 'background:var(--green)' : ''}"></i></div>
      ${g.doneAt ? '' : `<div class="goal-actions"><button class="btn ghost small" data-step="-10">−10%</button><button class="btn ghost small" data-step="10">+10%</button></div>`}
      </div><button class="icon-btn" data-edit>${ICON.edit}</button></div>`;
  };
  return `<h2>${t('goalsTitle')}</h2>` + (S.goals.length ? `
    ${active.length ? `<h3>${t('goalsActive')}</h3>${active.map(card).join('')}` : ''}
    ${done.length ? `<h3>${t('goalsDone')}</h3>${done.map(card).join('')}` : ''}` : empty('🎯', 'emptyGoals'));
}

/* ================= TASKS ================= */
function taskForm(x) {
  openForm({
    title: x ? t('editTask') : t('newTask'),
    fields: [
      { key: 'title', type: 'text', label: t('fName'), value: x?.title, required: true },
      { key: 'date', type: 'date', label: t('fDate'), value: x ? x.date : todayIso() },
      { key: 'priority', type: 'priority', label: t('fPriority'), value: x?.priority },
      { key: 'note', type: 'textarea', label: t('fNote'), value: x?.note },
    ],
    onSave: v => {
      if (x) Object.assign(x, v); else S.tasks.unshift({ id: uid(), done: false, ...v });
      toast(t('tSavedTask', v.title)); persist(); render();
    },
    onDelete: x && (() => delItem('tasks', x)),
  });
}
const PR_ORDER = { high: 0, mid: 1, low: 2 };
const PR_LABEL = { high: 'prHigh', mid: 'prMid', low: 'prLow' };
function renderTasks() {
  const td = todayIso();
  const sort = a => a.sort((p, q) => (p.date || '9').localeCompare(q.date || '9') || PR_ORDER[p.priority] - PR_ORDER[q.priority]);
  const open = S.tasks.filter(x => !x.done);
  const groups = [
    ['sOverdue', sort(open.filter(x => x.date && x.date < td))],
    ['sToday', sort(open.filter(x => x.date === td))],
    ['sUpcoming', sort(open.filter(x => x.date && x.date > td))],
    ['sNoDate', sort(open.filter(x => !x.date))],
    ['sDone', S.tasks.filter(x => x.done).slice(0, 30)],
  ];
  const card = x => `<div class="card item ${x.done ? 'done' : ''}" data-id="${x.id}">
    <button class="check ${x.done ? 'on' : ''}" data-check></button>
    <div class="body"><div class="name">${esc(x.title)}</div>
    <div class="meta">${x.date ? `<span class="chip ${!x.done && x.date < td ? 'late' : ''}">${fmtDate(x.date)}</span>` : ''}
    <span class="chip ${x.priority}">${t(PR_LABEL[x.priority] || 'prMid')}</span>${x.note ? `<span>${esc(x.note)}</span>` : ''}</div></div>
    <button class="icon-btn" data-edit>${ICON.edit}</button></div>`;
  return `<h2>${t('tasksTitle')}</h2>` + (S.tasks.length
    ? groups.filter(g => g[1].length).map(([k, list]) => `<h3>${t(k)} · ${list.length}</h3>${list.map(card).join('')}`).join('')
    : empty('📝', 'emptyTasks'));
}

/* ================= PURCHASES ================= */
const catOptions = () => S.cats.map(c => ({ value: c.id, label: catName(c), color: c.color }));
function buyForm(b) {
  openForm({
    title: b ? t('editBuy') : t('newBuy'),
    fields: [
      { key: 'title', type: 'text', label: t('fName'), value: b?.title, required: true },
      { key: 'price', type: 'amount', label: t('fPrice'), value: b?.price },
      { key: 'cat', type: 'select', label: t('fCategory'), value: b?.cat || 'other', options: catOptions() },
      { key: 'priority', type: 'priority', label: t('fPriority'), value: b?.priority },
      { key: 'date', type: 'date', label: t('fDeadline'), value: b?.date },
      { key: 'note', type: 'textarea', label: t('fNote'), value: b?.note },
    ],
    onSave: v => {
      if (b) Object.assign(b, v); else S.buys.unshift({ id: uid(), bought: false, ...v });
      toast(t('tSavedBuy', v.title)); persist(); render();
    },
    onDelete: b && (() => delItem('buys', b)),
  });
}
async function toggleBought(b) {
  b.bought = !b.bought; persist(); render();
  if (!b.bought) return;
  toast(t('tBought', b.title));
  const yes = await confirmBox({ title: t('askExpTitle'), msg: t('askExp', b.title), ok: t('addExp'), okClass: 'green', cancel: t('skip') });
  if (yes) expenseForm(null, { title: b.title, amount: b.price, cat: b.cat, date: todayIso() });
}
function renderBuy() {
  const planned = S.buys.filter(b => !b.bought).sort((p, q) => PR_ORDER[p.priority] - PR_ORDER[q.priority]);
  const bought = S.buys.filter(b => b.bought);
  const total = planned.reduce((s, b) => s + (+b.price || 0), 0);
  const card = b => {
    const c = catById(b.cat);
    return `<div class="card item ${b.bought ? 'done' : ''}" data-id="${b.id}">
    <button class="check ${b.bought ? 'on' : ''}" data-check></button>
    <div class="body"><div class="name">${esc(b.title)}</div>
    <div class="meta">${b.price ? `<b style="color:var(--ink)">${fmtMoney(b.price)}</b>` : ''}
    <span class="chip"><span class="dot" style="background:${c?.color || '#999'};margin-right:2px"></span>${esc(catName(c))}</span>
    <span class="chip ${b.priority}">${t(PR_LABEL[b.priority] || 'prMid')}</span>
    ${b.date ? `<span class="chip">${fmtDate(b.date)}</span>` : ''}</div>
    ${b.note ? `<div class="meta">${esc(b.note)}</div>` : ''}</div>
    <button class="icon-btn" data-edit>${ICON.edit}</button></div>`;
  };
  return `<h2>${t('buyTitle')}</h2>` + (S.buys.length ? `
    ${planned.length ? `<div class="card"><div class="meta" style="color:var(--muted);font-size:14px">${t('buyTotal')}</div><div class="total">${fmtMoney(total)}</div></div>
    <h3>${t('buyPlanned')} · ${planned.length}</h3>${planned.map(card).join('')}` : ''}
    ${bought.length ? `<h3>${t('buyBought')} · ${bought.length}</h3>${bought.map(card).join('')}` : ''}` : empty('🛒', 'emptyBuy'));
}

/* ================= EXPENSES ================= */
function expenseForm(x, preset) {
  const p = x || preset || {};
  openForm({
    title: x ? t('editExpense') : t('newExpense'),
    fields: [
      { key: 'amount', type: 'amount', label: t('fAmount'), value: p.amount, required: true },
      { key: 'cat', type: 'select', label: t('fCategory'), value: p.cat || 'food', options: catOptions() },
      { key: 'date', type: 'date', label: t('fDate'), value: p.date || todayIso() },
      { key: 'title', type: 'text', label: t('fNote'), value: p.title },
    ],
    onSave: v => {
      if (!v.date) v.date = todayIso();
      if (x) Object.assign(x, v); else S.expenses.unshift({ id: uid(), ...v });
      const [y, m] = v.date.split('-'); monthCursor = { y: +y, m: +m - 1 };
      toast(t('tSavedExp', fmtMoney(v.amount))); persist();
      if (tab !== 'money') setTab('money'); else render();
    },
    onDelete: x && (() => delItem('expenses', x, fmtMoney(x.amount))),
  });
}
function renderMoney() {
  const { y, m } = monthCursor;
  const prefix = `${y}-${pad(m + 1)}`;
  const list = S.expenses.filter(e => (e.date || '').startsWith(prefix)).sort((a, b) => b.date.localeCompare(a.date));
  const total = list.reduce((s, e) => s + (+e.amount || 0), 0);
  const byCat = {};
  list.forEach(e => { const k = catById(e.cat) ? e.cat : '_none'; byCat[k] = (byCat[k] || 0) + (+e.amount || 0); });
  const rows = Object.entries(byCat).sort((a, b) => b[1] - a[1]).map(([id, sum]) => {
    const c = catById(id); const pct = total ? sum / total * 100 : 0;
    return `<div class="cat-row"><span><span class="dot" style="background:${c?.color || '#999'}"></span>${esc(catName(c))}</span><span>${fmtMoney(sum)} · ${Math.round(pct)}%</span></div>
      <div class="bar"><i style="width:${pct}%;background:${c?.color || '#999'}"></i></div>`;
  }).join('');
  const item = e => {
    const c = catById(e.cat);
    return `<div class="card item" data-id="${e.id}"><span class="dot" style="background:${c?.color || '#999'};margin-top:7px"></span>
    <div class="body"><div class="name">${fmtMoney(e.amount)}</div>
    <div class="meta"><span>${esc(catName(c))}</span><span>· ${fmtDate(e.date)}</span>${e.title ? `<span>· ${esc(e.title)}</span>` : ''}</div></div>
    <button class="icon-btn" data-edit>${ICON.edit}</button></div>`;
  };
  return `<h2>${t('moneyTitle')}</h2>
    <div class="month-nav"><button class="icon-btn" data-month="-1">${ICON.left}</button><b>${MONTHS[S.lang][m]} ${y}</b><button class="icon-btn" data-month="1">${ICON.right}</button></div>
    <div class="card"><div class="meta" style="color:var(--muted);font-size:14px">${t('monthTotal')}</div><div class="total">${fmtMoney(total)}</div>${rows}</div>
    ${list.length ? `<h3>${t('records')} · ${list.length}</h3>${list.map(item).join('')}` : `<div class="empty"><div class="big">💸</div>${t('emptyMoney')}</div>`}`;
}

/* ================= SETTINGS ================= */
function renderSettings() {
  const cats = S.cats.map(c => `<div class="set-row" data-cat="${c.id}"><span><span class="dot" style="background:${c.color}"></span>${esc(catName(c))}</span>
    ${c.id === 'other' ? '' : `<button class="icon-btn" data-delcat>${ICON.del}</button>`}</div>`).join('');
  return `<h2>${t('tabSettings')}</h2>
    <div class="card"><div class="field" style="margin:0"><label>${t('language')}</label>
      <button class="input picker" id="langPick"><span>${LANGS.find(l => l[0] === S.lang)[1]}</span>${ICON.down}</button></div></div>
    <h3>${t('categories')}</h3>
    <div class="card">${cats}<div style="margin-top:10px"><button class="btn ghost small" id="addCat">+ ${t('addCategory')}</button></div></div>
    <h3>${t('backup')}</h3>
    <div class="card" style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn ghost small" id="exportBtn">${t('exportBtn')}</button>
      <button class="btn ghost small" id="importBtn">${t('importBtn')}</button><input type="file" id="importFile" accept=".json,application/json" hidden></div>
    <div class="card set-row" style="padding:14px"><span>${t('version')} <b>${APP_VERSION}</b></span><button class="btn ghost small" id="checkUpd">${t('checkUpdate')}</button></div>
    ${NATIVE ? '' : `<div class="card"><a class="btn" style="display:block;text-align:center;text-decoration:none" href="${APK_URL}">${t('downloadApk')}</a></div>`}
    <div class="ver">Kundalik · ${t('version')} ${APP_VERSION}</div>`;
}

/* ================= COMMON ================= */
const empty = (ico, key) => `<div class="empty"><div class="big">${ico}</div>${t(key)}</div>`;
async function delItem(coll, item, label) {
  const name = label || item.title;
  const yes = await confirmBox({ title: t('confirmTitle'), msg: t('confirmDel', name), ok: t('del') });
  if (!yes) return;
  S[coll] = S[coll].filter(i => i.id !== item.id); persist(); render(); toast(t('tDeleted', name));
}
const RENDER = { goals: renderGoals, tasks: renderTasks, buy: renderBuy, money: renderMoney, settings: renderSettings };
const COLL = { goals: 'goals', tasks: 'tasks', buy: 'buys', money: 'expenses' };
const FORM = { goals: goalForm, tasks: taskForm, buy: buyForm, money: expenseForm };

function applyStatic() {
  document.documentElement.lang = S.lang === 'en' ? 'en' : S.lang === 'ru' ? 'ru' : 'uz';
  document.querySelectorAll('[data-t]').forEach(el => el.textContent = t(el.dataset.t));
  const d = new Date();
  $('#todayLabel').textContent = `${WD_FULL[S.lang][(d.getDay() + 6) % 7]}, ${fmtDate(todayIso())}`;
}
function render() {
  applyStatic();
  $('#view').innerHTML = RENDER[tab]();
  document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
  $('#fab').classList.toggle('hidden', tab === 'settings');
}
function setTab(x) { tab = x; localStorage.setItem(KEY + '.tab', x); scrollTo(0, 0); render(); }

$('#tabs').onclick = e => { const b = e.target.closest('button'); if (b) setTab(b.dataset.tab); };
$('#fab').onclick = () => FORM[tab] && FORM[tab]();

$('#view').addEventListener('click', async e => {
  const card = e.target.closest('[data-id]');
  const item = card && S[COLL[tab]]?.find(i => i.id === card.dataset.id);
  if (e.target.closest('[data-edit]') && item) return FORM[tab](item);
  if (e.target.closest('[data-check]') && item) {
    if (tab === 'tasks') { item.done = !item.done; persist(); render(); if (item.done) toast(t('tTaskDone', item.title)); }
    if (tab === 'buy') toggleBought(item);
    return;
  }
  const step = e.target.closest('[data-step]');
  if (step && item) {
    item.progress = Math.max(0, Math.min(100, (item.progress || 0) + +step.dataset.step));
    if (item.progress >= 100) { item.doneAt = todayIso(); toast(t('tGoalDone', item.title)); }
    persist(); render(); return;
  }
  const mn = e.target.closest('[data-month]');
  if (mn) { let { y, m } = monthCursor; m += +mn.dataset.month; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } monthCursor = { y, m }; render(); return; }

  // settings
  if (e.target.closest('#langPick')) {
    return dropdown(e.target.closest('#langPick'), LANGS.map(([v, l]) => ({ value: v, label: l })), S.lang, v => { S.lang = v; persist(); render(); toast(t('langChanged')); });
  }
  if (e.target.closest('#addCat')) {
    return openForm({ title: t('addCategory'), fields: [{ key: 'name', type: 'text', label: t('catName'), required: true }], onSave: v => {
      S.cats.splice(S.cats.length - 1, 0, { id: uid(), name: v.name, color: COLORS[S.cats.length % COLORS.length] });
      persist(); render(); toast(t('tCatAdded', v.name));
    } });
  }
  const dc = e.target.closest('[data-delcat]');
  if (dc) {
    const c = catById(dc.closest('[data-cat]').dataset.cat);
    const used = S.expenses.filter(x => x.cat === c.id).length + S.buys.filter(x => x.cat === c.id).length;
    const yes = await confirmBox({ title: t('confirmTitle'), msg: used ? t('catInUse', catName(c), used) : t('confirmDel', catName(c)), ok: t('del') });
    if (!yes) return;
    [...S.expenses, ...S.buys].forEach(x => { if (x.cat === c.id) x.cat = 'other'; });
    S.cats = S.cats.filter(x => x.id !== c.id); persist(); render(); toast(t('tDeleted', catName(c)));
    return;
  }
  if (e.target.closest('#exportBtn')) {
    const blob = new Blob([JSON.stringify({ app: 'kundalik', version: APP_VERSION, data: S }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `kundalik-${todayIso()}.json`; a.click();
    URL.revokeObjectURL(a.href); toast(t('exportOk')); return;
  }
  if (e.target.closest('#importBtn')) return $('#importFile').click();
  if (e.target.closest('#checkUpd')) return checkUpdate(true);
});
$('#view').addEventListener('change', async e => {
  if (e.target.id !== 'importFile') return;
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  try {
    const j = JSON.parse(await f.text());
    if (j.app !== 'kundalik' || !j.data || !Array.isArray(j.data.tasks)) throw 0;
    const yes = await confirmBox({ title: t('importTitle'), msg: t('importAsk'), ok: t('continueBtn'), okClass: '' });
    if (!yes) return;
    S = j.data; persist(); render(); toast(t('importOk'));
  } catch { toast(t('importBad')); }
});
window.addEventListener('resize', closePopups);

/* ================= UPDATES ================= */
let swReg = null;
const newer = (a, b) => { const x = a.split('.').map(Number), y = b.split('.').map(Number); for (let i = 0; i < 3; i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); } return false; };
async function checkUpdate(manual) {
  try {
    const r = await fetch((NATIVE ? SITE : '') + 'version.json?t=' + Date.now(), { cache: 'no-store' });
    const { version } = await r.json();
    if (newer(version, APP_VERSION)) { $('#updateBar').classList.remove('hidden'); if (manual) toast(t('updateAvailable') + ': ' + version); }
    else if (manual) toast(t('upToDate') + ' (' + APP_VERSION + ')');
    swReg && swReg.update().catch(() => {});
  } catch { if (manual) toast(t('noNet')); }
}
$('#updateBtn').onclick = async () => {
  if (NATIVE) { toast(t('apkUpdate')); location.href = APK_URL; return; }
  if (swReg?.waiting) swReg.waiting.postMessage('skip');
  if (window.caches) for (const k of await caches.keys()) await caches.delete(k);
  location.reload();
};
if ('serviceWorker' in navigator && location.protocol !== 'file:' && !NATIVE) {
  navigator.serviceWorker.register('sw.js').then(r => {
    swReg = r;
    r.addEventListener('updatefound', () => {
      const w = r.installing;
      w && w.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) $('#updateBar').classList.remove('hidden'); });
    });
  }).catch(() => {});
}
if (location.protocol !== 'file:' || NATIVE) {
  checkUpdate(false);
  setInterval(() => checkUpdate(false), 30 * 60 * 1000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) checkUpdate(false); });
}

render();
