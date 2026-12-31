'use strict';
const APP_VERSION = '1.14.0';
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
  gPlan:        {ru:'План действий', uzc:'Ҳаракат режаси', uzl:'Harakat rejasi', en:'Action plan'},
  gMakePlan:    {ru:'Составить план действий', uzc:'Ҳаракат режасини тузиш', uzl:'Harakat rejasini tuzish', en:'Make an action plan'},
  gAddStep:     {ru:'Добавить шаг', uzc:'Қадам қўшиш', uzl:"Qadam qo'shish", en:'Add a step'},
  gMoreStep:    {ru:'Ещё шаг', uzc:'Яна қадам', uzl:'Yana qadam', en:'One more step'},
  gStepPh:      {ru:'Например: сделать ремонт', uzc:'Масалан: таъмирлаш', uzl:"Masalan: ta'mirlash", en:'For example: do the repairs'},
  gSteps:       {ru:'Шаги', uzc:'Қадамлар', uzl:'Qadamlar', en:'Steps'},
  gNewStep:     {ru:'Новый шаг', uzc:'Янги қадам', uzl:'Yangi qadam', en:'New step'},
  gEditStep:    {ru:'Изменить шаг', uzc:'Қадамни таҳрирлаш', uzl:'Qadamni tahrirlash', en:'Edit step'},
  gHint:        {ru:'Прогресс считается по отмеченным шагам. Шаг с датой появится и в задачах на этот день.', uzc:'Бажарилиши белгиланган қадамлар бўйича ҳисобланади. Санаси бор қадам шу куннинг вазифаларида ҳам кўринади.', uzl:"Bajarilishi belgilangan qadamlar bo'yicha hisoblanadi. Sanasi bor qadam shu kunning vazifalarida ham ko'rinadi.", en:'Progress is counted from ticked steps. A step with a date also appears in the tasks for that day.'},
  gDelPlan:     {ru:'Удалить цель «%s» вместе с планом (шагов: %n)? Это действие нельзя отменить.', uzc:'«%s» мақсади режаси билан бирга ўчирилсинми (қадамлар: %n)? Буни қайтариб бўлмайди.', uzl:"«%s» maqsadi rejasi bilan birga o'chirilsinmi (qadamlar: %n)? Buni qaytarib bo'lmaydi.", en:'Delete the goal “%s” with its plan (steps: %n)? This cannot be undone.'},
  tabHome:      {ru:'Главная', uzc:'Асосий', uzl:'Asosiy', en:'Home'},
  hAll:         {ru:'Все задачи', uzc:'Барча вазифалар', uzl:'Barcha vazifalar', en:'All tasks'},
  hMore:        {ru:'Ещё %s', uzc:'Яна %s та', uzl:'Yana %s ta', en:'%s more'},
  hLate:        {ru:'Просрочено: %s', uzc:'Муддати ўтган: %s', uzl:"Muddati o'tgan: %s", en:'Overdue: %s'},
  hAddTask:     {ru:'Добавить задачу', uzc:'Вазифа қўшиш', uzl:"Vazifa qo'shish", en:'Add a task'},
  hRecords:     {ru:'Все записи', uzc:'Барча ёзувлар', uzl:'Barcha yozuvlar', en:'All records'},
  hLimit:       {ru:'Лимит %s', uzc:'Лимит %s', uzl:'Limit %s', en:'Limit %s'},
  hLess:        {ru:'Свернуть', uzc:'Йиғиш', uzl:"Yig'ish", en:'Show less'},
  hDays:        {ru:'Расходы за 7 дней', uzc:'7 кунлик харажатлар', uzl:'7 kunlik xarajatlar', en:'Spending over 7 days'},
  hNoDays:      {ru:'За 7 дней расходов нет', uzc:'7 кунда харажат йўқ', uzl:"7 kunda xarajat yo'q", en:'No spending in 7 days'},
  hAvg:         {ru:'Выполнено в среднем %s%', uzc:'Ўртача %s% бажарилди', uzl:"O'rtacha %s% bajarildi", en:'%s% done on average'},
  hNoGoals:     {ru:'Поставьте первую цель', uzc:'Биринчи мақсадни қўйинг', uzl:"Birinchi maqsadni qo'ying", en:'Set your first goal'},
  hNoBuys:      {ru:'Ничего не запланировано', uzc:'Режалаштирилмаган', uzl:'Rejalashtirilmagan', en:'Nothing planned'},
  hFoodAll:     {ru:'Весь список', uzc:'Бутун рўйхат', uzl:"Butun ro'yxat", en:'Full list'},
  hFoodAdd:     {ru:'Добавить продукты', uzc:'Маҳсулот қўшиш', uzl:"Mahsulot qo'shish", en:'Add groceries'},
  hNoFood:      {ru:'Список пуст', uzc:'Рўйхат бўш', uzl:"Ro'yxat bo'sh", en:'The list is empty'},
  hNoDebts:     {ru:'Долгов нет', uzc:'Қарз йўқ', uzl:"Qarz yo'q", en:'No debts'},
  hSoon:        {ru:'Ближайшие 7 дней', uzc:'Яқин 7 кун', uzl:'Yaqin 7 kun', en:'Next 7 days'},
  hAddWhat:     {ru:'Что добавить?', uzc:'Нима қўшамиз?', uzl:"Nima qo'shamiz?", en:'What to add?'},
  kGoal:        {ru:'Цель', uzc:'Мақсад', uzl:'Maqsad', en:'Goal'},
  kHabit:       {ru:'Привычка', uzc:'Одат', uzl:'Odat', en:'Habit'},
  fTitle:       {ru:'Общий список с семьёй', uzc:'Оила билан умумий рўйхат', uzl:"Oila bilan umumiy ro'yxat", en:'Shared family list'},
  fOffer:       {ru:'Один добавил, другой сразу видит', uzc:'Бири қўшса, бошқаси дарров кўради', uzl:"Biri qo'shsa, boshqasi darrov ko'radi", en:'One adds, the other sees it right away'},
  fAbout:       {ru:'Список продуктов станет общим для семьи: что добавил или купил один, видят все. Нужен интернет. Цены, расходы, задачи и долги остаются только на вашем телефоне.', uzc:'Маҳсулотлар рўйхати оила учун умумий бўлади: бири қўшган ёки олган нарсани ҳамма кўради. Интернет керак. Нархлар, харажатлар, вазифалар ва қарзлар фақат сизнинг телефонингизда қолади.', uzl:"Mahsulotlar ro'yxati oila uchun umumiy bo'ladi: biri qo'shgan yoki olgan narsani hamma ko'radi. Internet kerak. Narxlar, xarajatlar, vazifalar va qarzlar faqat sizning telefoningizda qoladi.", en:'The grocery list becomes shared: everyone sees what one person adds or buys. Internet is needed. Prices, expenses, tasks and debts stay on your phone only.'},
  fCreate:      {ru:'Создать общий список', uzc:'Умумий рўйхат яратиш', uzl:"Umumiy ro'yxat yaratish", en:'Create a shared list'},
  fJoin:        {ru:'Войти по коду', uzc:'Код билан кириш', uzl:'Kod bilan kirish', en:'Join with a code'},
  fMyName:      {ru:'Ваше имя', uzc:'Исмингиз', uzl:'Ismingiz', en:'Your name'},
  fCode:        {ru:'Код списка', uzc:'Рўйхат коди', uzl:"Ro'yxat kodi", en:'List code'},
  fBadLen:      {ru:'В коде 10 букв и цифр', uzc:'Код 10 та ҳарф ва рақамдан иборат', uzl:'Kod 10 ta harf va raqamdan iborat', en:'The code has 10 letters and digits'},
  fBadCode:     {ru:'Список с таким кодом не найден', uzc:'Бундай кодли рўйхат топилмади', uzl:"Bunday kodli ro'yxat topilmadi", en:'No list with this code'},
  fFull:        {ru:'В списке уже 20 участников', uzc:'Рўйхатда 20 та иштирокчи бор', uzl:"Ro'yxatda 20 ta ishtirokchi bor", en:'The list already has 20 members'},
  fNoNet:       {ru:'Нет связи. Изменения уйдут, когда появится интернет', uzc:'Алоқа йўқ. Интернет пайдо бўлганда ўзгаришлар юборилади', uzl:"Aloqa yo'q. Internet paydo bo'lganda o'zgarishlar yuboriladi", en:'No connection. Changes will be sent when you are online'},
  fWait:        {ru:'Подключаю…', uzc:'Уланмоқда…', uzl:'Ulanmoqda…', en:'Connecting…'},
  fOn:          {ru:'Общий список подключён', uzc:'Умумий рўйхат уланди', uzl:"Umumiy ro'yxat ulandi", en:'Shared list connected'},
  fOff:         {ru:'Вы вышли из общего списка. Продукты остались у вас', uzc:'Умумий рўйхатдан чиқдингиз. Маҳсулотлар сизда қолди', uzl:"Umumiy ro'yxatdan chiqdingiz. Mahsulotlar sizda qoldi", en:'You left the shared list. Your groceries are kept'},
  fGive:        {ru:'Отправьте этот код только своим: по нему открывается список.', uzc:'Бу кодни фақат яқинларингизга юборинг: у билан рўйхат очилади.', uzl:"Bu kodni faqat yaqinlaringizga yuboring: u bilan ro'yxat ochiladi.", en:'Send this code only to your family: it opens the list.'},
  fMembers:     {ru:'Участники', uzc:'Иштирокчилар', uzl:'Ishtirokchilar', en:'Members'},
  fSend:        {ru:'Отправить код', uzc:'Кодни юбориш', uzl:'Kodni yuborish', en:'Send the code'},
  fCopied:      {ru:'Приглашение скопировано', uzc:'Таклиф нусхаланди', uzl:'Taklif nusxalandi', en:'Invitation copied'},
  fInvite:      {ru:'Общий список покупок в Kundalik. Код: %s. В приложении: Продукты → Общий список с семьёй → Войти по коду.', uzc:'Kundalik даги умумий харид рўйхати. Код: %s. Иловада: Маҳсулотлар → Оила билан умумий рўйхат → Код билан кириш.', uzl:"Kundalik dagi umumiy xarid ro'yxati. Kod: %s. Ilovada: Mahsulotlar → Oila bilan umumiy ro'yxat → Kod bilan kirish.", en:'Shared shopping list in Kundalik. Code: %s. In the app: Groceries → Shared family list → Join with a code.'},
  fLeave:       {ru:'Выйти из списка', uzc:'Рўйхатдан чиқиш', uzl:"Ro'yxatdan chiqish", en:'Leave the list'},
  fLeaveAsk:    {ru:'Ваши изменения больше не будут видны семье. Вернуться можно по тому же коду.', uzc:'Ўзгаришларингиз оилага кўринмайди. Шу код билан қайтиш мумкин.', uzl:"O'zgarishlaringiz oilaga ko'rinmaydi. Shu kod bilan qaytish mumkin.", en:'Your family will no longer see your changes. You can return with the same code.'},
  fLeaveLast:   {ru:'Вы последний участник. Общий список в интернете будет удалён, код перестанет работать. Продукты на телефоне останутся.', uzc:'Сиз охирги иштирокчисиз. Интернетдаги рўйхат ўчирилади, код ишламай қолади. Телефондаги маҳсулотлар қолади.', uzl:"Siz oxirgi ishtirokchisiz. Internetdagi ro'yxat o'chiriladi, kod ishlamay qoladi. Telefondagi mahsulotlar qoladi.", en:'You are the last member. The online list will be deleted and the code will stop working. Groceries on your phone are kept.'},
  fClose:       {ru:'Закрыть', uzc:'Ёпиш', uzl:'Yopish', en:'Close'},
  fAdded:       {ru:'%s: в список добавлено %s', uzc:'%s рўйхатга қўшди: %s', uzl:"%s ro'yxatga qo'shdi: %s", en:'%s added: %s'},
  fGot:         {ru:'%s: уже в корзине %s', uzc:'%s саватга солди: %s', uzl:'%s savatga soldi: %s', en:'%s has in the basket: %s'},
  vTitle:       {ru:'Скажите, что записать', uzc:'Нимани ёзишни айтинг', uzl:'Nimani yozishni ayting', en:'Say what to write down'},
  vListen:      {ru:'Слушаю…', uzc:'Эшитяпман…', uzl:'Eshityapman…', en:'Listening…'},
  vPh:          {ru:'Потратил 50 тысяч на такси', uzc:'Таксига 50 минг сарфладим', uzl:'Taksiga 50 ming sarfladim', en:'Spent 50 thousand on taxi'},
  vHint:        {ru:'Например: «Завтра в 9 позвонить врачу», «Купить молоко», «Алишер должен мне 500 тысяч»', uzc:'Масалан: «Эртага соат 9 да шифокорга қўнғироқ қилиш», «Сут сотиб олиш», «Алишер менга 500 минг қарз»', uzl:"Masalan: «Ertaga soat 9 da shifokorga qo'ng'iroq qilish», «Sut sotib olish», «Alisher menga 500 ming qarz»", en:'For example: “Tomorrow at 9 call the doctor”, “Buy milk”, “Alisher owes me 500 thousand”'},
  vNoMic:       {ru:'Распознавание речи здесь недоступно. Напишите фразу или нажмите микрофон на клавиатуре.', uzc:'Бу ерда нутқни таниш ишламайди. Матнни ёзинг ёки клавиатурадаги микрофонни босинг.', uzl:'Bu yerda nutqni tanish ishlamaydi. Matnni yozing yoki klaviaturadagi mikrofonni bosing.', en:'Speech recognition is not available here. Type the phrase or use the microphone on the keyboard.'},
  vNoPerm:      {ru:'Нет доступа к микрофону. Разрешите его в настройках телефона.', uzc:'Микрофонга рухсат йўқ. Телефон созламаларида рухсат беринг.', uzl:"Mikrofonga ruxsat yo'q. Telefon sozlamalarida ruxsat bering.", en:'No microphone access. Allow it in the phone settings.'},
  vNotHeard:    {ru:'Не расслышал. Нажмите на микрофон и повторите.', uzc:'Эшитилмади. Микрофонни босиб такрорланг.', uzl:'Eshitilmadi. Mikrofonni bosib takrorlang.', en:'Did not catch that. Tap the microphone and try again.'},
  vKind:        {ru:'Записать как', uzc:'Қандай ёзилсин', uzl:'Qanday yozilsin', en:'Save as'},
  kTask:        {ru:'Задача', uzc:'Вазифа', uzl:'Vazifa', en:'Task'},
  kBuy:         {ru:'Покупка', uzc:'Харид', uzl:'Xarid', en:'Purchase'},
  kFood:        {ru:'Продукты', uzc:'Маҳсулотлар', uzl:'Mahsulotlar', en:'Groceries'},
  kExp:         {ru:'Расход', uzc:'Харажат', uzl:'Xarajat', en:'Expense'},
  kInc:         {ru:'Доход', uzc:'Даромад', uzl:'Daromad', en:'Income'},
  kDebt:        {ru:'Долг', uzc:'Қарз', uzl:'Qarz', en:'Debt'},
  vNeedSum:     {ru:'Назовите сумму', uzc:'Суммани айтинг', uzl:'Summani ayting', en:'Say the amount'},
  vNeedName:    {ru:'Скажите или напишите название', uzc:'Номини айтинг ёки ёзинг', uzl:'Nomini ayting yoki yozing', en:'Say or type a name'},
  vEdit:        {ru:'Изменить', uzc:'Ўзгартириш', uzl:"O'zgartirish", en:'Edit'},
  vFoodAdded:   {ru:'В список продуктов: %s', uzc:'Маҳсулотлар рўйхатига: %s', uzl:"Mahsulotlar ro'yxatiga: %s", en:'Added to groceries: %s'},
  segToday:     {ru:'Сегодня', uzc:'Бугун', uzl:'Bugun', en:'Today'},
  segTasks:     {ru:'Задачи', uzc:'Вазифа', uzl:'Vazifa', en:'Tasks'},
  segCal:       {ru:'Календарь', uzc:'Тақвим', uzl:'Taqvim', en:'Calendar'},
  segHabits:    {ru:'Привычки', uzc:'Одатлар', uzl:'Odatlar', en:'Habits'},
  todayTitle:   {ru:'План на сегодня', uzc:'Бугунги режа', uzl:'Bugungi reja', en:"Today's plan"},
  calTitle:     {ru:'Календарь', uzc:'Тақвим', uzl:'Taqvim', en:'Calendar'},
  habitsTitle:  {ru:'Привычки', uzc:'Одатлар', uzl:'Odatlar', en:'Habits'},
  todayFree:    {ru:'На сегодня задач нет', uzc:'Бугунга вазифа йўқ', uzl:"Bugunga vazifa yo'q", en:'No tasks for today'},
  todayDone:    {ru:'Сделано %s из %n', uzc:'Бажарилди: %s / %n', uzl:'Bajarildi: %s / %n', en:'%s of %n done'},
  todayBuys:    {ru:'Пора купить', uzc:'Сотиб олиш вақти', uzl:'Sotib olish vaqti', en:'Time to buy'},
  todayDebts:   {ru:'Долги на этой неделе', uzc:'Шу ҳафтадаги қарзлар', uzl:'Shu haftadagi qarzlar', en:'Debts due this week'},
  todaySpent:   {ru:'Потрачено сегодня', uzc:'Бугун сарфланди', uzl:'Bugun sarflandi', en:'Spent today'},
  todayFood:    {ru:'Продуктов в списке', uzc:'Рўйхатдаги маҳсулотлар', uzl:"Ro'yxatdagi mahsulotlar", en:'Groceries on the list'},
  addExpShort:  {ru:'Записать расход', uzc:'Харажат ёзиш', uzl:'Xarajat yozish', en:'Add expense'},
  calEmpty:     {ru:'На этот день ничего нет', uzc:'Бу кунга ҳеч нарса йўқ', uzl:"Bu kunga hech narsa yo'q", en:'Nothing on this day'},
  calSpent:     {ru:'Потрачено', uzc:'Сарфланди', uzl:'Sarflandi', en:'Spent'},
  newHabit:     {ru:'Новая привычка', uzc:'Янги одат', uzl:'Yangi odat', en:'New habit'},
  editHabit:    {ru:'Изменить привычку', uzc:'Одатни ўзгартириш', uzl:"Odatni o'zgartirish", en:'Edit habit'},
  fDays:        {ru:'По каким дням', uzc:'Қайси кунлари', uzl:'Qaysi kunlari', en:'On which days'},
  fRemindAt:    {ru:'Напоминать в', uzc:'Эслатиш вақти', uzl:'Eslatish vaqti', en:'Remind at'},
  errDays:      {ru:'Выберите хотя бы один день', uzc:'Камида битта кунни танланг', uzl:'Kamida bitta kunni tanlang', en:'Choose at least one day'},
  emptyHabits:  {ru:'Привычек пока нет. Нажмите +, например «Пить воду» или «Зарядка».', uzc:'Ҳозирча одат йўқ. + ни босинг, масалан «Сув ичиш» ёки «Бадантарбия».', uzl:"Hozircha odat yo'q. + ni bosing, masalan «Suv ichish» yoki «Badantarbiya».", en:'No habits yet. Tap +, for example “Drink water” or “Exercise”.'},
  streak:       {ru:'Подряд: %s', uzc:'Кетма-кет: %s', uzl:'Ketma-ket: %s', en:'Streak: %s'},
  tHabitSaved:  {ru:'Привычка «%s» сохранена', uzc:'«%s» одати сақланди', uzl:'«%s» odati saqlandi', en:'Habit “%s” saved'},
  tHabitDone:   {ru:'«%s» отмечено, подряд: %n', uzc:'«%s» белгиланди, кетма-кет: %n', uzl:'«%s» belgilandi, ketma-ket: %n', en:'“%s” checked, streak: %n'},
  habitRm:      {ru:'Время для привычки', uzc:'Одат вақти келди', uzl:'Odat vaqti keldi', en:'Time for your habit'},
  debtTap:      {ru:'Вернули часть? Нажмите на сумму долга.', uzc:'Бир қисми қайтдими? Қарз суммасини босинг.', uzl:'Bir qismi qaytdimi? Qarz summasini bosing.', en:'Part repaid? Tap the debt amount.'},
  rmDay0:       {ru:'В этот день', uzc:'Шу куни', uzl:'Shu kuni', en:'On that day'},
  segExp:       {ru:'Расходы', uzc:'Харажат', uzl:'Xarajat', en:'Spent'},
  segInc:       {ru:'Доходы', uzc:'Даромад', uzl:'Daromad', en:'Income'},
  segDebt:      {ru:'Долги', uzc:'Қарзлар', uzl:'Qarzlar', en:'Debts'},
  segCmp:       {ru:'Сравнение', uzc:'Таққослаш', uzl:'Taqqoslash', en:'Compare'},
  incTitle:     {ru:'Доходы', uzc:'Даромадлар', uzl:'Daromadlar', en:'Income'},
  debtTitle:    {ru:'Долги', uzc:'Қарзлар', uzl:'Qarzlar', en:'Debts'},
  cmpTitle:     {ru:'Сравнение месяцев', uzc:'Ойларни таққослаш', uzl:'Oylarni taqqoslash', en:'Month comparison'},
  incomeShort:  {ru:'Доход', uzc:'Даромад', uzl:'Daromad', en:'Income'},
  leftShort:    {ru:'Осталось', uzc:'Қолди', uzl:'Qoldi', en:'Left'},
  overShort:    {ru:'Перерасход', uzc:'Ортиқча сарф', uzl:'Ortiqcha sarf', en:'Overspent'},
  newIncome:    {ru:'Новый доход', uzc:'Янги даромад', uzl:'Yangi daromad', en:'New income'},
  editIncome:   {ru:'Изменить доход', uzc:'Даромадни ўзгартириш', uzl:"Daromadni o'zgartirish", en:'Edit income'},
  fSource:      {ru:'Откуда (зарплата, продажа…)', uzc:'Қаердан (ойлик, сотув…)', uzl:'Qayerdan (oylik, sotuv…)', en:'Source (salary, sale…)'},
  tSavedInc:    {ru:'Доход %s записан', uzc:'%s даромад ёзилди', uzl:'%s daromad yozildi', en:'Income of %s recorded'},
  emptyInc:     {ru:'В этом месяце доходов нет', uzc:'Бу ойда даромад йўқ', uzl:"Bu oyda daromad yo'q", en:'No income this month'},
  limitTitle:   {ru:'Лимит на месяц: %s', uzc:'Ойлик лимит: %s', uzl:'Oylik limit: %s', en:'Monthly limit: %s'},
  limitHint:    {ru:'Предупредим, когда потратите 80% и когда лимит закончится. Пустое поле убирает лимит.', uzc:'80% сарфланганда ва лимит тугаганда огоҳлантирамиз. Бўш майдон лимитни олиб ташлайди.', uzl:"80% sarflanganda va limit tugaganda ogohlantiramiz. Bo'sh maydon limitni olib tashlaydi.", en:'We warn you at 80% and when the limit runs out. An empty field removes the limit.'},
  limitTap:     {ru:'Нажмите на категорию, чтобы поставить лимит', uzc:'Лимит қўйиш учун тоифани босинг', uzl:"Limit qo'yish uchun toifani bosing", en:'Tap a category to set a limit'},
  limitAdd:     {ru:'Поставить лимит', uzc:'Лимит қўйиш', uzl:"Limit qo'yish", en:'Set a limit'},
  tLimitSet:    {ru:'Лимит «%s»: %n', uzc:'«%s» лимити: %n', uzl:'«%s» limiti: %n', en:'“%s” limit: %n'},
  tLimitOff:    {ru:'Лимит «%s» убран', uzc:'«%s» лимити олиб ташланди', uzl:'«%s» limiti olib tashlandi', en:'“%s” limit removed'},
  tLimitNear:   {ru:'«%s»: до лимита осталось %n', uzc:'«%s»: лимитгача %n қолди', uzl:'«%s»: limitgacha %n qoldi', en:'“%s”: %n left until the limit'},
  tLimitOver:   {ru:'«%s»: лимит превышен на %n', uzc:'«%s»: лимит %n га ошди', uzl:'«%s»: limit %n ga oshdi', en:'“%s”: over the limit by %n'},
  tLimitDone:   {ru:'«%s»: лимит потрачен полностью', uzc:'«%s»: лимит тўлиқ сарфланди', uzl:"«%s»: limit to'liq sarflandi", en:'“%s”: the limit is fully spent'},
  owedToMe:     {ru:'Мне должны', uzc:'Менга қарздор', uzl:'Menga qarzdor', en:'Owed to me'},
  iOwe:         {ru:'Я должен', uzc:'Мен қарздорман', uzl:'Men qarzdorman', en:'I owe'},
  debtClosed:   {ru:'Закрытые', uzc:'Ёпилганлар', uzl:'Yopilganlar', en:'Closed'},
  newDebt:      {ru:'Новый долг', uzc:'Янги қарз', uzl:'Yangi qarz', en:'New debt'},
  editDebt:     {ru:'Изменить долг', uzc:'Қарзни ўзгартириш', uzl:"Qarzni o'zgartirish", en:'Edit debt'},
  fDebtDir:     {ru:'Кто должен', uzc:'Ким қарздор', uzl:'Kim qarzdor', en:'Who owes'},
  fWho:         {ru:'Имя', uzc:'Исм', uzl:'Ism', en:'Name'},
  fDue:         {ru:'Вернуть до', uzc:'Қайтариш муддати', uzl:'Qaytarish muddati', en:'Due by'},
  payPart:      {ru:'Вернули часть', uzc:'Бир қисми қайтди', uzl:'Bir qismi qaytdi', en:'Part repaid'},
  payPartOut:   {ru:'Вернуть часть', uzc:'Бир қисмини қайтариш', uzl:'Bir qismini qaytarish', en:'Repay a part'},
  debtOf:       {ru:'из %s', uzc:'%s дан', uzl:'%s dan', en:'of %s'},
  tDebtSaved:   {ru:'Долг «%s» сохранён', uzc:'«%s» қарзи сақланди', uzl:'«%s» qarzi saqlandi', en:'Debt “%s” saved'},
  tDebtPaid:    {ru:'«%s»: осталось %n', uzc:'«%s»: %n қолди', uzl:'«%s»: %n qoldi', en:'“%s”: %n left'},
  tDebtClosed:  {ru:'Долг «%s» закрыт', uzc:'«%s» қарзи ёпилди', uzl:'«%s» qarzi yopildi', en:'Debt “%s” closed'},
  tDebtOpen:    {ru:'Долг «%s» снова открыт', uzc:'«%s» қарзи қайта очилди', uzl:'«%s» qarzi qayta ochildi', en:'Debt “%s” reopened'},
  errPay:       {ru:'Больше, чем осталось: %s', uzc:'Қолгандан кўп: %s', uzl:"Qolgandan ko'p: %s", en:'More than what is left: %s'},
  emptyDebt:    {ru:'Долгов нет', uzc:'Қарз йўқ', uzl:"Qarz yo'q", en:'No debts'},
  debtRmIn:     {ru:'%s должен вернуть долг', uzc:'%s қарзни қайтариши керак', uzl:'%s qarzni qaytarishi kerak', en:'%s should repay the debt'},
  debtRmOut:    {ru:'Вернуть долг: %s', uzc:'Қарзни қайтариш: %s', uzl:'Qarzni qaytarish: %s', en:'Repay the debt: %s'},
  cmpSame:      {ru:'Расходы с 1 по %s число, в сравнении с теми же днями прошлого месяца', uzc:'1-кундан %s-кунгача харажат, ўтган ойнинг шу кунлари билан таққослаганда', uzl:"1-kundan %s-kungacha xarajat, o'tgan oyning shu kunlari bilan taqqoslaganda", en:'Spending from day 1 to %s, compared with the same days last month'},
  cmpFull:      {ru:'Расходы за месяц в сравнении с прошлым', uzc:'Ойлик харажат ўтган ойга нисбатан', uzl:"Oylik xarajat o'tgan oyga nisbatan", en:'Monthly spending compared with the previous month'},
  cmpMore:      {ru:'Больше на %s', uzc:'%s га кўп', uzl:"%s ga ko'p", en:'%s more'},
  cmpLess:      {ru:'Меньше на %s', uzc:'%s га кам', uzl:'%s ga kam', en:'%s less'},
  cmpEqual:     {ru:'Столько же', uzc:'Ўшанча', uzl:"O'shancha", en:'The same'},
  cmpByCat:     {ru:'По категориям', uzc:'Тоифалар бўйича', uzl:"Toifalar bo'yicha", en:'By category'},
  cmpWas:       {ru:'Было %s', uzc:'Аввал %s', uzl:'Avval %s', en:'Was %s'},
  cmpChart:     {ru:'Последние 6 месяцев', uzc:'Охирги 6 ой', uzl:'Oxirgi 6 oy', en:'Last 6 months'},
  fTime:        {ru:'Время', uzc:'Вақт', uzl:'Vaqt', en:'Time'},
  hours:        {ru:'Часы', uzc:'Соат', uzl:'Soat', en:'Hours'},
  minutes:      {ru:'Минуты', uzc:'Дақиқа', uzl:'Daqiqa', en:'Minutes'},
  doneBtn2:     {ru:'Готово', uzc:'Тайёр', uzl:'Tayyor', en:'Done'},
  fRemind:      {ru:'Напомнить', uzc:'Эслатиш', uzl:'Eslatish', en:'Remind me'},
  rmNone:       {ru:'Не напоминать', uzc:'Эслатилмасин', uzl:'Eslatilmasin', en:'No reminder'},
  rm0:          {ru:'В это время', uzc:'Шу вақтда', uzl:'Shu vaqtda', en:'At that time'},
  rm10:         {ru:'За 10 минут', uzc:'10 дақиқа олдин', uzl:'10 daqiqa oldin', en:'10 minutes before'},
  rm30:         {ru:'За 30 минут', uzc:'30 дақиқа олдин', uzl:'30 daqiqa oldin', en:'30 minutes before'},
  rm60:         {ru:'За 1 час', uzc:'1 соат олдин', uzl:'1 soat oldin', en:'1 hour before'},
  rm1440:       {ru:'За 1 день', uzc:'1 кун олдин', uzl:'1 kun oldin', en:'1 day before'},
  fRepeat:      {ru:'Повторять', uzc:'Такрорлаш', uzl:'Takrorlash', en:'Repeat'},
  rpNone:       {ru:'Не повторять', uzc:'Такрорланмасин', uzl:'Takrorlanmasin', en:'Does not repeat'},
  rpDay:        {ru:'Каждый день', uzc:'Ҳар куни', uzl:'Har kuni', en:'Every day'},
  rpWork:       {ru:'По будням (Пн–Пт)', uzc:'Иш кунлари (Ду–Жу)', uzl:'Ish kunlari (Du–Ju)', en:'Weekdays (Mon–Fri)'},
  rpWeek:       {ru:'Каждую неделю', uzc:'Ҳар ҳафта', uzl:'Har hafta', en:'Every week'},
  rpMonth:      {ru:'Каждый месяц', uzc:'Ҳар ой', uzl:'Har oy', en:'Every month'},
  rpYear:       {ru:'Каждый год', uzc:'Ҳар йили', uzl:'Har yili', en:'Every year'},
  errDate:      {ru:'Выберите дату', uzc:'Санани танланг', uzl:'Sanani tanlang', en:'Choose a date'},
  remindNoTime: {ru:'Если время не выбрано, напомним в 09:00', uzc:'Вақт танланмаса, соат 09:00 да эслатамиз', uzl:'Vaqt tanlanmasa, soat 09:00 da eslatamiz', en:'If no time is set, we remind you at 09:00'},
  tNextRepeat:  {ru:'«%s»: следующий раз %n', uzc:'«%s»: кейинги сафар %n', uzl:'«%s»: keyingi safar %n', en:'“%s”: next time %n'},
  tRemindPast:  {ru:'«%s» сохранено, но время напоминания уже прошло', uzc:'«%s» сақланди, лекин эслатма вақти ўтиб кетган', uzl:"«%s» saqlandi, lekin eslatma vaqti o'tib ketgan", en:'“%s” saved, but the reminder time has already passed'},
  tRemindOff:   {ru:'Уведомления запрещены. Разрешите их в настройках телефона', uzc:'Билдиришномалар тақиқланган. Телефон созламаларида рухсат беринг', uzl:'Bildirishnomalar taqiqlangan. Telefon sozlamalarida ruxsat bering', en:'Notifications are blocked. Allow them in the phone settings'},
  delRepeat:    {ru:'Повторы тоже прекратятся.', uzc:'Такрорлашлар ҳам тўхтайди.', uzl:"Takrorlashlar ham to'xtaydi.", en:'It will also stop repeating.'},
  reminders:    {ru:'Напоминания', uzc:'Эслатмалар', uzl:'Eslatmalar', en:'Reminders'},
  rmOn:         {ru:'Включены', uzc:'Ёқилган', uzl:'Yoqilgan', en:'On'},
  rmOff:        {ru:'Выключены', uzc:'Ўчирилган', uzl:"O'chirilgan", en:'Off'},
  rmEnable:     {ru:'Включить', uzc:'Ёқиш', uzl:'Yoqish', en:'Turn on'},
  rmTest:       {ru:'Проверить', uzc:'Текшириш', uzl:'Tekshirish', en:'Test'},
  rmTestSent:   {ru:'Пробное напоминание придёт через 5 секунд', uzc:'Синов эслатмаси 5 сониядан кейин келади', uzl:'Sinov eslatmasi 5 soniyadan keyin keladi', en:'A test reminder will arrive in 5 seconds'},
  rmTestBody:   {ru:'Напоминания работают', uzc:'Эслатмалар ишлаяпти', uzl:'Eslatmalar ishlayapti', en:'Reminders are working'},
  rmPlanned:    {ru:'Ближайшее: %s', uzc:'Энг яқини: %s', uzl:'Eng yaqini: %s', en:'Next: %s'},
  rmWebHint:    {ru:'На сайте напоминания приходят, только пока ежедневник открыт. В приложении для Android они приходят всегда.', uzc:'Сайтда эслатмалар фақат кундалик очиқ турганда келади. Android иловасида эса доим келади.', uzl:"Saytda eslatmalar faqat kundalik ochiq turganda keladi. Android ilovasida esa doim keladi.", en:'On the website, reminders arrive only while the planner is open. In the Android app they always arrive.'},
  bkAuto:       {ru:'Копия сама сохраняется раз в день в папку «Documents/Kundalik» на телефоне.', uzc:'Нусха ҳар куни ўзи телефондаги «Documents/Kundalik» папкасига сақланади.', uzl:"Nusxa har kuni o'zi telefondagi «Documents/Kundalik» papkasiga saqlanadi.", en:'A copy is saved once a day to the “Documents/Kundalik” folder on the phone.'},
  bkSendHint:   {ru:'На случай потери телефона иногда отправляйте копию себе, например в Telegram.', uzc:"Телефон йўқолиб қолса деб, баъзан нусхани ўзингизга юборинг, масалан Telegram'га.", uzl:"Telefon yo'qolib qolsa deb, ba'zan nusxani o'zingizga yuboring, masalan Telegram'ga.", en:'In case you lose the phone, send yourself a copy now and then, for example in Telegram.'},
  bkLast:       {ru:'Последняя копия: %s', uzc:'Охирги нусха: %s', uzl:'Oxirgi nusxa: %s', en:'Last copy: %s'},
  bkNever:      {ru:'Копии ещё нет', uzc:'Нусха ҳали йўқ', uzl:"Nusxa hali yo'q", en:'No copy yet'},
  bkFail:       {ru:'Не удалось сохранить копию', uzc:'Нусхани сақлаб бўлмади', uzl:"Nusxani saqlab bo'lmadi", en:'Could not save the copy'},
  bkSend:       {ru:'Отправить копию', uzc:'Нусхани юбориш', uzl:'Nusxani yuborish', en:'Send a copy'},
  bkRestore:    {ru:'Восстановить из копии', uzc:'Нусхадан тиклаш', uzl:'Nusxadan tiklash', en:'Restore from a copy'},
  tabGoals:     {ru:'Цели', uzc:'Мақсадлар', uzl:'Maqsadlar', en:'Goals'},
  tabTasks:     {ru:'Задачи', uzc:'Вазифалар', uzl:'Vazifalar', en:'Tasks'},
  tabBuy:       {ru:'Покупки', uzc:'Харидлар', uzl:'Xaridlar', en:'Purchases'},
  tabMoney:     {ru:'Расходы', uzc:'Харажатлар', uzl:'Xarajatlar', en:'Expenses'},
  tabSettings:  {ru:'Настройки', uzc:'Созламалар', uzl:'Sozlamalar', en:'Settings'},
  goalsTitle:   {ru:'Долгосрочные планы', uzc:'Узоқ муддатли режалар', uzl:'Uzoq muddatli rejalar', en:'Long-term plans'},
  tasksTitle:   {ru:'Краткосрочные планы', uzc:'Қисқа муддатли режалар', uzl:'Qisqa muddatli rejalar', en:'Short-term plans'},
  buyTitle:     {ru:'Плановые покупки', uzc:'Режалаштирилган харидлар', uzl:'Rejalashtirilgan xaridlar', en:'Planned purchases'},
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
  tabFood:      {ru:'Продукты', uzc:'Маҳсулот', uzl:'Mahsulot', en:'Groceries'},
  foodTitle:    {ru:'Продукты и цены', uzc:'Маҳсулотлар ва нархлар', uzl:'Mahsulotlar va narxlar', en:'Groceries & prices'},
  segList:      {ru:'Список', uzc:'Рўйхат', uzl:"Ro'yxat", en:'List'},
  segPrices:    {ru:'Цены', uzc:'Нархлар', uzl:'Narxlar', en:'Prices'},
  segStores:    {ru:'Магазины', uzc:'Дўконлар', uzl:"Do'konlar", en:'Stores'},
  emptyList:    {ru:'Список продуктов пуст. Нажмите «+», чтобы выбрать, что купить.', uzc:'Маҳсулотлар рўйхати бўш. Нима сотиб олишни танлаш учун «+» ни босинг.', uzl:"Mahsulotlar ro'yxati bo'sh. Nima sotib olishni tanlash uchun «+» ni bosing.", en:'The grocery list is empty. Tap “+” to choose what to buy.'},
  emptyStores:  {ru:'Добавьте магазины, где покупаете продукты (например, Korzinka, Makro, базар). Потом впишите цены — и будет видно, где дешевле.', uzc:'Маҳсулот оладиган дўконларингизни қўшинг (масалан, Korzinka, Makro, бозор). Кейин нархларни ёзинг — қаерда арзонлиги кўринади.', uzl:"Mahsulot oladigan do'konlaringizni qo'shing (masalan, Korzinka, Makro, bozor). Keyin narxlarni yozing — qayerda arzonligi ko'rinadi.", en:'Add the stores where you buy groceries (e.g. Korzinka, Makro, the bazaar). Then enter prices to see where it is cheaper.'},
  goStores:     {ru:'Добавить магазины', uzc:'Дўконларни қўшиш', uzl:"Do'konlarni qo'shish", en:'Add stores'},
  noStoresHint: {ru:'Чтобы вписать цены, сначала добавьте магазины во вкладке «Магазины».', uzc:'Нархларни ёзиш учун аввал «Дўконлар» бўлимида дўкон қўшинг.', uzl:"Narxlarni yozish uchun avval «Do'konlar» bo'limida do'kon qo'shing.", en:'To enter prices, first add stores in the “Stores” tab.'},
  cheapestAt:   {ru:'Дешевле всего: %s', uzc:'Энг арзон: %s', uzl:'Eng arzon: %s', en:'Cheapest: %s'},
  priceDiff:    {ru:'Разница до %s', uzc:'Фарқи %s гача', uzl:'Farqi %s gacha', en:'Up to %s difference'},
  noPrice:      {ru:'Цена не указана', uzc:'Нарх кўрсатилмаган', uzl:"Narx ko'rsatilmagan", en:'No price yet'},
  inCart:       {ru:'Уже в корзине', uzc:'Саватда', uzl:'Savatda', en:'In the cart'},
  finishShop:   {ru:'Завершить покупку', uzc:'Харидни якунлаш', uzl:'Xaridni yakunlash', en:'Finish shopping'},
  finishAsk:    {ru:'Купленные продукты (%n) убраны из списка. Записать эту покупку в расходы?', uzc:'Сотиб олинган маҳсулотлар (%n) рўйхатдан олинди. Бу харид харажатларга ёзилсинми?', uzl:"Sotib olingan mahsulotlar (%n) ro'yxatdan olindi. Bu xarid xarajatlarga yozilsinmi?", en:'Bought items (%n) were removed from the list. Record this shopping as an expense?'},
  listCheap:    {ru:'Если брать каждый продукт там, где дешевле', uzc:'Ҳар бир маҳсулотни арзон жойдан олсангиз', uzl:'Har bir mahsulotni arzon joydan olsangiz', en:'Buying each item where it is cheapest'},
  allInStore:   {ru:'Всё в одном магазине', uzc:'Ҳаммаси битта дўконда', uzl:"Hammasi bitta do'konda", en:'Everything in one store'},
  missingN:     {ru:'Нет %n из %n', uzc:'Йўқ: %n та (%n тадан)', uzl:"Yo'q: %n ta (%n tadan)", en:'Missing %n of %n'},
  whereTitle:   {ru:'Где что покупать', uzc:'Нимани қаердан олиш', uzl:'Nimani qayerdan olish', en:'Where to buy what'},
  itemsN:       {ru:'Продуктов: %n', uzc:'Маҳсулот: %n', uzl:'Mahsulot: %n', en:'Items: %n'},
  bestStore:    {ru:'Выгоднее всего', uzc:'Энг фойдали', uzl:'Eng foydali', en:'Best deal'},
  saveUpTo:     {ru:'Экономия %s', uzc:'Тежаш %s', uzl:'Tejash %s', en:'Save %s'},
  newProduct:   {ru:'Новый продукт', uzc:'Янги маҳсулот', uzl:'Yangi mahsulot', en:'New product'},
  editProduct:  {ru:'Изменить продукт', uzc:'Маҳсулотни таҳрирлаш', uzl:'Mahsulotni tahrirlash', en:'Edit product'},
  fUnit:        {ru:'Единица измерения', uzc:'Ўлчов бирлиги', uzl:"O'lchov birligi", en:'Unit'},
  priceIn:      {ru:'Цена в «%s»', uzc:'«%s» даги нарх', uzl:'«%s» dagi narx', en:'Price at “%s”'},
  newStore:     {ru:'Новый магазин', uzc:'Янги дўкон', uzl:"Yangi do'kon", en:'New store'},
  editStore:    {ru:'Изменить магазин', uzc:'Дўконни таҳрирлаш', uzl:"Do'konni tahrirlash", en:'Edit store'},
  storeName:    {ru:'Название магазина', uzc:'Дўкон номи', uzl:"Do'kon nomi", en:'Store name'},
  storeDelAsk:  {ru:'Удалить магазин «%s»? Его цены (%n) тоже удалятся.', uzc:'«%s» дўкони ўчирилсинми? Унинг нархлари (%n) ҳам ўчади.', uzl:"«%s» do'koni o'chirilsinmi? Uning narxlari (%n) ham o'chadi.", en:'Delete store “%s”? Its %n prices will be deleted too.'},
  tSavedProduct:{ru:'Продукт «%s» сохранён', uzc:'«%s» маҳсулоти сақланди', uzl:'«%s» mahsuloti saqlandi', en:'Product “%s” saved'},
  tSavedStore:  {ru:'Магазин «%s» сохранён', uzc:'«%s» дўкони сақланди', uzl:"«%s» do'koni saqlandi", en:'Store “%s” saved'},
  tAddedList:   {ru:'«%s» добавлено в список продуктов', uzc:'«%s» маҳсулотлар рўйхатига қўшилди', uzl:"«%s» mahsulotlar ro'yxatiga qo'shildi", en:'“%s” added to the grocery list'},
  tRemovedList: {ru:'«%s» убрано из списка продуктов', uzc:'«%s» маҳсулотлар рўйхатидан олинди', uzl:"«%s» mahsulotlar ro'yxatidan olindi", en:'“%s” removed from the grocery list'},
  addToList:    {ru:'Что купить', uzc:'Нима сотиб олиш керак', uzl:'Nima sotib olish kerak', en:'What to buy'},
  search:       {ru:'Поиск продукта', uzc:'Маҳсулот қидириш', uzl:'Mahsulot qidirish', en:'Search product'},
  createX:      {ru:'Создать «%s»', uzc:'«%s» яратиш', uzl:'«%s» yaratish', en:'Create “%s”'},
  done:         {ru:'Готово', uzc:'Тайёр', uzl:'Tayyor', en:'Done'},
  inList:       {ru:'В списке', uzc:'Рўйхатда', uzl:"Ro'yxatda", en:'In the list'},
  toList:       {ru:'В список', uzc:'Рўйхатга', uzl:"Ro'yxatga", en:'Add to list'},
  pricesCount:  {ru:'Цен: %n', uzc:'Нархлар: %n', uzl:'Narxlar: %n', en:'Prices: %n'},
  cheapestN:    {ru:'Дешевле всех: %n', uzc:'Энг арзони: %n', uzl:'Eng arzoni: %n', en:'Cheapest for: %n'},
  theme:        {ru:'Тема оформления', uzc:'Безак мавзуси', uzl:'Bezak mavzusi', en:'Theme'},
  segTrend:     {ru:'Динамика', uzc:'Ўзгариш', uzl:"O'zgarish", en:'Trends'},
  trendHint:    {ru:'Вписывайте цены при каждом походе в магазин — приложение запомнит историю и покажет, в какие месяцы и перед какими праздниками цены растут.', uzc:'Ҳар сафар дўконга борганда нархларни ёзинг — илова тарихни эслаб қолади ва қайси ойларда ва қайси байрамлар олдидан нархлар ошишини кўрсатади.', uzl:"Har safar do'konga borganda narxlarni yozing — ilova tarixni eslab qoladi va qaysi oylarda va qaysi bayramlar oldidan narxlar oshishini ko'rsatadi.", en:'Enter prices every time you shop — the app keeps the history and shows in which months and before which holidays prices go up.'},
  noHistory:    {ru:'Изменений цен пока нет. Когда цена в магазине поменяется, впишите новую — здесь появится статистика.', uzc:'Ҳозирча нарх ўзгармаган. Дўконда нарх ўзгарганда янгисини ёзинг — бу ерда статистика пайдо бўлади.', uzl:"Hozircha narx o'zgarmagan. Do'konda narx o'zgarganda yangisini yozing — bu yerda statistika paydo bo'ladi.", en:'No price changes yet. When a price changes, enter the new one and statistics will appear here.'},
  priceHistory: {ru:'История цен', uzc:'Нархлар тарихи', uzl:'Narxlar tarixi', en:'Price history'},
  chartBtn:     {ru:'График цен', uzc:'Нарх графиги', uzl:'Narx grafigi', en:'Price chart'},
  addPrice:     {ru:'Записать цену', uzc:'Нархни ёзиш', uzl:'Narxni yozish', en:'Record a price'},
  fStore:       {ru:'Магазин', uzc:'Дўкон', uzl:"Do'kon", en:'Store'},
  fProduct:     {ru:'Продукт', uzc:'Маҳсулот', uzl:'Mahsulot', en:'Product'},
  fPriceNow:    {ru:'Цена', uzc:'Нарх', uzl:'Narx', en:'Price'},
  tPriceAdded:  {ru:'Цена «%s» записана: %s', uzc:'«%s» нархи ёзилди: %s', uzl:'«%s» narxi yozildi: %s', en:'Price of “%s” recorded: %s'},
  tooFew:       {ru:'Цена пока не менялась. Когда она изменится, впишите новую — на графике будет видно, когда был рост или спад.', uzc:'Нарх ҳали ўзгармаган. Ўзгарганда янгисини ёзинг — графикда ўсиш ёки тушиш қачон бўлгани кўринади.', uzl:"Narx hali o'zgarmagan. O'zgarganda yangisini yozing — grafikda o'sish yoki tushish qachon bo'lgani ko'rinadi.", en:'The price has not changed yet. When it does, enter the new one — the chart will show when it rose or fell.'},
  monthsTitle:  {ru:'Цены по месяцам', uzc:'Ойлар бўйича нархлар', uzl:"Oylar bo'yicha narxlar", en:'Prices by month'},
  monthsHint:   {ru:'Среднее изменение цены в каждом месяце по всем продуктам и магазинам. Красный — дорожает, зелёный — дешевеет.', uzc:'Ҳар ойда барча маҳсулот ва дўконлар бўйича ўртача нарх ўзгариши. Қизил — қимматлашади, яшил — арзонлашади.', uzl:"Har oyda barcha mahsulot va do'konlar bo'yicha o'rtacha narx o'zgarishi. Qizil — qimmatlashadi, yashil — arzonlashadi.", en:'Average price change in each month across all products and stores. Red — rising, green — falling.'},
  riseMonths:   {ru:'Чаще дорожает', uzc:'Кўпроқ қимматлайди', uzl:"Ko'proq qimmatlaydi", en:'Prices rise most in'},
  holidaysTitle:{ru:'Цены и праздники', uzc:'Нархлар ва байрамлар', uzl:'Narxlar va bayramlar', en:'Prices and holidays'},
  holidaysHint: {ru:'Изменения цен за 2 недели до праздника и 3 дня после него.', uzc:'Байрамдан 2 ҳафта олдин ва 3 кун кейинги нарх ўзгаришлари.', uzl:"Bayramdan 2 hafta oldin va 3 kun keyingi narx o'zgarishlari.", en:'Price changes from 2 weeks before a holiday to 3 days after it.'},
  noHolidayData:{ru:'Около праздников изменений цен пока не было.', uzc:'Байрамлар атрофида ҳали нарх ўзгармаган.', uzl:"Bayramlar atrofida hali narx o'zgarmagan.", en:'No price changes around holidays yet.'},
  changesN:     {ru:'Изменений: %n', uzc:'Ўзгаришлар: %n', uzl:"O'zgarishlar: %n", en:'Changes: %n'},
  productsTrend:{ru:'Какие продукты дорожают', uzc:'Қайси маҳсулотлар қимматлашмоқда', uzl:'Qaysi mahsulotlar qimmatlashmoqda', en:'Which products get pricier'},
  recentTitle:  {ru:'Последние изменения цен', uzc:'Охирги нарх ўзгаришлари', uzl:"Oxirgi narx o'zgarishlari", en:'Latest price changes'},
  hNY:          {ru:'Новый год', uzc:'Янги йил', uzl:'Yangi yil', en:'New Year'},
  hMar8:        {ru:'8 Марта', uzc:'8 Март', uzl:'8 Mart', en:"Women's Day"},
  hNavruz:      {ru:'Навруз', uzc:'Наврўз', uzl:"Navro'z", en:'Navruz'},
  hMemory:      {ru:'День памяти', uzc:'Хотира куни', uzl:'Xotira kuni', en:'Remembrance Day'},
  hIndep:       {ru:'День независимости', uzc:'Мустақиллик куни', uzl:'Mustaqillik kuni', en:'Independence Day'},
  hTeacher:     {ru:'День учителя', uzc:'Ўқитувчилар куни', uzl:"O'qituvchilar kuni", en:"Teachers' Day"},
  hConst:       {ru:'День Конституции', uzc:'Конституция куни', uzl:'Konstitutsiya kuni', en:'Constitution Day'},
  hRamazan:     {ru:'Рамазан хайит', uzc:'Рамазон ҳайити', uzl:'Ramazon hayiti', en:'Eid al-Fitr'},
  hQurbon:      {ru:'Курбан хайит', uzc:'Қурбон ҳайити', uzl:'Qurbon hayiti', en:'Eid al-Adha'},
  notFound:     {ru:'По запросу «%s» ничего не найдено', uzc:'«%s» бўйича ҳеч нарса топилмади', uzl:"«%s» bo'yicha hech narsa topilmadi", en:'Nothing found for “%s”'},
  addProduct:   {ru:'Добавить продукт «%s»', uzc:'«%s» маҳсулотини қўшиш', uzl:"«%s» mahsulotini qo'shish", en:'Add product “%s”'},
  addStoreHere: {ru:'Новый магазин', uzc:'Янги дўкон', uzl:"Yangi do'kon", en:'New store'},
  qtyTitle:     {ru:'Сколько купить', uzc:'Қанча сотиб олиш', uzl:'Qancha sotib olish', en:'How much to buy'},
  fQty:         {ru:'Количество', uzc:'Миқдори', uzl:'Miqdori', en:'Amount'},
  errQty:       {ru:'Введите количество больше нуля', uzc:'Нолдан катта миқдор киритинг', uzl:'Noldan katta miqdor kiriting', en:'Enter an amount above zero'},
  qtyHintKg:    {ru:'Можно вписать дробное число (0,35) или выбрать граммы', uzc:'Касрли сон (0,35) ёзиш ёки граммни танлаш мумкин', uzl:"Kasrli son (0,35) yozish yoki grammni tanlash mumkin", en:'Enter a decimal (0.35) or switch to grams'},
  tQty:         {ru:'«%s»: %s', uzc:'«%s»: %s', uzl:'«%s»: %s', en:'“%s”: %s'},
  allCats:      {ru:'Все', uzc:'Ҳаммаси', uzl:'Hammasi', en:'All'},
  newPCat:      {ru:'Новая категория', uzc:'Янги тоифа', uzl:'Yangi toifa', en:'New category'},
  pcatsTitle:   {ru:'Категории продуктов', uzc:'Маҳсулот тоифалари', uzl:'Mahsulot toifalari', en:'Product categories'},
  fIcon:        {ru:'Значок', uzc:'Белги', uzl:'Belgi', en:'Icon'},
  pcatInUse:    {ru:'В категории «%s» есть продукты (%n). Они перейдут в «Прочее». Удалить категорию?', uzc:'«%s» тоифасида маҳсулотлар бор (%n). Улар «Бошқа»га ўтади. Тоифа ўчирилсинми?', uzl:"«%s» toifasida mahsulotlar bor (%n). Ular «Boshqa»ga o'tadi. Toifa o'chirilsinmi?", en:'Category “%s” has %n products. They will move to “Other”. Delete category?'},
  addMoreTask:  {ru:'Ещё задача на этот день', uzc:'Шу кунга яна вазифа', uzl:'Shu kunga yana vazifa', en:'One more task for this day'},
  taskPh:       {ru:'Что нужно сделать', uzc:'Нима қилиш керак', uzl:'Nima qilish kerak', en:'What to do'},
  fTasks:       {ru:'Задачи', uzc:'Вазифалар', uzl:'Vazifalar', en:'Tasks'},
  tSavedTasks:  {ru:'Записано задач: %n (%s)', uzc:'Ёзилган вазифалар: %n (%s)', uzl:'Yozilgan vazifalar: %n (%s)', en:'Tasks saved: %n (%s)'},
  sTomorrow:    {ru:'Завтра', uzc:'Эртага', uzl:'Ertaga', en:'Tomorrow'},
  noDateShort:  {ru:'без даты', uzc:'санасиз', uzl:'sanasiz', en:'no date'},
  themeChanged: {ru:'Тема оформления: %s', uzc:'Безак мавзуси: %s', uzl:'Bezak mavzusi: %s', en:'Theme: %s'},
  wallTitle:    {ru:'Фон приложения', uzc:'Илова фони', uzl:'Ilova foni', en:'App background'},
  wallPick:     {ru:'Выбрать картинку', uzc:'Расм танлаш', uzl:'Rasm tanlash', en:'Choose a picture'},
  wallOther:    {ru:'Другая картинка', uzc:'Бошқа расм', uzl:'Boshqa rasm', en:'Another picture'},
  wallReset:    {ru:'Вернуть стандартный', uzc:'Аслига қайтариш', uzl:'Asliga qaytarish', en:'Restore default'},
  wallDim:      {ru:'Приглушить картинку, чтобы текст читался', uzc:'Матн ўқилиши учун расмни хиралаштириш', uzl:"Matn o'qilishi uchun rasmni xiralashtirish", en:'Dim the picture so the text stays readable'},
  wallDim1:     {ru:'Слабо', uzc:'Кам', uzl:'Kam', en:'Light'},
  wallDim2:     {ru:'Средне', uzc:'Ўртача', uzl:"O'rtacha", en:'Medium'},
  wallDim3:     {ru:'Сильно', uzc:'Кучли', uzl:'Kuchli', en:'Strong'},
  wallNote:     {ru:'Картинка хранится только на этом устройстве и не входит в резервную копию.', uzc:'Расм фақат шу қурилмада сақланади ва захира нусхага кирмайди.', uzl:'Rasm faqat shu qurilmada saqlanadi va zaxira nusxaga kirmaydi.', en:'The picture stays on this device only and is not part of the backup.'},
  wallSaved:    {ru:'Фон приложения изменён', uzc:'Илова фони ўзгартирилди', uzl:"Ilova foni o'zgartirildi", en:'App background changed'},
  wallBack:     {ru:'Вернулся стандартный фон', uzc:'Стандарт фон қайтарилди', uzl:'Standart fon qaytarildi', en:'Default background restored'},
  wallBad:      {ru:'Не удалось открыть картинку. Выберите другую.', uzc:'Расмни очиб бўлмади. Бошқасини танланг.', uzl:"Rasmni ochib bo'lmadi. Boshqasini tanlang.", en:'Could not open the picture. Choose another one.'},
  allDone:      {ru:'Все дела на сегодня сделаны', uzc:'Бугунги барча ишлар бажарилди', uzl:'Bugungi barcha ishlar bajarildi', en:'Everything for today is done'},
  checking:     {ru:'Проверяю…', uzc:'Текширилмоқда…', uzl:'Tekshirilmoqda…', en:'Checking…'},
};
const THEMES = [
  ['silk',     '#1f140e', '#4a3527', '#ecc47f', {ru:'Графит', uzc:'Графит', uzl:'Grafit', en:'Graphite'}],
  ['warm',     '#f6f2ea', '#fffdf8', '#c2643b', {ru:'Тёплая', uzc:'Илиқ', uzl:'Iliq', en:'Warm'}],
  ['light',    '#f3f4f6', '#ffffff', '#2f6fd6', {ru:'Светлая', uzc:'Ёруғ', uzl:"Yorug'", en:'Light'}],
  ['mint',     '#edf5f0', '#fbfefc', '#2f8a5b', {ru:'Мятная', uzc:'Ялпиз', uzl:'Yalpiz', en:'Mint'}],
  ['lavender', '#f3f1f8', '#fdfcff', '#7a5bc4', {ru:'Лавандовая', uzc:'Лаванда', uzl:'Lavanda', en:'Lavender'}],
  ['rose',     '#faf0f2', '#fffcfd', '#c84f72', {ru:'Розовая', uzc:'Пушти', uzl:'Pushti', en:'Rose'}],
  ['dark',     '#161719', '#212327', '#e0895a', {ru:'Тёмная', uzc:'Қоронғи', uzl:"Qorong'i", en:'Dark'}],
  ['night',    '#0f1622', '#17202f', '#5b9cf0', {ru:'Ночная', uzc:'Тунги', uzl:'Tungi', en:'Night'}],
];
const UNITS = {
  pcs:  {ru:'шт', uzc:'дона', uzl:'dona', en:'pcs'},
  kg:   {ru:'кг', uzc:'кг', uzl:'kg', en:'kg'},
  l:    {ru:'л', uzc:'л', uzl:'l', en:'l'},
  pack: {ru:'уп.', uzc:'қадоқ', uzl:'qadoq', en:'pack'},
  ten:  {ru:'10 шт', uzc:'10 дона', uzl:'10 dona', en:'10 pcs'},
  g:    {ru:'г', uzc:'г', uzl:'g', en:'g'},
  ml:   {ru:'мл', uzc:'мл', uzl:'ml', en:'ml'},
};
const DEFAULT_PCATS = [
  ['veg', '🥕', {ru:'Овощи', uzc:'Сабзавотлар', uzl:'Sabzavotlar', en:'Vegetables'}],
  ['fruit', '🍎', {ru:'Фрукты', uzc:'Мевалар', uzl:'Mevalar', en:'Fruits'}],
  ['meat', '🥩', {ru:'Мясо и птица', uzc:'Гўшт ва парранда', uzl:"Go'sht va parranda", en:'Meat & poultry'}],
  ['dairy', '🥛', {ru:'Молочное и яйца', uzc:'Сут маҳсулотлари ва тухум', uzl:'Sut mahsulotlari va tuxum', en:'Dairy & eggs'}],
  ['bakery', '🍞', {ru:'Хлеб и выпечка', uzc:'Нон ва пишириқлар', uzl:'Non va pishiriqlar', en:'Bread & bakery'}],
  ['grain', '🌾', {ru:'Крупы и макароны', uzc:'Ёрма ва макарон', uzl:'Yorma va makaron', en:'Grains & pasta'}],
  ['pantry', '🫙', {ru:'Бакалея (масло, сахар, мука)', uzc:'Бакалея (ёғ, шакар, ун)', uzl:"Bakaleya (yog', shakar, un)", en:'Pantry (oil, sugar, flour)'}],
  ['spice', '🧂', {ru:'Пряности и приправы', uzc:'Зираворлар', uzl:'Ziravorlar', en:'Spices'}],
  ['drink', '🧃', {ru:'Напитки', uzc:'Ичимликлар', uzl:'Ichimliklar', en:'Drinks'}],
  ['sweet', '🍬', {ru:'Сладости', uzc:'Ширинликлар', uzl:'Shirinliklar', en:'Sweets'}],
  ['house', '🧽', {ru:'Бытовое', uzc:'Рўзғор буюмлари', uzl:"Ro'zg'or buyumlari", en:'Household'}],
  ['other', '📦', {ru:'Прочее', uzc:'Бошқа', uzl:'Boshqa', en:'Other'}],
];
const PCAT_ICONS = ['🏷️','🥕','🍎','🥩','🐟','🥛','🧀','🍞','🌾','🫙','🧂','🌶️','🥜','🍯','🧃','☕','🍬','🥫','❄️','🧽','🍼','🐾','💊','📦'];
const PRESET_PC = { bread:'bakery', milk:'dairy', eggs:'dairy', beef:'meat', chicken:'meat', rice:'grain', flour:'pantry', sugar:'pantry', oil:'pantry', butter:'dairy',
  potato:'veg', onion:'veg', carrot:'veg', tomato:'veg', cucumber:'veg', apple:'fruit', banana:'fruit', tea:'drink', salt:'spice', pasta:'grain', buckwheat:'grain',
  cheese:'dairy', kefir:'dairy', cottage:'dairy', sourcream:'dairy', water:'drink', cumin:'spice', pepper:'spice', redpepper:'spice', coriander:'spice' };
const PRESET_PRODUCTS = [
  ['cumin','pack',{ru:'Зира', uzc:'Зира', uzl:'Zira', en:'Cumin'}],
  ['pepper','pack',{ru:'Перец чёрный', uzc:'Қора мурч', uzl:'Qora murch', en:'Black pepper'}],
  ['redpepper','pack',{ru:'Перец красный', uzc:'Қизил қалампир', uzl:'Qizil qalampir', en:'Red pepper'}],
  ['coriander','pack',{ru:'Кориандр', uzc:'Кашнич уруғи', uzl:"Kashnich urug'i", en:'Coriander'}],
  ['bread','pcs',{ru:'Хлеб', uzc:'Нон', uzl:'Non', en:'Bread'}],
  ['milk','l',{ru:'Молоко', uzc:'Сут', uzl:'Sut', en:'Milk'}],
  ['eggs','ten',{ru:'Яйца', uzc:'Тухум', uzl:'Tuxum', en:'Eggs'}],
  ['beef','kg',{ru:'Говядина', uzc:'Мол гўшти', uzl:"Mol go'shti", en:'Beef'}],
  ['chicken','kg',{ru:'Курица', uzc:'Товуқ гўшти', uzl:"Tovuq go'shti", en:'Chicken'}],
  ['rice','kg',{ru:'Рис', uzc:'Гуруч', uzl:'Guruch', en:'Rice'}],
  ['flour','kg',{ru:'Мука', uzc:'Ун', uzl:'Un', en:'Flour'}],
  ['sugar','kg',{ru:'Сахар', uzc:'Шакар', uzl:'Shakar', en:'Sugar'}],
  ['oil','l',{ru:'Масло растительное', uzc:'Ўсимлик ёғи', uzl:"O'simlik yog'i", en:'Vegetable oil'}],
  ['butter','pack',{ru:'Масло сливочное', uzc:'Сариёғ', uzl:"Sariyog'", en:'Butter'}],
  ['potato','kg',{ru:'Картошка', uzc:'Картошка', uzl:'Kartoshka', en:'Potatoes'}],
  ['onion','kg',{ru:'Лук', uzc:'Пиёз', uzl:'Piyoz', en:'Onions'}],
  ['carrot','kg',{ru:'Морковь', uzc:'Сабзи', uzl:'Sabzi', en:'Carrots'}],
  ['tomato','kg',{ru:'Помидоры', uzc:'Помидор', uzl:'Pomidor', en:'Tomatoes'}],
  ['cucumber','kg',{ru:'Огурцы', uzc:'Бодринг', uzl:'Bodring', en:'Cucumbers'}],
  ['apple','kg',{ru:'Яблоки', uzc:'Олма', uzl:'Olma', en:'Apples'}],
  ['banana','kg',{ru:'Бананы', uzc:'Банан', uzl:'Banan', en:'Bananas'}],
  ['tea','pack',{ru:'Чай', uzc:'Чой', uzl:'Choy', en:'Tea'}],
  ['salt','pack',{ru:'Соль', uzc:'Туз', uzl:'Tuz', en:'Salt'}],
  ['pasta','pack',{ru:'Макароны', uzc:'Макарон', uzl:'Makaron', en:'Pasta'}],
  ['buckwheat','kg',{ru:'Гречка', uzc:'Гречка', uzl:'Grechka', en:'Buckwheat'}],
  ['cheese','kg',{ru:'Сыр', uzc:'Пишлоқ', uzl:'Pishloq', en:'Cheese'}],
  ['kefir','l',{ru:'Кефир', uzc:'Кефир', uzl:'Kefir', en:'Kefir'}],
  ['cottage','kg',{ru:'Творог', uzc:'Творог', uzl:'Tvorog', en:'Cottage cheese'}],
  ['sourcream','pack',{ru:'Сметана', uzc:'Қаймоқ', uzl:'Qaymoq', en:'Sour cream'}],
  ['water','pcs',{ru:'Вода питьевая', uzc:'Ичимлик суви', uzl:'Ichimlik suvi', en:'Drinking water'}],
];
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
    theme: 'silk', stores: [], products: seedProducts(),
  };
}
function seedProducts() {
  return PRESET_PRODUCTS.map(([key, unit, names]) => ({ id: 'p_' + key, names, unit, pc: PRESET_PC[key] || 'other', prices: {}, pdates: {}, hist: {}, inList: false, qty: 1, got: false }));
}
function normalize() {
  if (!S.look) { S.look = 1; S.theme = 'silk'; } // 1.13: новое оформление включается один раз, тему можно сменить в настройках
  S.theme = THEMES.some(x => x[0] === S.theme) ? S.theme : 'silk';
  if (!Array.isArray(S.incomes)) S.incomes = [];
  if (!Array.isArray(S.debts)) S.debts = [];
  if (!Array.isArray(S.habits)) S.habits = [];
  if (!Array.isArray(S.stores)) S.stores = [];
  if (!Array.isArray(S.pcats)) S.pcats = DEFAULT_PCATS.map(([id, emoji, names]) => ({ id, emoji, names }));
  if (!Array.isArray(S.products)) { S.products = seedProducts(); S.seedV = 2; }
  if ((S.seedV || 0) < 2) { // 1.3: новые готовые продукты (пряности)
    seedProducts().filter(x => ['p_cumin', 'p_pepper', 'p_redpepper', 'p_coriander'].includes(x.id) && !S.products.some(y => y.id === x.id)).forEach(x => S.products.push(x));
    S.seedV = 2;
  }
  if (S.seedV < 3) { // 1.3.4: «10 шт» вводится в штуках; вписанные раньше 30 означали 30 штук, а не 30 десятков
    S.products.forEach(p => { if (p.unit === 'ten' && p.qty >= 10) p.qty = p.qty / 10; });
    S.seedV = 3;
  }
  S.products.forEach(p => { if (!S.pcats.some(c => c.id === p.pc)) p.pc = PRESET_PC[p.id.slice(2)] || 'other'; });
  S.products.forEach(p => {
    p.prices = p.prices || {}; p.pdates = p.pdates || {}; p.qty = +p.qty > 0 ? +p.qty : 1; p.hist = p.hist || {};
    // перенос: текущие цены из версии 1.1 становятся первой записью истории
    Object.keys(p.prices).forEach(sid => { if (!p.hist[sid] && +p.prices[sid] > 0) p.hist[sid] = [{ d: p.pdates[sid] || (d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`)(new Date()), v: +p.prices[sid] }]; });
  });
}
let S;
try { S = JSON.parse(localStorage.getItem(KEY)) || freshState(); } catch { S = freshState(); }
normalize();
const persist = () => { syncGoals(); localStorage.setItem(KEY, JSON.stringify(S)); afterPersist(); };
let tab = 'home'; // приложение всегда открывается с дашборда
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
  ok: '<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  chart: '<svg viewBox="0 0 24 24"><path d="M4 4v16h16M8 15l4-5 3 3 5-7"/></svg>',
  clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/></svg>',
  bell: '<svg viewBox="0 0 24 24"><path d="M6 17V11a6 6 0 0112 0v6l1.5 2h-15zM10 21h4"/></svg>',
  repeat: '<svg viewBox="0 0 24 24"><path d="M5 11a7 7 0 0112-4l2 2M19 13a7 7 0 01-12 4l-2-2M19 4v5h-5M5 20v-5h5"/></svg>',
  mic: '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0013 0M12 18v3"/></svg>',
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
function sheet(html, onMount, onDismiss) {
  const bd = document.createElement('div');
  bd.className = 'backdrop';
  bd.innerHTML = `<div class="sheet">${html}</div>`;
  const close = () => { closePopups(); sheetClose(bd); };
  bd.dismiss = () => { close(); onDismiss && onDismiss(); };
  bd.addEventListener('mousedown', e => { if (e.target === bd) bd.dismiss(); });
  $('#layer').appendChild(bd);
  onMount && onMount(bd.querySelector('.sheet'), close);
  sheetOpen(bd);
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

// выбор времени: часы и минуты кнопками
function timePicker(anchor, value, onPick) {
  closePopups();
  let [h, m] = value ? value.split(':') : ['', ''];
  const el = document.createElement('div'); el.className = 'cal timep';
  const cell = (v, k, cur) => `<button data-${k}="${v}" class="${v === cur ? 'sel' : ''}">${v}</button>`;
  const draw = () => {
    el.innerHTML = `<div class="tp-l">${t('hours')}</div><div class="cal-grid tp">${[...Array(24)].map((_, i) => cell(pad(i), 'h', h)).join('')}</div>
      <div class="tp-l">${t('minutes')}</div><div class="cal-grid tp">${[...Array(12)].map((_, i) => cell(pad(i * 5), 'm', m)).join('')}</div>
      <div class="cal-foot"><button data-x="clear">${t('clear')}</button><button data-x="ok">${t('doneBtn2')}</button></div>`;
  };
  el.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.x === 'clear') { el.remove(); onPick(''); return; }
    if (b.dataset.x === 'ok') { el.remove(); return; }
    if (b.dataset.h) { h = b.dataset.h; m = m || '00'; }
    if (b.dataset.m) { m = b.dataset.m; h = h || '09'; }
    onPick(h + ':' + m); draw();
    if (b.dataset.m) el.remove();
  };
  draw(); placePopup(el, anchor);
}

/* ================= FORM ================= */
// fields: {key, type: text|textarea|date|select|priority|amount|range, label, value, options, required}
function openForm({ title, fields, onSave, onDelete, onCancel, onChange, check }) {
  const vals = {}; fields.forEach(f => vals[f.key] = f.type === 'list' ? [...(f.value && f.value.length ? f.value : [''])] : f.value ?? (f.type === 'priority' ? 'mid' : f.type === 'range' ? 0 : ''));
  const prOpts = [['low', 'prLow'], ['mid', 'prMid'], ['high', 'prHigh']];
  const fieldHtml = f => {
    const lab = `<label>${esc(f.label)}</label>`;
    switch (f.type) {
      case 'textarea': return `${lab}<textarea class="input" data-k="${f.key}">${esc(vals[f.key])}</textarea>`;
      case 'date': return `${lab}<button type="button" class="input picker" data-k="${f.key}" data-pick="date"></button>`;
      case 'time': return `${lab}<button type="button" class="input picker" data-k="${f.key}" data-pick="time"></button>`;
      case 'select': return `${lab}<button type="button" class="input picker" data-k="${f.key}" data-pick="select"></button>`;
      case 'priority': return `${lab}<div class="chips-pick" data-k="${f.key}">${prOpts.map(([v, k]) => `<button type="button" data-v="${v}">${t(k)}</button>`).join('')}</div>`;
      case 'amount': return `${lab}<input class="input" inputmode="numeric" data-k="${f.key}" placeholder="0" value="${vals[f.key] ? fmtNum(vals[f.key]) : ''}">`;
      case 'action': return `<button type="button" class="btn ghost small" data-act="${f.key}">${esc(f.label)}</button>`;
      case 'choice': return `${lab}<div class="chips-pick emoji-pick" data-k="${f.key}">${f.options.map(o => `<button type="button" data-v="${esc(o.value)}">${esc(o.label)}</button>`).join('')}</div>`;
      case 'days': return `${lab}<div class="chips-pick days-pick" data-days="${f.key}">${WD_SHORT[S.lang].map((w, i) => `<button type="button" data-day="${i}">${w}</button>`).join('')}</div>`;
      case 'list': return `${lab}<div class="multi" data-k="${f.key}"></div><button type="button" class="btn ghost small" data-addrow="${f.key}">+ ${esc(f.addLabel)}</button>`;
      case 'hint': return `<div class="hint">${esc(f.label)}</div>`;
      case 'range': return `<label>${esc(f.label)}: <b data-rv>${vals[f.key]}%</b></label><input type="range" min="0" max="100" step="5" data-k="${f.key}" value="${vals[f.key]}">`;
      default: return `${lab}<input class="input" data-k="${f.key}" value="${esc(vals[f.key])}">`;
    }
  };
  sheet(`<h4>${esc(title)}</h4>${fields.map(f => `<div class="field ${f.half ? 'half ' + f.half : ''}" data-f="${f.key}">${fieldHtml(f)}<div class="err hidden"></div></div>`).join('')}
    <div class="actions">${onDelete ? `<button class="btn ghost" data-a="del" style="flex:0;color:var(--red)">${t('del')}</button>` : ''}
    <button class="btn ghost" data-a="cancel">${t('cancel')}</button><button class="btn" data-a="save">${t('save')}</button></div>`, (el, close) => {
    const refresh = () => fields.forEach(f => {
      const node = el.querySelector(`[data-k="${f.key}"]`);
      if (f.type === 'date') node.innerHTML = vals[f.key] ? `<span>${fmtDate(vals[f.key])}</span>${ICON.cal}` : `<span class="ph">${t('choose')}</span>${ICON.cal}`;
      if (f.type === 'days') el.querySelectorAll(`[data-days="${f.key}"] button`).forEach(b => b.classList.toggle('on', vals[f.key].includes(+b.dataset.day)));
      if (f.type === 'time') node.innerHTML = vals[f.key] ? `<span>${vals[f.key]}</span>${ICON.clock}` : `<span class="ph">${t('choose')}</span>${ICON.clock}`;
      if (f.type === 'select') { const o = f.options.find(o => o.value === vals[f.key]); node.innerHTML = o ? `<span>${o.color ? `<span class="dot" style="background:${o.color}"></span>` : ''}${esc(o.label)}</span>${ICON.down}` : `<span class="ph">${t('choose')}</span>${ICON.down}`; }
      if (f.type === 'priority' || f.type === 'choice') node.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.v === vals[f.key]));
    });
    refresh();
    el.addEventListener('click', e => {
      const act = e.target.closest('[data-act]');
      if (act) { close(); fields.find(f => f.key === act.dataset.act).onClick({ ...vals }); return; }
      const p = e.target.closest('[data-pick]');
      if (p) {
        const f = fields.find(f => f.key === p.dataset.k);
        const set = v => { vals[f.key] = v; onChange && onChange(vals, f.key); refresh(); };
        if (p.dataset.pick === 'date') calendar(p, vals[f.key], set);
        else if (p.dataset.pick === 'time') timePicker(p, vals[f.key], set);
        else dropdown(p, f.options, vals[f.key], set);
      }
      const day = e.target.closest('[data-day]');
      if (day) { const k = day.parentElement.dataset.days, n = +day.dataset.day; vals[k] = vals[k].includes(n) ? vals[k].filter(x => x !== n) : [...vals[k], n].sort(); refresh(); return; }
      const chip = e.target.closest('.chips-pick button');
      if (chip) { vals[chip.parentElement.dataset.k] = chip.dataset.v; refresh(); }
    });
    // список однотипных строк (несколько задач сразу)
    const hideBy = f => f.hides && el.querySelector(`[data-f="${f.hides}"]`)?.classList.toggle('hidden', vals[f.key].some(v => v.trim()));
    const drawList = (key, focusIdx) => {
      const f = fields.find(f => f.key === key), box = el.querySelector(`.multi[data-k="${key}"]`);
      box.innerHTML = vals[key].map((v, i) => `<div class="multi-row"><span class="multi-n">${f.marks && f.marks[i] ? '✓' : i + 1}</span><input class="input" data-li="${i}" value="${esc(v)}" placeholder="${esc(f.placeholder || '')}" enterkeyhint="next">
        ${vals[key].length > 1 ? `<button type="button" class="icon-btn" data-rmrow="${i}">${ICON.del}</button>` : ''}</div>`).join('');
      hideBy(f);
      if (focusIdx != null) box.querySelector(`[data-li="${focusIdx}"]`)?.focus();
    };
    fields.filter(f => f.type === 'list').forEach(f => {
      drawList(f.key);
      const box = el.querySelector(`.multi[data-k="${f.key}"]`);
      box.addEventListener('input', e => { const i = e.target.dataset.li; if (i != null) { vals[f.key][+i] = e.target.value; hideBy(f); } });
      box.addEventListener('keydown', e => {
        const i = e.target.dataset.li; if (i == null || e.key !== 'Enter') return;
        e.preventDefault();
        if (+i === vals[f.key].length - 1) { if (!e.target.value.trim()) return; vals[f.key].push(''); drawList(f.key, +i + 1); }
        else box.querySelector(`[data-li="${+i + 1}"]`).focus();
      });
      box.addEventListener('click', e => { const b = e.target.closest('[data-rmrow]'); if (!b) return; const i = +b.dataset.rmrow; vals[f.key].splice(i, 1); [f.ids, f.marks].forEach(a => a && a.splice(i, 1)); drawList(f.key); });
      el.querySelector(`[data-addrow="${f.key}"]`).addEventListener('click', () => { vals[f.key].push(''); drawList(f.key, vals[f.key].length - 1); });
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
    el.querySelector('[data-a=cancel]').onclick = () => { close(); onCancel && onCancel(); };
    if (onDelete) el.querySelector('[data-a=del]').onclick = async () => { close(); await onDelete(); };
    el.querySelector('[data-a=save]').onclick = () => {
      let ok = true;
      const extra = check ? check(vals) : {};
      fields.forEach(f => {
        const box = el.querySelector(`[data-f="${f.key}"] .err`);
        let msg = '';
        if (f.required && f.type === 'amount' && !(vals[f.key] > 0)) msg = t('errAmount');
        else if (f.required && f.type === 'list' && !vals[f.key].some(x => x.trim())) msg = t('errName');
        else if (f.required && f.type !== 'list' && !String(vals[f.key]).trim()) msg = f.type === 'select' ? t('choose') : t('errName');
        msg = msg || extra[f.key] || '';
        box.textContent = msg; box.classList.toggle('hidden', !msg);
        if (msg) ok = false;
      });
      if (!ok) return;
      fields.forEach(f => { if (typeof vals[f.key] === 'string') vals[f.key] = vals[f.key].trim(); });
      close(); onSave(vals);
    };
    const first = el.querySelector('input.input'); if (first && !('ontouchstart' in window)) first.focus();
  }, onCancel);
}
const fmtNum = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

/* ================= ПОВТОРЫ И НАПОМИНАНИЯ ================= */
const REPEATS = [['', 'rpNone'], ['day', 'rpDay'], ['work', 'rpWork'], ['week', 'rpWeek'], ['month', 'rpMonth'], ['year', 'rpYear']];
const REMINDS = [['', 'rmNone'], ['0', 'rm0'], ['10', 'rm10'], ['30', 'rm30'], ['60', 'rm60'], ['1440', 'rm1440']];
const opts = a => a.map(([value, k]) => ({ value, label: t(k) }));
// поля «Время / Напомнить / Повторять» — общие для задач и покупок
const planFields = x => [
  { key: 'time', type: 'time', label: t('fTime'), value: x?.time, half: 'r' },
  { key: 'remind', type: 'select', label: t('fRemind'), value: x?.remind || '', options: opts(REMINDS), half: 'l' },
  { key: 'repeat', type: 'select', label: t('fRepeat'), value: x?.repeat || '', options: opts(REPEATS), half: 'r' },
];
const planHooks = {
  onChange: (v, key) => { if (key === 'time' && v.time && !v.remind) v.remind = '0'; },
  check: v => (v.time || v.remind || v.repeat) && !v.date ? { date: t('errDate') } : {},
};
// следующая дата; dom — исходное число месяца (31-е не «сползает» на 28-е)
function nextDate(date, rep, dom) {
  const [y, m, d] = date.split('-').map(Number);
  if (rep === 'month' || rep === 'year') {
    const ty = rep === 'year' ? y + 1 : m === 12 ? y + 1 : y, tm = rep === 'year' ? m : m === 12 ? 1 : m + 1;
    return `${ty}-${pad(tm)}-${pad(Math.min(dom || d, new Date(ty, tm, 0).getDate()))}`;
  }
  let n = iso(new Date(y, m - 1, d + (rep === 'week' ? 7 : 1)));
  if (rep === 'work') while ([0, 6].includes(new Date(n + 'T00:00').getDay())) n = nextDate(n, 'day');
  return n;
}
// запомнить исходное число месяца, когда пользователь задал дату
function setDom(x, oldDate) { if (!x.repeat) delete x.dom; else if (!x.dom || x.date !== oldDate) x.dom = +x.date.slice(8); }
// выполнено повторяющееся: создаём следующий раз; возвращает его дату
function spawnNext(coll, x, flag) {
  if (!x.repeat || !x.date) return '';
  let d = x.date; const td = todayIso();
  do d = nextDate(d, x.repeat, x.dom); while (d < td);
  const { ord, nextId, doneAt, ...copy } = x;
  const n = { ...copy, id: uid(), date: d, [flag]: false };
  S[coll].unshift(n); x.nextId = n.id; x.repeat = '';
  return d;
}
// отметку сняли: убираем созданный следующий раз и возвращаем повтор
function unspawn(coll, x, flag) {
  const n = x.nextId && S[coll].find(i => i.id === x.nextId && !i[flag]);
  if (n) { x.repeat = n.repeat; x.dom = n.dom; S[coll] = S[coll].filter(i => i !== n); }
  delete x.nextId;
}
const planMarks = x => `${x.repeat ? `<span class="rico" title="${t(REPEATS.find(r => r[0] === x.repeat)?.[1] || 'fRepeat')}">${ICON.repeat}</span>` : ''}${x.remind ? `<span class="rico" title="${t('fRemind')}">${ICON.bell}</span>` : ''}`;
const remindAt = (x, date) => new Date(date + 'T' + (x.time || '09:00') + ':00').getTime() - (+x.remind) * 60000;
const strId = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return (h & 0x7fffffff) || 1; };
const TEST_ID = 2147483000;
// все будущие напоминания, ближайшие первыми
function reminders(from = Date.now()) {
  const out = [];
  [['tasks', 'done', 'tasks'], ['buys', 'bought', 'buy']].forEach(([coll, flag, tabId]) => S[coll].forEach(x => {
    if (x[flag] || !x.remind || !x.date) return;
    let d = x.date;
    for (let i = 0; i < (x.repeat ? 400 : 1) && out.filter(r => r.src === x.id).length < 14; i++) {
      const at = remindAt(x, d);
      if (at > from) out.push({ id: strId(x.id + d), src: x.id, at, tab: tabId, title: x.title, body: [fmtDate(d), x.time, x.price ? fmtMoney(x.price) : ''].filter(Boolean).join(' · ') });
      if (x.repeat) d = nextDate(d, x.repeat, x.dom);
    }
  }));
  S.debts.forEach(x => {
    if (x.closed || !x.remind || !x.date) return;
    const at = remindAt(x, x.date);
    if (at > from) out.push({ id: strId(x.id + x.date), src: x.id, at, tab: 'money', title: t(x.dir === 'in' ? 'debtRmIn' : 'debtRmOut', x.title), body: fmtMoney(debtLeft(x)) + ' · ' + fmtDate(x.date) });
  });
  S.habits.forEach(h => {
    if (!h.time) return;
    for (let i = 0; i < 10; i++) {
      const d = addDays(todayIso(), i), at = new Date(d + 'T' + h.time + ':00').getTime();
      if (at > from && habitOn(h, d) && !h.log[d]) out.push({ id: strId(h.id + d), src: h.id, at, tab: 'tasks', title: h.title, body: t('habitRm') });
    }
  });
  return out.sort((a, b) => a.at - b.at).slice(0, 100);
}
const LN = NATIVE && window.Capacitor.Plugins && window.Capacitor.Plugins.LocalNotifications;
let notifPerm = 'prompt', remindSig = null, remindJob = Promise.resolve(), remindTm = 0;
async function readPerm() {
  try { notifPerm = LN ? (await LN.checkPermissions()).display : 'Notification' in window ? Notification.permission : 'denied'; } catch { notifPerm = 'denied'; }
  return notifPerm;
}
async function askPerm() {
  if (await readPerm() !== 'granted') {
    try { notifPerm = LN ? (await LN.requestPermissions()).display : 'Notification' in window ? await Notification.requestPermission() : 'denied'; } catch { /* остаётся прежнее */ }
  }
  if (notifPerm !== 'granted') toast(t('tRemindOff'));
  remindSig = null; syncReminders(); if (tab === 'settings') render();
  return notifPerm === 'granted';
}
const toNative = r => ({ id: r.id, title: r.title, body: r.body, channelId: 'remind', smallIcon: 'ic_stat_kundalik', extra: { tab: r.tab }, schedule: { at: new Date(r.at), allowWhileIdle: true } });
function syncReminders() {
  if (!LN) return;
  remindJob = remindJob.then(async () => {
    const list = reminders(), sig = JSON.stringify([S.lang, list]);
    if (sig === remindSig || await readPerm() !== 'granted') return;
    await LN.createChannel({ id: 'remind', name: t('reminders'), importance: 4, visibility: 1, vibration: true });
    const old = (await LN.getPending()).notifications.filter(n => n.id !== TEST_ID);
    if (old.length) await LN.cancel({ notifications: old.map(n => ({ id: n.id })) });
    if (list.length) await LN.schedule({ notifications: list.map(toNative) });
    remindSig = sig;
  }).catch(e => console.warn('reminders', e));
}
function afterPersist() { famTouch(); clearTimeout(remindTm); remindTm = setTimeout(syncReminders, 400); }
// после сохранения формы: спросить разрешение или предупредить, что время прошло
function afterPlan(x) {
  if (!x.remind || x.done || x.bought || x.closed) return;
  if (!x.repeat && remindAt(x, x.date) <= Date.now()) toast(t('tRemindPast', x.title));
  else askPerm();
}
async function testReminder() {
  if (!await askPerm()) return;
  const r = { id: TEST_ID, at: Date.now() + 5000, tab: 'settings', title: 'Kundalik', body: t('rmTestBody') };
  toast(t('rmTestSent'));
  if (LN) { await remindJob; await LN.createChannel({ id: 'remind', name: t('reminders'), importance: 4, visibility: 1, vibration: true }); await LN.schedule({ notifications: [toNative(r)] }); }
  else setTimeout(() => webNotify(r), 5000);
}
function webNotify(r) {
  toast(r.title + ' · ' + r.body);
  if (notifPerm !== 'granted') return;
  const o = { body: r.body, icon: 'icon.svg', tag: 'k' + r.id };
  if (swReg) swReg.showNotification(r.title, o).catch(() => {}); else try { new Notification(r.title, o); } catch { /* только через service worker */ }
}

/* ================= РЕЗЕРВНАЯ КОПИЯ ================= */
const FS = NATIVE && window.Capacitor.Plugins && window.Capacitor.Plugins.Filesystem;
const backupText = () => JSON.stringify({ app: 'kundalik', version: APP_VERSION, saved: new Date().toISOString(), data: S }, null, 2);
const lastBackup = () => localStorage.getItem(KEY + '.bkDate') || '';
const hasData = () => ['goals', 'tasks', 'buys', 'expenses', 'incomes', 'debts', 'habits', 'stores'].some(k => (S[k] || []).length);
// раз в день — файл в Documents/Kundalik; храним 7 последних своих файлов
async function autoBackup(force) {
  if (!FS || !hasData() || (!force && lastBackup().slice(0, 10) === todayIso())) return;
  let inst = localStorage.getItem(KEY + '.inst'); // после переустановки старые файлы чужие, поэтому имя своё
  if (!inst) { inst = Math.random().toString(36).slice(2, 6); localStorage.setItem(KEY + '.inst', inst); }
  const path = `Kundalik/kundalik-${todayIso()}-${inst}.json`;
  try {
    await FS.writeFile({ path, data: backupText(), directory: 'DOCUMENTS', encoding: 'utf8', recursive: true });
    const now = new Date(); localStorage.setItem(KEY + '.bkDate', `${iso(now)} ${pad(now.getHours())}:${pad(now.getMinutes())}`);
    localStorage.removeItem(KEY + '.bkErr');
    const files = [...new Set([...JSON.parse(localStorage.getItem(KEY + '.bkFiles') || '[]'), path])];
    while (files.length > 7) await FS.deleteFile({ path: files.shift(), directory: 'DOCUMENTS' }).catch(() => {});
    localStorage.setItem(KEY + '.bkFiles', JSON.stringify(files));
  } catch (e) { console.warn('backup', e); localStorage.setItem(KEY + '.bkErr', '1'); }
  if (tab === 'settings' && !$('#layer').children.length) render();
}
async function exportBackup() {
  const name = `kundalik-${todayIso()}.json`;
  if (FS) {
    try {
      const { uri } = await FS.writeFile({ path: name, data: backupText(), directory: 'CACHE', encoding: 'utf8' });
      await window.Capacitor.Plugins.Share.share({ title: name, files: [uri] });
    } catch (e) { if (!/cancel/i.test(e?.message || '')) toast(t('bkFail')); }
    return;
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([backupText()], { type: 'application/json' })); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  const now = new Date(); localStorage.setItem(KEY + '.bkDate', `${iso(now)} ${pad(now.getHours())}:${pad(now.getMinutes())}`);
  render(); toast(t('exportOk'));
}
const bkLabel = () => { const [d, h] = lastBackup().split(' '); return localStorage.getItem(KEY + '.bkErr') ? t('bkFail') : d ? t('bkLast', fmtDate(d) + ' ' + h) : t('bkNever'); };

/* ================= GOALS ================= */
// план действий: шаги цели — это задачи с полем goal; go — место в плане
const stepsOf = g => S.tasks.filter(x => x.goal === g.id).sort((a, b) => (a.go ?? 0) - (b.go ?? 0));
const goalOf = x => x.goal && S.goals.find(g => g.id === x.goal);
// у цели с планом прогресс считается по шагам
function syncGoals() {
  S.goals.forEach(g => {
    const st = stepsOf(g); if (!st.length) return;
    const n = st.filter(x => x.done).length;
    g.progress = Math.floor(n / st.length * 100);
    if (n < st.length) g.doneAt = null;
    else if (!g.doneAt) { g.doneAt = todayIso(); delete g.folded; setTimeout(() => celebrate(t('tGoalDone', g.title))); }
  });
}
function addSteps(g, titles, rest = {}) {
  let go = Math.max(-1, ...stepsOf(g).map(x => x.go ?? 0)), first;
  titles.forEach(title => { const x = { id: uid(), done: false, date: '', priority: 'mid', note: '', ...rest, title, goal: g.id, go: ++go }; first = first || x; S.tasks.push(x); });
  delete g.folded; return first;
}
function goalForm(g) {
  const st = g ? stepsOf(g) : [], ids = st.map(x => x.id);
  openForm({
    title: g ? t('editGoal') : t('newGoal'),
    fields: [
      { key: 'title', type: 'text', label: t('fName'), value: g?.title, required: true },
      { key: 'plan', type: 'list', label: t('gPlan'), value: st.map(x => x.title), ids, marks: st.map(x => x.done), hides: 'progress', addLabel: t('gMoreStep'), placeholder: t('gStepPh') },
      { key: 'ph', type: 'hint', label: t('gHint') },
      { key: 'deadline', type: 'date', label: t('fDeadline'), value: g?.deadline },
      { key: 'progress', type: 'range', label: t('fProgress'), value: g?.progress ?? 0 },
      { key: 'note', type: 'textarea', label: t('fNote'), value: g?.note },
    ],
    onSave: ({ plan, ph, ...v }) => {
      if (g) Object.assign(g, v); else S.goals.unshift({ id: uid(), created: todayIso(), ...v });
      const item = g || S.goals[0], names = plan.map(x => x.trim());
      // строки с id — уже существующие шаги: переименовать; пропавшие или очищенные — удалить
      const keep = new Set(ids.filter((id, i) => names[i]));
      S.tasks = S.tasks.filter(x => x.goal !== item.id || keep.has(x.id));
      ids.forEach((id, i) => { const x = S.tasks.find(x => x.id === id); if (x) x.title = names[i]; });
      const fresh = names.slice(ids.length).filter(Boolean); if (fresh.length) addSteps(item, fresh);
      if (stepsOf(item).length) toast(t('tSavedGoal', item.title));
      else if (item.progress >= 100 && !item.doneAt) { item.doneAt = todayIso(); celebrate(t('tGoalDone', item.title)); }
      else { if (item.progress < 100) item.doneAt = null; toast(t('tSavedGoal', item.title)); }
      persist(); render();
    },
    onDelete: g && (() => delGoal(g)),
  });
}
async function delGoal(g) {
  const n = stepsOf(g).length;
  if (!n) return delItem('goals', g);
  if (!await confirmBox({ title: t('confirmTitle'), msg: t('gDelPlan', g.title, n), ok: t('del') })) return;
  S.tasks = S.tasks.filter(x => x.goal !== g.id); S.goals = S.goals.filter(x => x !== g);
  persist(); render(); toast(t('tDeleted', g.title));
}
// узкий список: строки в одной карточке
const clist = (a, row) => `<div class="card clist">${a.map(row).join('')}</div>`;
function renderGoals() {
  const active = S.goals.filter(g => !g.doneAt), done = S.goals.filter(g => g.doneAt);
  const card = g => {
    const late = g.deadline && !g.doneAt && g.deadline < todayIso();
    const st = stepsOf(g), fold = g.folded ?? !!g.doneAt;
    return `<div class="card clist goal"><div class="crow item ${g.doneAt ? 'done' : ''}" data-id="${g.id}">
      <div class="body" ${st.length ? 'data-fold' : ''}><span class="name">${esc(g.title)}</span>
      ${g.deadline ? `<small class="${late ? 'late' : ''}">${fmtDate(g.deadline)}</small>` : ''}
      ${g.note ? `<div class="cnote">${esc(g.note)}</div>` : ''}
      <div class="progress"><i style="width:${g.progress || 0}%;${g.doneAt ? 'background:var(--green)' : ''}"></i></div></div>
      ${st.length ? `<button class="g-cnt ${fold ? '' : 'open'}" data-fold title="${t('gPlan')}"><b>${st.filter(x => x.done).length}/${st.length}</b>${ICON.down}</button>` : g.doneAt ? '' : `<div class="qty"><button data-step="-10">−</button><span class="qv">${g.progress || 0}%</span><button data-step="10">+</button></div>`}
      <button class="icon-btn" data-edit>${ICON.edit}</button></div>
      ${st.length && !fold ? `<div class="g-plan">${st.map(x => taskRow(x, true, 'g' + g.id)).join('')}</div>` : ''}
      ${g.doneAt || (st.length && fold) ? '' : `<button class="g-add" data-addstep="${g.id}">+ ${t(st.length ? 'gAddStep' : 'gMakePlan')}</button>`}</div>`;
  };
  return `<h2>${t('goalsTitle')}</h2>` + (S.goals.length ? `
    ${active.length ? `<h3>${t('goalsActive')}</h3>${active.map(card).join('')}` : ''}
    ${done.length ? `<h3>${t('goalsDone')}</h3>${done.map(card).join('')}` : ''}` : empty('🎯', 'emptyGoals'));
}

function goalClick(e) {
  const q = x => e.target.closest(x), g = S.goals.find(g => g.id === (q('[data-addstep]')?.dataset.addstep || q('[data-id]')?.dataset.id));
  if (q('[data-addstep]')) { taskForm(null, '', { goal: g.id }); return true; }
  if (g && q('[data-fold]')) { g.folded = !(g.folded ?? !!g.doneAt); persist(); render(); return true; }
  const st = !g && q('[data-id]') && S.tasks.find(x => x.id === q('[data-id]').dataset.id);
  if (st && q('[data-check]')) toggleTask(st); else if (st && q('[data-edit]')) taskForm(st);
  return !!st;
}
function toggleTask(item) {
  item.done = !item.done;
  const next = item.done ? spawnNext('tasks', item, 'done') : (unspawn('tasks', item, 'done'), '');
  persist(); render();
  if (item.done && item.date && item.date <= todayIso() && !S.tasks.some(x => !x.done && x.date && x.date <= todayIso())) return celebrate(t('allDone'));
  if (item.done) toast(next ? t('tNextRepeat', item.title, fmtDate(next)) : t('tTaskDone', item.title));
}

/* ================= ГЛАВНАЯ ================= */
function renderHome() {
  const td = todayIso(), week = addDays(td, 7);
  const byTime = (a, b) => a.date.localeCompare(b.date) || (a.ord ?? 1e9) - (b.ord ?? 1e9) || ((a.time || '99') + PR_ORDER[a.priority]).localeCompare((b.time || '99') + PR_ORDER[b.priority]);
  // задачи: сначала сегодняшние, потом просроченные
  const open = S.tasks.filter(x => !x.done && x.date === td).sort(byTime), late = S.tasks.filter(x => !x.done && x.date && x.date < td).sort(byTime);
  const done = S.tasks.filter(x => x.done && x.date === td), all = open.length + done.length, rows = [...open, ...late], more = rows.length - 5;
  const pct = all ? Math.round(done.length / all * 100) : 0;
  const tasks = `<div class="card h-day"><div class="h-ring" style="--p:${pct}"><b>${all ? pct + '%' : '–'}</b></div>
      <div class="h-dt"><b>${all ? t('todayDone', done.length, all) : t('todayFree')}</b>${late.length ? `<small class="over">${t('hLate', late.length)}</small>` : ''}
      ${rows.length ? '' : `<button class="btn ghost small" data-addday="${td}">+ ${t('hAddTask')}</button>`}</div></div>
    ${rows.length ? clist(rows.slice(0, 5), x => taskRow(x, x.date < td, null)) : ''}
    ${more > 0 ? `<button class="h-more" data-go="tasks:today">${t('hMore', more)}</button>` : ''}`;
  const habits = S.habits.filter(h => habitOn(h, td));
  const money = moneyCard();
  // плитки разделов
  const goals = S.goals.filter(g => !g.doneAt), avg = goals.length ? Math.round(goals.reduce((s, g) => s + (g.progress || 0), 0) / goals.length) : 0;
  const buys = S.buys.filter(b => !b.bought), bsum = sumOf(buys.map(b => ({ amount: b.price })));
  const food = S.products.filter(p => p.inList && !p.got), fsum = food.reduce((s, p) => s + (priceList(p)[0]?.v || 0) * p.qty, 0);
  // список покупок виден, пока в нём есть некупленное; тогда плитка «Продукты» не нужна
  const basket = food.length ? [...food.sort(byCat), ...S.products.filter(p => p.inList && p.got).sort(byCat)] : [];
  const shop = basket.length ? `<h3 class="day-h"><span>🧺 ${t('tabFood')} · ${basket.length - food.length}/${basket.length}</span><button class="h-all" data-go="food:list">${t('hFoodAll')}</button></h3>
    ${clist(basket, shopRow)}<button class="h-more" data-shopadd>+ ${t('hFoodAdd')}${fsum ? ` <small>≈ ${fmtMoney(fsum)}</small>` : ''}</button>` : '';
  const debts = S.debts.filter(d => !d.closed), owe = dir => debts.filter(d => d.dir === dir).reduce((s, d) => s + debtLeft(d), 0), din = owe('in'), dout = owe('out');
  const tile = (go, ico, k, n, sub) => `<button class="card h-tile" data-go="${go}"><span class="h-tn"><span>${ico} ${t(k)}</span>${n ? `<b>${n}</b>` : ''}</span>${sub}</button>`;
  const tiles = `<div class="h-tiles">
    ${tile('goals', '🎯', 'tabGoals', goals.length, goals.length ? `<div class="progress"><i style="width:${avg}%"></i></div><small>${t('hAvg', avg)}</small>` : `<small>${t('hNoGoals')}</small>`)}
    ${tile('buy', '🛒', 'tabBuy', buys.length, `<small>${buys.length ? (bsum ? fmtMoney(bsum) : t('buyPlanned')) : t('hNoBuys')}</small>`)}
    ${shop ? '' : tile('food:list', '🧺', 'tabFood', 0, `<small>${t('hNoFood')}</small>`)}
    ${tile('money:debt', '🤝', 'debtTitle', debts.length, debts.length ? `${din ? `<small>${t('owedToMe')}<br><b class="good-t">${fmtMoney(din)}</b></small>` : ''}${dout ? `<small>${t('iOwe')}<br><b class="over">${fmtMoney(dout)}</b></small>` : ''}` : `<small>${t('hNoDebts')}</small>`)}</div>`;
  // что впереди: задачи после сегодня, покупки и долги, включая просроченные
  const soon = [...S.tasks.filter(x => !x.done && x.date > td && x.date <= week).map(x => [x, r => taskRow(r, true, null)]),
    ...buys.filter(b => b.date && b.date <= week).map(b => [b, buyRow]), ...debts.filter(d => d.date && d.date <= week).map(d => [d, debtRow])]
    .sort((a, b) => a[0].date.localeCompare(b[0].date) || (a[0].time || '99').localeCompare(b[0].time || '99'));
  return `<h3 class="day-h h-first"><span>${t('todayTitle')}</span><button class="h-all" data-go="tasks:list">${t('hAll')}</button></h3>${tasks}${shop}
    ${habits.length ? `<h3>${t('habitsTitle')}</h3><div class="hab-chips">${habits.map(h => `<button data-habit="${h.id}" data-hd="${td}" class="${h.log[td] ? 'on' : ''}">${h.log[td] ? ICON.ok : ''}${esc(h.title)}</button>`).join('')}</div>` : ''}
    <h3 class="day-h"><span>${t('tabMoney')}</span><button class="h-all" data-go="money:exp">${t('hRecords')}</button></h3>${money}${tiles}
    ${soon.length ? `<h3>${t('hSoon')}</h3>${clist(soon.slice(0, 6), ([x, f]) => f(x))}${soon.length > 6 ? `<button class="h-more" data-go="tasks:cal">${t('hMore', soon.length - 6)}</button>` : ''}` : ''}`;
}
const shopRow = p => {
  const b = priceList(p)[0];
  return `<div class="crow item shop ${p.got ? 'done' : ''}" data-pid="${p.id}"><button class="check ${p.got ? 'on' : ''}"></button>
    <div class="body"><span class="pc-ico">${pcatById(p.pc).emoji}</span><span class="name">${esc(prodName(p))}</span> ${famWho(p)}
      ${b && !p.got ? `<small class="line">${esc(b.s.name)} · ${fmtMoney(b.v * p.qty)}</small>` : ''}</div><small class="shop-q">${qtyLabel(p)}</small></div>`;
};
// единственная сводка по расходам: месяц, остаток, категории с лимитами, последние 7 дней
let allCats = false;
function moneyCard() {
  const td = todayIso(), key = monthKey(monthCursor.y, monthCursor.m), list = inMonth(S.expenses, key);
  const total = sumOf(list), income = sumOf(inMonth(S.incomes, key)), left = income - total;
  const cats = [...S.cats, null].map(c => {
    const v = sumOf(list.filter(e => c ? e.cat === c.id : !catById(e.cat))), lim = c?.limit;
    return { c, v, lim, st: !lim ? '' : v > lim ? 'over' : v >= lim * 0.8 ? 'near' : '' };
  }).filter(r => r.v || (r.lim && key === td.slice(0, 7))).sort((a, b) => b.v - a.v);
  const color = c => c?.color || '#999';
  // первые пять; категории на пределе лимита видны всегда
  const shown = allCats || cats.length <= 6 ? cats : cats.filter((r, i) => i < 5 || r.st), hidden = cats.length - shown.length;
  const row = ({ c, v, lim, st }) => `<div class="m-cat" ${c ? `data-limit="${c.id}"` : ''}><span class="dot" style="background:${color(c)}"></span><span class="m-n">${esc(catName(c))}</span>
      <small>${total ? Math.round(v / total * 100) : 0}%</small><b class="${st}">${fmtMoney(v)}</b>
      ${lim ? `<span class="m-lim"><span class="bar"><i class="${st}" style="width:${Math.min(100, v / lim * 100)}%;background:${color(c)}"></i></span><small class="${st}">${t('hLimit', fmtNum(lim))}</small></span>` : ''}</div>`;
  const days = [6, 5, 4, 3, 2, 1, 0].map(i => { const d = addDays(td, -i); return { d, v: sumOf(S.expenses.filter(e => e.date === d)) }; }), max = Math.max(...days.map(x => x.v));
  const week = key !== td.slice(0, 7) ? '' : `<div class="sep"></div>` + (max ? `<div class="note">${t('hDays')}</div><div class="mbars h-bars">${days.map(x => `<button data-goday="${x.d}" class="${x.d === td ? 'on' : ''}" title="${fmtDate(x.d)}: ${fmtMoney(x.v)}"><span class="mv">${shortNum(x.v)}</span>
        <span class="mb"><i style="height:${x.v / max * 100}%"></i></span><small>${WD_SHORT[S.lang][wdOf(x.d)]}</small></button>`).join('')}</div>` : `<div class="note">${t('hNoDays')}</div>`);
  return `<div class="card m-card">${monthNav()}
    <div class="m-sum"><div><small>${t('monthTotal')}</small><div class="total">${fmtMoney(total)}</div></div>
      ${income ? `<div class="m-left"><small>${t(left < 0 ? 'overShort' : 'leftShort')}</small><b class="${left < 0 ? 'over' : 'good-t'}">${fmtMoney(Math.abs(left))}</b><small>${t('incomeShort')}: ${fmtMoney(income)}</small></div>` : ''}</div>
    ${total ? `<div class="m-stack">${cats.filter(r => r.v).map(r => `<i style="flex:${r.v} 1 0;background:${color(r.c)}" title="${esc(catName(r.c))}: ${fmtMoney(r.v)}"></i>`).join('')}</div>` : `<div class="note">${t('emptyMoney')}</div>`}
    ${shown.map(row).join('')}
    ${hidden || allCats && cats.length > 6 ? `<button class="h-more" data-allcats>${hidden ? t('hMore', hidden) : t('hLess')}</button>` : ''}
    ${cats.length ? `<div class="note">${t('limitTap')}</div>` : `<button class="btn ghost small" data-limit="">${t('limitAdd')}</button>`}${week}</div>`;
}
function homeClick(e) {
  const sr = e.target.closest('.shop');
  if (sr) { // отметка по нажатию на всю строку; последняя завершает покупку, и список уходит с главной
    const p = S.products.find(x => x.id === sr.dataset.pid); p.got = !p.got; persist(); render();
    if (!S.products.some(x => x.inList && !x.got)) finishShopping();
    return true;
  }
  if (e.target.closest('[data-shopadd]')) { addToListSheet(); return true; }
  const lm = e.target.closest('[data-limit]');
  if (lm) { limitForm(catById(lm.dataset.limit)); return true; }
  if (e.target.closest('[data-allcats]')) { allCats = !allCats; render(); return true; }
  const gd = e.target.closest('[data-goday]');
  if (gd) { calSel = gd.dataset.goday; calCur = null; taskSeg = 'cal'; setTab('tasks'); return true; }
  const go = e.target.closest('[data-go]');
  if (!go) return taskClick(e);
  const [to, seg] = go.dataset.go.split(':');
  if (to === 'money') moneySeg = seg; // открываем тот же месяц, что на карточке
  if (to === 'food') foodSeg = seg;
  if (to === 'tasks') taskSeg = seg;
  setTab(to); return true;
}
// «+» на главной: выбрать, что добавить
function quickAdd() {
  const items = [['📝', 'kTask', () => taskForm()], ['🛒', 'kBuy', () => buyForm()], ['💸', 'kExp', () => expenseForm()], ['💰', 'kInc', () => incomeForm()],
    ['🧺', 'kFood', addToListSheet], ['🤝', 'kDebt', () => debtForm()], ['🎯', 'kGoal', () => goalForm()], ['🌱', 'kHabit', () => habitForm()]];
  sheet(`<h4>${t('hAddWhat')}</h4><div class="h-add">${items.map(([i, k], n) => `<button data-n="${n}"><span>${i}</span>${t(k)}</button>`).join('')}</div>`, (el, close) => {
    el.querySelector('.h-add').onclick = e => { const b = e.target.closest('button'); if (b) { close(); items[b.dataset.n][2](); } };
  });
}

/* ================= TASKS ================= */
function taskForm(x, preDate, pre) {
  const goal = goalOf(x || pre || {});
  openForm({
    title: goal ? `${t(x ? 'gEditStep' : 'gNewStep')}: ${goal.title}` : x ? t('editTask') : t('newTask'),
    fields: [
      x ? { key: 'title', type: 'text', label: t('fName'), value: x.title, required: true }
        : { key: 'titles', type: 'list', label: t(goal ? 'gSteps' : 'fTasks'), required: true, addLabel: t(goal ? 'gMoreStep' : 'addMoreTask'), placeholder: t(goal ? 'gStepPh' : 'taskPh'), value: pre?.titles },
      { key: 'date', type: 'date', label: t('fDate'), value: x ? x.date : (preDate ?? todayIso()), half: 'l' },
      ...planFields(x || pre).filter(f => !goal || f.key !== 'repeat'), // шаг плана не повторяется
      { key: 'rh', type: 'hint', label: t('remindNoTime') },
      { key: 'priority', type: 'priority', label: t('fPriority'), value: x?.priority },
      { key: 'note', type: 'textarea', label: t('fNote'), value: x?.note },
    ],
    ...planHooks,
    onSave: v => {
      delete v.rh; let first = x; const oldDate = x?.date;
      if (x) { Object.assign(x, v); setDom(x, oldDate); if (x.done) spawnNext('tasks', x, 'done'); toast(t('tSavedTask', v.title)); }
      else {
        const titles = v.titles.map(s => s.trim()).filter(Boolean);
        const { titles: _, ...rest } = v;
        if (goal) { first = addSteps(goal, titles, rest); }
        else titles.slice().reverse().forEach(title => { first = { id: uid(), done: false, ...rest, title }; setDom(first); S.tasks.unshift(first); });
        toast(titles.length > 1 ? t('tSavedTasks', titles.length, v.date ? fmtDate(v.date) : t('noDateShort')) : t('tSavedTask', titles[0]));
      }
      persist(); render(); afterPlan(first);
    },
    onDelete: x && (() => delItem('tasks', x)),
  });
}
const PR_ORDER = { high: 0, mid: 1, low: 2 };
const PR_LABEL = { high: 'prHigh', mid: 'prMid', low: 'prLow' };
const taskRow = (x, showDate, gi) => `<div class="crow item ${x.done ? 'done' : ''}" data-id="${x.id}"${gi != null ? ` data-grp="${gi}"` : ''}>
    <button class="check ${x.done ? 'on' : ''}" data-check></button>
    <div class="body">${x.time ? `<b class="tm">${x.time}</b>` : ''}<span class="name">${esc(x.title)}</span>${planMarks(x)}
    ${!x.done && x.priority === 'high' ? `<span class="chip high">${t('prHigh')}</span>` : ''}
    ${x.date && showDate ? `<small class="${!x.done && x.date < todayIso() ? 'late' : ''}">${fmtDate(x.date)}</small>` : ''}
    ${x.goal && tab !== 'goals' && goalOf(x) ? `<div class="cnote">🎯 ${esc(goalOf(x).title)}</div>` : ''}${x.note ? `<div class="cnote">${esc(x.note)}</div>` : ''}</div>
    <button class="icon-btn" data-edit>${ICON.edit}</button></div>`;
function renderTaskList() {
  const td = todayIso();
  // порядок внутри дня: сначала расставленные вручную (ord), потом остальные по приоритету
  const oKey = x => x.ord != null ? x.ord : x.time ? 1e8 + +x.time.replace(':', '') : 1e9 + PR_ORDER[x.priority];
  const sort = a => a.sort((p, q) => (p.date || '9').localeCompare(q.date || '9') || oKey(p) - oKey(q));
  // шаги целей без даты живут только в своей цели
  const mine = S.tasks.filter(x => x.date || !x.goal), open = mine.filter(x => !x.done);
  // как в ежедневнике: каждый будущий день — отдельный блок
  const tm = addDays(td, 1);
  const dayLabel = d => { const wd = WD_FULL[S.lang][(new Date(d + 'T00:00').getDay() + 6) % 7]; return (d === tm ? t('sTomorrow') + ' · ' : '') + wd + ', ' + fmtDate(d); };
  const future = [...new Set(open.filter(x => x.date && x.date > td).map(x => x.date))].sort();
  const groups = [
    [t('sOverdue'), sort(open.filter(x => x.date && x.date < td)), true, null],
    [t('sToday') + ' · ' + fmtDate(td), sort(open.filter(x => x.date === td)), false, td],
    ...future.map(d => [dayLabel(d), sort(open.filter(x => x.date === d)), false, d]),
    [t('sNoDate'), sort(open.filter(x => !x.date)), false, ''],
    [t('sDone'), mine.filter(x => x.done).slice(0, 30), true, null],
  ];
  return (mine.length
    ? groups.map((g, gi) => [...g, gi]).filter(g => g[1].length).map(([label, list, showDate, d, gi]) => `<h3 class="day-h"><span>${esc(label)} · ${list.length}</span>
      ${d != null ? `<button class="day-add" data-addday="${d}">+</button>` : ''}</h3>${clist(list, x => taskRow(x, showDate, label === t('sDone') ? null : gi))}`).join('')
    : empty('📝', 'emptyTasks'));
}

/* ================= СЕГОДНЯ, КАЛЕНДАРЬ, ПРИВЫЧКИ ================= */
let taskSeg = localStorage.getItem(KEY + '.tasks') || 'today';
let calCur = null, calSel = '';
function setTaskSeg(v) { taskSeg = v; localStorage.setItem(KEY + '.tasks', v); scrollTo(0, 0); render(); }
function renderTasks() {
  const seg = [['today', 'segToday'], ['list', 'segTasks'], ['cal', 'segCal'], ['habits', 'segHabits']]
    .map(([v, k]) => `<button data-seg="${v}" class="${taskSeg === v ? 'on' : ''}">${t(k)}</button>`).join('');
  const [title, fn] = { list: ['tasksTitle', renderTaskList], cal: ['calTitle', renderCalendar], habits: ['habitsTitle', renderHabits] }[taskSeg] || ['todayTitle', renderToday];
  return `<h2>${t(title)}</h2><div class="seg">${seg}</div>${fn()}`;
}
const buyRow = b => `<div class="crow item ${b.bought ? 'done' : ''}" data-buy="${b.id}"><button class="check ${b.bought ? 'on' : ''}" data-check></button>
  <div class="body"><span class="name">${esc(b.title)}</span>${planMarks(b)} ${b.date ? `<small class="${!b.bought && b.date < todayIso() ? 'late' : ''}">${fmtDate(b.date)}</small>` : ''}</div>
  ${b.price ? `<b class="cprice">${fmtMoney(b.price)}</b>` : ''}<button class="icon-btn" data-edit>${ICON.edit}</button></div>`;
const debtRow = d => `<div class="crow item" data-debt="${d.id}"><div class="body"><span class="name">${esc(d.title)}</span> <small class="${d.date < todayIso() ? 'late' : ''}">${fmtDate(d.date)}</small>
  <div class="cnote">${t(d.dir === 'in' ? 'owedToMe' : 'iOwe')}</div></div><b class="cprice ${d.dir === 'in' ? 'good-t' : 'over'}">${fmtMoney(debtLeft(d))}</b></div>`;
function renderToday() {
  const td = todayIso(), key = x => (x.time || '99') + PR_ORDER[x.priority];
  const open = S.tasks.filter(x => !x.done && x.date && x.date <= td).sort((a, b) => a.date.localeCompare(b.date) || (a.ord ?? 1e9) - (b.ord ?? 1e9) || key(a).localeCompare(key(b)));
  const done = S.tasks.filter(x => x.done && x.date === td), all = open.length + done.length;
  const habits = S.habits.filter(h => habitOn(h, td));
  const buys = S.buys.filter(b => !b.bought && b.date && b.date <= td);
  const debts = S.debts.filter(d => !d.closed && d.date && d.date <= addDays(td, 7)).sort((a, b) => a.date.localeCompare(b.date));
  const spent = sumOf(S.expenses.filter(e => e.date === td)), food = S.products.filter(p => p.inList && !p.got).length;
  return `${all ? `<div class="card today-sum"><b>${t('todayDone', done.length, all)}</b><div class="progress"><i style="width:${done.length / all * 100}%"></i></div></div>${clist([...open, ...done], x => taskRow(x, x.date < td, null))}`
    : `<div class="card note" style="font-size:14.5px;margin-top:0">${t('todayFree')}</div>`}
    ${habits.length ? `<h3>${t('habitsTitle')}</h3><div class="hab-chips">${habits.map(h => `<button data-habit="${h.id}" data-hd="${td}" class="${h.log[td] ? 'on' : ''}">${h.log[td] ? ICON.ok : ''}${esc(h.title)}</button>`).join('')}</div>` : ''}
    ${buys.length ? `<h3>${t('todayBuys')}</h3>${clist(buys, buyRow)}` : ''}
    ${debts.length ? `<h3>${t('todayDebts')}</h3>${clist(debts, debtRow)}` : ''}
    <h3>${t('tabMoney')}</h3>
    <div class="card"><div class="set-row"><span>${t('todaySpent')}<br><b>${fmtMoney(spent)}</b></span><button class="btn ghost small" data-addexp>+ ${t('addExpShort')}</button></div>
    ${food ? `<div class="set-row" data-gofood style="cursor:pointer"><span>${t('todayFood')}: <b>${food}</b></span>${ICON.right.replace('<svg', '<svg class="go"')}</div>` : ''}</div>`;
}
// даты, на которые попадает запись (с учётом повторов), внутри месяца
function datesIn(x, from, to) {
  const out = []; let d = x.date;
  for (let i = 0; d && d <= to && i < 1500; i++) { if (d >= from) out.push(d); if (!x.repeat) break; d = nextDate(d, x.repeat, x.dom); }
  return out;
}
function renderCalendar() {
  if (!calSel) calSel = todayIso();
  if (!calCur) calCur = { y: +calSel.slice(0, 4), m: +calSel.slice(5, 7) - 1 };
  const { y, m } = calCur, key = monthKey(y, m), n = new Date(y, m + 1, 0).getDate(), first = (new Date(y, m, 1).getDay() + 6) % 7;
  const from = key + '-01', to = `${key}-${pad(n)}`, map = {};
  const put = (d, k, x) => ((map[d] = map[d] || {})[k] = map[d][k] || []).push(x);
  S.tasks.forEach(x => datesIn(x, from, to).forEach(d => put(d, 'task', x)));
  S.buys.forEach(x => datesIn(x, from, to).forEach(d => put(d, 'buy', x)));
  S.debts.filter(x => !x.closed && x.date >= from && x.date <= to).forEach(x => put(x.date, 'debt', x));
  let cells = WD_SHORT[S.lang].map(w => `<div class="wd">${w}</div>`).join('') + '<div></div>'.repeat(first);
  for (let i = 1; i <= n; i++) {
    const d = `${key}-${pad(i)}`, e = map[d] || {};
    cells += `<button data-cday="${d}" class="${d === todayIso() ? 'today' : ''} ${d === calSel ? 'sel' : ''}">${i}<span class="cd">${e.task ? `<i class="${e.task.every(x => x.done) ? 'dn' : ''}"></i>` : ''}${e.buy ? '<i class="b"></i>' : ''}${e.debt ? '<i class="d"></i>' : ''}</span></button>`;
  }
  // будущие повторы показываем без галочки: отметить можно только ближайший раз
  const ghost = (x, k) => `<div class="crow item ghost" data-${k}="${x.id}"><div class="body">${x.time ? `<b class="tm">${x.time}</b>` : ''}<span class="name">${esc(x.title)}</span>${planMarks(x)}</div>${x.price ? `<b class="cprice">${fmtMoney(x.price)}</b>` : ''}</div>`;
  const s = calSel.startsWith(key) ? map[calSel] || {} : {}, spent = sumOf(S.expenses.filter(e => e.date === calSel));
  const rows = [...(s.task || []).sort((a, b) => a.done - b.done || (a.time || '99').localeCompare(b.time || '99')).map(x => x.date === calSel ? taskRow(x, false, null) : ghost(x, 'id')),
    ...(s.buy || []).map(x => x.date === calSel ? buyRow(x) : ghost(x, 'buy')), ...(s.debt || []).map(debtRow)];
  const wd = WD_FULL[S.lang][(new Date(calSel + 'T00:00').getDay() + 6) % 7];
  return `<div class="month-nav"><button class="icon-btn" data-calm="-1">${ICON.left}</button><b>${MONTHS[S.lang][m]} ${y}</b><button class="icon-btn" data-calm="1">${ICON.right}</button></div>
    <div class="card"><div class="cal-grid big">${cells}</div>
    <div class="mleg cal-leg"><span><i class="t"></i>${t('tabTasks')}</span><span><i class="b"></i>${t('tabBuy')}</span><span><i class="d"></i>${t('segDebt')}</span></div></div>
    ${calSel.startsWith(key) ? `<h3 class="day-h"><span>${wd}, ${fmtDate(calSel)}</span><button class="day-add" data-addday="${calSel}">+</button></h3>
    ${rows.length ? clist(rows, r => r) : `<div class="card note" style="margin-top:0">${t('calEmpty')}</div>`}
    ${spent ? `<div class="note" style="margin:0 6px">${t('calSpent')}: <b>${fmtMoney(spent)}</b></div>` : ''}` : ''}`;
}
const wdOf = d => (new Date(d + 'T00:00').getDay() + 6) % 7;
const habitOn = (h, d) => h.days.includes(wdOf(d));
// сколько раз подряд, считая только назначенные дни; несделанное сегодня серию не рвёт
function streak(h) {
  let d = todayIso(), n = 0;
  if (!h.log[d]) d = addDays(d, -1);
  for (let i = 0; i < 3700; i++, d = addDays(d, -1)) { if (h.log[d]) n++; else if (habitOn(h, d)) break; }
  return n;
}
function habitForm(h) {
  openForm({
    title: t(h ? 'editHabit' : 'newHabit'),
    fields: [
      { key: 'title', type: 'text', label: t('fName'), value: h?.title, required: true },
      { key: 'days', type: 'days', label: t('fDays'), value: h ? [...h.days] : [0, 1, 2, 3, 4, 5, 6] },
      { key: 'time', type: 'time', label: t('fRemindAt'), value: h?.time },
    ],
    check: v => v.days.length ? {} : { days: t('errDays') },
    onSave: v => {
      if (h) Object.assign(h, v); else S.habits.push({ id: uid(), log: {}, created: todayIso(), ...v });
      persist(); render(); toast(t('tHabitSaved', v.title)); if (v.time) askPerm();
    },
    onDelete: h && (() => delItem('habits', h)),
  });
}
function toggleHabit(h, d) {
  if (h.log[d]) delete h.log[d]; else { h.log[d] = 1; if (d === todayIso()) toast(t('tHabitDone', h.title, streak(h))); }
  persist(); render();
}
function renderHabits() {
  if (!S.habits.length) return empty('🌱', 'emptyHabits');
  const td = todayIso(), days = [6, 5, 4, 3, 2, 1, 0].map(i => addDays(td, -i));
  return clist(S.habits, h => `<div class="crow item hab" data-hid="${h.id}"><div class="body"><div class="hab-h"><span class="name">${esc(h.title)}</span>${h.time ? ` <small>${h.time}</small>` : ''}<small class="hab-s">${t('streak', streak(h))}</small></div>
    <div class="hab-d">${days.map(d => `<button data-habit="${h.id}" data-hd="${d}" class="${h.log[d] ? 'on' : habitOn(h, d) ? '' : 'off'} ${d === td ? 'now' : ''}"><small>${WD_SHORT[S.lang][wdOf(d)]}</small>${+d.slice(8)}</button>`).join('')}</div></div>
    <button class="icon-btn" data-edit>${ICON.edit}</button></div>`);
}
function taskClick(e) {
  const q = s => e.target.closest(s);
  if (q('[data-seg]')) { setTaskSeg(q('[data-seg]').dataset.seg); return true; }
  const hb = q('[data-habit]');
  if (hb) { toggleHabit(S.habits.find(h => h.id === hb.dataset.habit), hb.dataset.hd); return true; }
  if (q('[data-hid]')) { if (q('[data-edit]')) habitForm(S.habits.find(h => h.id === q('[data-hid]').dataset.hid)); return true; }
  if (q('[data-cday]')) { calSel = q('[data-cday]').dataset.cday; render(); return true; }
  if (q('[data-calm]')) {
    const d = new Date(calCur.y, calCur.m + +q('[data-calm]').dataset.calm, 1); calCur = { y: d.getFullYear(), m: d.getMonth() };
    const k = monthKey(calCur.y, calCur.m); calSel = todayIso().startsWith(k) ? todayIso() : k + '-01'; render(); return true;
  }
  if (q('[data-buy]')) { const b = S.buys.find(b => b.id === q('[data-buy]').dataset.buy); if (q('[data-check]')) toggleBought(b); else if (q('[data-edit]') || q('.ghost')) buyForm(b); return true; }
  if (q('.ghost')) { taskForm(S.tasks.find(x => x.id === q('.ghost').dataset.id)); return true; }
  if (q('[data-debt]')) { setMoneySeg('debt'); return true; }
  if (q('[data-addexp]')) { expenseForm(); return true; }
  if (q('[data-gofood]')) { foodSeg = 'list'; setTab('food'); return true; }
  return false;
}

/* ================= PURCHASES ================= */
const catOptions = () => S.cats.map(c => ({ value: c.id, label: catName(c), color: c.color }));
function buyForm(b, pre) {
  const p = b || pre;
  openForm({
    title: b ? t('editBuy') : t('newBuy'),
    fields: [
      { key: 'title', type: 'text', label: t('fName'), value: p?.title, required: true },
      { key: 'price', type: 'amount', label: t('fPrice'), value: p?.price },
      { key: 'cat', type: 'select', label: t('fCategory'), value: p?.cat || 'other', options: catOptions() },
      { key: 'priority', type: 'priority', label: t('fPriority'), value: p?.priority },
      { key: 'date', type: 'date', label: t('fDeadline'), value: p?.date, half: 'l' },
      ...planFields(p),
      { key: 'rh', type: 'hint', label: t('remindNoTime') },
      { key: 'note', type: 'textarea', label: t('fNote'), value: p?.note },
    ],
    ...planHooks,
    onSave: v => {
      delete v.rh; const oldDate = b?.date, item = b || { id: uid(), bought: false };
      Object.assign(item, v); setDom(item, oldDate); if (!b) S.buys.unshift(item);
      const next = item.bought ? spawnNext('buys', item, 'bought') : '';
      toast(next ? t('tNextRepeat', v.title, fmtDate(next)) : t('tSavedBuy', v.title)); persist(); render(); afterPlan(item);
    },
    onDelete: b && (() => delItem('buys', b)),
  });
}
async function toggleBought(b) {
  b.bought = !b.bought;
  const next = b.bought ? spawnNext('buys', b, 'bought') : (unspawn('buys', b, 'bought'), '');
  persist(); render();
  if (!b.bought) return;
  toast(next ? t('tNextRepeat', b.title, fmtDate(next)) : t('tBought', b.title));
  const yes = await confirmBox({ title: t('askExpTitle'), msg: t('askExp', b.title), ok: t('addExp'), okClass: 'green', cancel: t('skip') });
  if (yes) expenseForm(null, { title: b.title, amount: b.price, cat: b.cat, date: todayIso() });
}
function renderBuy() {
  const planned = S.buys.filter(b => !b.bought).sort((p, q) => PR_ORDER[p.priority] - PR_ORDER[q.priority] || (p.date || '9').localeCompare(q.date || '9'));
  const bought = S.buys.filter(b => b.bought);
  const total = planned.reduce((s, b) => s + (+b.price || 0), 0);
  // узкая строка-чеклист: точка категории, название, дата, цена; приоритет показываем только высокий
  const row = b => {
    const c = catById(b.cat);
    return `<div class="crow item ${b.bought ? 'done' : ''}" data-id="${b.id}">
    <button class="check ${b.bought ? 'on' : ''}" data-check></button>
    <div class="body"><span class="dot" title="${esc(catName(c))}" style="background:${c?.color || '#999'}"></span><span class="name">${esc(b.title)}</span>${planMarks(b)}
    ${!b.bought && b.priority === 'high' ? `<span class="chip high">${t('prHigh')}</span>` : ''}
    ${b.date ? `<small class="${!b.bought && b.date < todayIso() ? 'late' : ''}">${fmtDate(b.date)}${b.time ? ' ' + b.time : ''}</small>` : ''}${b.note ? `<div class="cnote">${esc(b.note)}</div>` : ''}</div>
    ${b.price ? `<b class="cprice">${fmtMoney(b.price)}</b>` : ''}
    <button class="icon-btn" data-edit>${ICON.edit}</button></div>`;
  };
  return `<h2>${t('buyTitle')}</h2>` + (S.buys.length ? `
    ${planned.length ? `<div class="card"><div class="meta" style="color:var(--muted);font-size:14px">${t('buyTotal')}</div><div class="total">${fmtMoney(total)}</div></div>
    <h3>${t('buyPlanned')} · ${planned.length}</h3>${clist(planned, row)}` : ''}
    ${bought.length ? `<h3>${t('buyBought')} · ${bought.length}</h3>${clist(bought, row)}` : ''}` : empty('🛒', 'emptyBuy'));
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
      toast(limitWarn(v.cat, v.date) || t('tSavedExp', fmtMoney(v.amount))); persist(); if (tab === 'home') render(); else setMoneySeg('exp');
    },
    onDelete: x && (() => delItem('expenses', x, fmtMoney(x.amount))),
  });
}
let moneySeg = localStorage.getItem(KEY + '.money') || 'exp';
function setMoneySeg(v) { moneySeg = v; localStorage.setItem(KEY + '.money', v); if (tab !== 'money') setTab('money'); else render(); }
const sumOf = a => a.reduce((s, e) => s + (+e.amount || 0), 0);
const monthKey = (y, m) => { const d = new Date(y, m, 1); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}`; };
const inMonth = (a, key) => a.filter(e => (e.date || '').startsWith(key));
// текст предупреждения, если категория подошла к лимиту
function limitWarn(cat, date) {
  const c = catById(cat); if (!c || !c.limit) return '';
  const left = c.limit - sumOf(inMonth(S.expenses, date.slice(0, 7)).filter(e => e.cat === cat));
  if (left < 0) return t('tLimitOver', catName(c), fmtMoney(-left));
  if (left === 0) return t('tLimitDone', catName(c));
  return left <= c.limit * 0.2 ? t('tLimitNear', catName(c), fmtMoney(left)) : '';
}
function limitForm(c) {
  if (!c) return openForm({ title: t('limitAdd'), fields: [{ key: 'cat', type: 'select', label: t('fCategory'), value: '', options: catOptions(), required: true }], onSave: v => limitForm(catById(v.cat)) });
  openForm({
    title: t('limitTitle', catName(c)),
    fields: [{ key: 'limit', type: 'amount', label: t('fAmount'), value: c.limit }, { key: 'h', type: 'hint', label: t('limitHint') }],
    onSave: v => {
      if (v.limit > 0) c.limit = v.limit; else delete c.limit;
      persist(); render(); toast(c.limit ? t('tLimitSet', catName(c), fmtMoney(c.limit)) : t('tLimitOff', catName(c)));
    },
  });
}
function incomeForm(x, pre) {
  const p = x || pre;
  openForm({
    title: x ? t('editIncome') : t('newIncome'),
    fields: [
      { key: 'amount', type: 'amount', label: t('fAmount'), value: p?.amount, required: true },
      { key: 'title', type: 'text', label: t('fSource'), value: p?.title },
      { key: 'date', type: 'date', label: t('fDate'), value: p?.date || todayIso() },
    ],
    onSave: v => {
      if (!v.date) v.date = todayIso();
      if (x) Object.assign(x, v); else S.incomes.unshift({ id: uid(), ...v });
      const [y, m] = v.date.split('-'); monthCursor = { y: +y, m: +m - 1 };
      persist(); render(); toast(t('tSavedInc', fmtMoney(v.amount)));
    },
    onDelete: x && (() => delItem('incomes', x, fmtMoney(x.amount))),
  });
}
const debtLeft = d => Math.max(0, (+d.amount || 0) - (d.paid || []).reduce((s, p) => s + p.v, 0));
function debtForm(x, pre) {
  const p = x || pre;
  openForm({
    title: x ? t('editDebt') : t('newDebt'),
    fields: [
      { key: 'dir', type: 'choice', label: t('fDebtDir'), value: p?.dir || 'in', options: [{ value: 'in', label: t('owedToMe') }, { value: 'out', label: t('iOwe') }] },
      { key: 'title', type: 'text', label: t('fWho'), value: p?.title, required: true },
      { key: 'amount', type: 'amount', label: t('fAmount'), value: p?.amount, required: true },
      { key: 'date', type: 'date', label: t('fDue'), value: p?.date, half: 'l' },
      { key: 'remind', type: 'select', label: t('fRemind'), value: p?.remind || '', options: [['', 'rmNone'], ['0', 'rmDay0'], ['1440', 'rm1440']].map(([value, k]) => ({ value, label: t(k) })), half: 'r' },
      { key: 'note', type: 'textarea', label: t('fNote'), value: p?.note },
    ],
    check: planHooks.check,
    onSave: v => {
      const d = x || { id: uid(), created: todayIso(), paid: [], closed: false };
      Object.assign(d, v); if (!x) S.debts.unshift(d);
      if (x) d.closed = debtLeft(d) === 0;
      persist(); render(); toast(t('tDebtSaved', d.title)); afterPlan(d);
    },
    onDelete: x && (() => delItem('debts', x)),
  });
}
function payForm(d) {
  const left = debtLeft(d);
  openForm({
    title: `${t(d.dir === 'in' ? 'payPart' : 'payPartOut')}: ${d.title}`,
    fields: [{ key: 'v', type: 'amount', label: `${t('fAmount')} (${t('leftShort').toLowerCase()} ${fmtMoney(left)})`, value: '', required: true }],
    check: v => v.v > left ? { v: t('errPay', fmtMoney(left)) } : {},
    onSave: v => {
      d.paid = [...(d.paid || []), { d: todayIso(), v: v.v }];
      d.closed = debtLeft(d) === 0; persist(); render();
      toast(d.closed ? t('tDebtClosed', d.title) : t('tDebtPaid', d.title, fmtMoney(debtLeft(d))));
    },
  });
}
// галочка закрывает долг целиком; снять галочку — вернуть последний платёж
function toggleDebt(d) {
  if (d.closed) { d.paid = (d.paid || []).slice(0, -1); d.closed = false; toast(t('tDebtOpen', d.title)); }
  else { d.paid = [...(d.paid || []), { d: todayIso(), v: debtLeft(d) }]; d.closed = true; toast(t('tDebtClosed', d.title)); }
  persist(); render();
}
function moneyClick(e) {
  const sg = e.target.closest('[data-seg]');
  if (sg) { setMoneySeg(sg.dataset.seg); return true; }
  const gm = e.target.closest('[data-gomonth]');
  if (gm) { const [y, m] = gm.dataset.gomonth.split('-'); monthCursor = { y: +y, m: +m - 1 }; render(); return true; }
  const id = e.target.closest('[data-id]')?.dataset.id;
  const inc = moneySeg === 'inc' && S.incomes.find(i => i.id === id), debt = moneySeg === 'debt' && S.debts.find(i => i.id === id);
  if (inc && e.target.closest('[data-edit]')) { incomeForm(inc); return true; }
  if (debt) {
    if (e.target.closest('[data-edit]')) debtForm(debt);
    else if (e.target.closest('[data-check]')) toggleDebt(debt);
    else if (e.target.closest('[data-pay]')) payForm(debt);
    return true;
  }
  return false;
}
const monthNav = () => `<div class="month-nav"><button class="icon-btn" data-month="-1">${ICON.left}</button><b>${MONTHS[S.lang][monthCursor.m]} ${monthCursor.y}</b><button class="icon-btn" data-month="1">${ICON.right}</button></div>`;
const byDateDesc = (a, b) => b.date.localeCompare(a.date);
function renderMoney() {
  const seg = [['exp', 'segExp'], ['inc', 'segInc'], ['debt', 'segDebt'], ['cmp', 'segCmp']]
    .map(([v, k]) => `<button data-seg="${v}" class="${moneySeg === v ? 'on' : ''}">${t(k)}</button>`).join('');
  const [title, fn] = { inc: ['incTitle', renderIncomes], debt: ['debtTitle', renderDebts], cmp: ['cmpTitle', renderCompare] }[moneySeg] || ['tabMoney', renderExpenses];
  return `<h2>${t(title)}</h2><div class="seg">${seg}</div>${fn()}`;
}
function renderExpenses() {
  const key = monthKey(monthCursor.y, monthCursor.m);
  const list = inMonth(S.expenses, key).sort(byDateDesc);
  const item = e => {
    const c = catById(e.cat);
    return `<div class="crow item" data-id="${e.id}">
    <div class="body"><span class="dot" style="background:${c?.color || '#999'}"></span><span class="name">${esc(e.title || catName(c))}</span>
    <small>${e.title ? esc(catName(c)) + ' · ' : ''}${fmtDate(e.date)}</small></div>
    <b class="cprice">${fmtMoney(e.amount)}</b>
    <button class="icon-btn" data-edit>${ICON.edit}</button></div>`;
  };
  return `${monthNav()}${list.length ? `<h3 class="debt-h m-rec"><span>${t('records')} · ${list.length}</span><b>${fmtMoney(sumOf(list))}</b></h3>${clist(list, item)}` : `<div class="empty"><div class="big">💸</div>${t('emptyMoney')}</div>`}`;
}
function renderIncomes() {
  const list = inMonth(S.incomes, monthKey(monthCursor.y, monthCursor.m)).sort(byDateDesc);
  return `${monthNav()}${list.length ? `<div class="card"><div class="meta" style="color:var(--muted);font-size:14px">${t('monthTotal')}</div><div class="total">${fmtMoney(sumOf(list))}</div></div>
    <h3>${t('records')} · ${list.length}</h3>${clist(list, e => `<div class="crow item" data-id="${e.id}"><div class="body"><span class="name">${esc(e.title || t('incomeShort'))}</span> <small>${fmtDate(e.date)}</small></div>
    <b class="cprice good-t">+${fmtMoney(e.amount)}</b><button class="icon-btn" data-edit>${ICON.edit}</button></div>`)}` : `<div class="empty"><div class="big">💰</div>${t('emptyInc')}</div>`}`;
}
function renderDebts() {
  if (!S.debts.length) return `<div class="empty"><div class="big">🤝</div>${t('emptyDebt')}</div>`;
  const row = d => {
    const left = debtLeft(d), late = !d.closed && d.date && d.date < todayIso();
    return `<div class="crow item ${d.closed ? 'done' : ''}" data-id="${d.id}"><button class="check ${d.closed ? 'on' : ''}" data-check></button>
      <div class="body"><span class="name">${esc(d.title)}</span>${planMarks(d)} ${d.date ? `<small class="${late ? 'late' : ''}">${fmtDate(d.date)}</small>` : ''}
      ${!d.closed && left < d.amount ? `<div class="cnote">${t('debtOf', fmtMoney(d.amount))}</div>` : ''}${d.note ? `<div class="cnote">${esc(d.note)}</div>` : ''}</div>
      ${d.closed ? `<b class="cprice">${fmtMoney(d.amount)}</b>` : `<button class="cprice pay" data-pay title="${t(d.dir === 'in' ? 'payPart' : 'payPartOut')}">${fmtMoney(left)}</button>`}
      <button class="icon-btn" data-edit>${ICON.edit}</button></div>`;
  };
  const sort = a => a.sort((p, q) => (p.date || '9').localeCompare(q.date || '9'));
  const open = dir => sort(S.debts.filter(d => !d.closed && d.dir === dir)), leftSum = a => a.reduce((s, d) => s + debtLeft(d), 0);
  const blocks = [['in', 'owedToMe', 'good-t'], ['out', 'iOwe', 'over']].map(([dir, k, cls]) => {
    const a = open(dir);
    return a.length ? `<h3 class="debt-h"><span>${t(k)}</span><b class="${cls}">${fmtMoney(leftSum(a))}</b></h3>${clist(a, row)}` : '';
  }).join('');
  const closed = S.debts.filter(d => d.closed);
  return `${blocks ? blocks + `<div class="note" style="margin:0 6px">${t('debtTap')}</div>` : `<div class="empty"><div class="big">🤝</div>${t('emptyDebt')}</div>`}
    ${closed.length ? `<h3>${t('debtClosed')} · ${closed.length}</h3>${clist(closed, row)}` : ''}`;
}
const shortNum = n => n >= 1e6 ? (n / 1e6).toFixed(1).replace('.0', '').replace('.', S.lang === 'en' ? '.' : ',') + 'M' : n >= 1000 ? Math.round(n / 1000) + 'k' : n || '';
function renderCompare() {
  const { y, m } = monthCursor, key = monthKey(y, m), prev = monthKey(y, m - 1), td = todayIso();
  const cur = key === td.slice(0, 7), day = td.slice(8);
  const a = inMonth(S.expenses, key).filter(e => !cur || e.date.slice(8) <= day);
  const b = inMonth(S.expenses, prev).filter(e => !cur || e.date.slice(8) <= day);
  const A = sumOf(a), B = sumOf(b), diff = A - B;
  const word = d => d ? t(d > 0 ? 'cmpMore' : 'cmpLess', fmtMoney(Math.abs(d))) : t('cmpEqual');
  const cats = [...S.cats, null].map(c => {
    const f = e => c ? e.cat === c.id : !catById(e.cat);
    return { c, n: sumOf(a.filter(f)), p: sumOf(b.filter(f)) };
  }).filter(r => r.n || r.p).sort((p, q) => Math.abs(q.n - q.p) - Math.abs(p.n - p.p));
  const months = [5, 4, 3, 2, 1, 0].map(i => { const k = monthKey(y, m - i); return { k, e: sumOf(inMonth(S.expenses, k)), i: sumOf(inMonth(S.incomes, k)) }; });
  const max = Math.max(1, ...months.map(x => Math.max(x.e, x.i)));
  return `${monthNav()}
    <div class="card"><div class="total">${fmtMoney(A)}</div>${B || A ? `<b class="${diff > 0 ? 'over' : 'good-t'}">${word(diff)}</b>` : ''}<div class="note">${cur ? t('cmpSame', +day) : t('cmpFull')}</div></div>
    <h3>${t('cmpChart')}</h3>
    <div class="card"><div class="mbars">${months.map(x => `<button data-gomonth="${x.k}" class="${x.k === key ? 'on' : ''}"><span class="mv">${shortNum(x.e)}</span>
      <span class="mb"><i style="height:${x.e / max * 100}%"></i><i class="inc" style="height:${x.i / max * 100}%"></i></span><small>${MONTHS[S.lang][+x.k.slice(5) - 1].slice(0, 3)}</small></button>`).join('')}</div>
      <div class="mleg"><span><i></i>${t('segExp')}</span><span><i class="inc"></i>${t('segInc')}</span></div></div>
    ${cats.length ? `<h3>${t('cmpByCat')}</h3>${clist(cats, r => `<div class="crow item"><div class="body"><span class="dot" style="background:${r.c?.color || '#999'}"></span><span class="name">${esc(catName(r.c))}</span> <small>${t('cmpWas', fmtMoney(r.p))}</small></div>
      <b class="cprice ${r.n > r.p ? 'over' : r.n < r.p ? 'good-t' : ''}">${r.n > r.p ? '+' : r.n < r.p ? '−' : ''}${fmtMoney(Math.abs(r.n - r.p))}</b></div>`)}` : ''}`;
}

/* ================= GROCERIES ================= */
let foodSeg = localStorage.getItem(KEY + '.food') || 'list';
let pQuery = '';
let pCat = 'all';
const unitName = u => (UNITS[u] || UNITS.pcs)[S.lang];
const unitOptions = () => ['pcs', 'kg', 'l', 'pack', 'ten'].map(k => ({ value: k, label: unitName(k) }));
const prodName = p => p.name || p.names[S.lang] || p.names.ru;
const storeById = id => S.stores.find(s => s.id === id);
const byName = (a, b) => prodName(a).localeCompare(prodName(b));
const pcatById = id => S.pcats.find(c => c.id === id) || S.pcats.find(c => c.id === 'other') || S.pcats[0];
const pcatName = c => c.name || c.names[S.lang] || c.names.ru;
const pcOrder = p => S.pcats.indexOf(pcatById(p.pc));
const byCat = (a, b) => pcOrder(a) - pcOrder(b) || byName(a, b);
const pcatOptions = () => S.pcats.map(c => ({ value: c.id, label: c.emoji + '  ' + pcatName(c) }));
function pcatForm(after, back) {
  openForm({
    title: t('newPCat'), onCancel: back,
    fields: [{ key: 'name', type: 'text', label: t('fName'), required: true },
      { key: 'emoji', type: 'choice', label: t('fIcon'), value: '🏷️', options: PCAT_ICONS.map(e => ({ value: e, label: e })) }],
    onSave: v => {
      const c = { id: uid(), name: v.name, emoji: v.emoji || '🏷️' };
      S.pcats.splice(Math.max(0, S.pcats.findIndex(x => x.id === 'other')), 0, c);
      persist(); render(); toast(t('tCatAdded', v.name)); after && after(c);
    },
  });
}
// Цены продукта по магазинам, от дешёвой к дорогой
const priceList = p => S.stores.filter(s => +p.prices[s.id] > 0).map(s => ({ s, v: +p.prices[s.id] })).sort((a, b) => a.v - b.v);
const qtyStep = p => (p.unit === 'kg' || p.unit === 'l') ? 0.5 : 1;
const fmtNumDec = q => String(Math.round(q * 1000) / 1000).replace('.', S.lang === 'en' ? '.' : ',');
const fmtQty = q => fmtNumDec(q);
// Количество с единицей: меньше 1 кг/л показываем в граммах/миллилитрах
// Единица «10 шт»: цена за десяток, qty хранится в десятках, а показываем и вводим штуки
const qtyLabel = p => p.unit === 'ten' ? Math.round(p.qty * 10) + ' ' + unitName('pcs') : (p.unit === 'kg' || p.unit === 'l') && p.qty < 1
  ? Math.round(p.qty * 1000) + ' ' + unitName(p.unit === 'kg' ? 'g' : 'ml')
  : fmtQty(p.qty) + ' ' + unitName(p.unit);
const SMALL = { kg: 'g', l: 'ml' };
function qtySheet(p) {
  const small = SMALL[p.unit], ten = p.unit === 'ten', qUnit = unitName(ten ? 'pcs' : p.unit);
  let mode = small && p.qty < 1 ? small : p.unit;
  const show = () => mode === small ? String(Math.round(p.qty * 1000)) : ten ? String(Math.round(p.qty * 10)) : fmtNumDec(p.qty);
  const presets = p.unit === 'kg' ? [[0.1, '100 г'], [0.2, '200 г'], [0.25, '250 г'], [0.3, '300 г'], [0.5, '500 г'], [1, '1 кг'], [1.5, '1,5 кг'], [2, '2 кг']]
    : p.unit === 'l' ? [[0.25, '250 мл'], [0.5, '500 мл'], [0.9, '900 мл'], [1, '1 л'], [1.5, '1,5 л'], [2, '2 л']]
    : ten ? [[0.5, '5'], [1, '10'], [1.5, '15'], [2, '20'], [3, '30'], [6, '60']]
    : [[1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '5'], [10, '10']];
  const lbl = s => s.replace('г', unitName('g')).replace('мл', unitName('ml')).replace('кг', unitName('kg')).replace(/ л$/, ' ' + unitName('l'));
  sheet(`<h4>${t('qtyTitle')}: ${esc(prodName(p))}</h4>
    <div class="field"><label>${t('fQty')}</label>
      <div class="qty-row"><input class="input" id="qIn" inputmode="decimal" autocomplete="off">
      ${small ? `<div class="chips-pick" id="qMode"><button type="button" data-m="${p.unit}">${unitName(p.unit)}</button><button type="button" data-m="${small}">${unitName(small)}</button></div>` : `<span class="unit">${qUnit}</span>`}</div>
      <div class="err hidden" id="qErr"></div></div>
    ${small ? `<div class="meta" style="color:var(--muted);font-size:13px;margin:-4px 2px 10px">${t('qtyHintKg')}</div>` : ''}
    <div class="chips-pick">${presets.map(([v, l]) => `<button type="button" data-pv="${v}">${esc(p.unit === 'pcs' || p.unit === 'pack' || p.unit === 'ten' ? l + ' ' + qUnit : lbl(l))}</button>`).join('')}</div>
    <div class="actions"><button class="btn ghost" data-a="no">${t('cancel')}</button><button class="btn" data-a="ok">${t('save')}</button></div>`, (el, close) => {
    const inp = el.querySelector('#qIn'), err = el.querySelector('#qErr');
    const marks = () => el.querySelectorAll('#qMode button').forEach(b => b.classList.toggle('on', b.dataset.m === mode));
    inp.value = show(); marks();
    const read = () => { const v = parseFloat(inp.value.replace(',', '.').replace(/[^\d.]/g, '')); return v > 0 ? (mode === small ? v / 1000 : ten ? Math.round(v) / 10 : v) : 0; };
    const saveQty = v => {
      if (!(v > 0)) { err.textContent = t('errQty'); err.classList.remove('hidden'); return; }
      p.qty = Math.round(v * 1000) / 1000; close(); persist(); render(); toast(t('tQty', prodName(p), qtyLabel(p)));
    };
    el.querySelector('#qMode')?.addEventListener('click', e => {
      const b = e.target.closest('[data-m]'); if (!b || b.dataset.m === mode) return;
      const v = read(); mode = b.dataset.m; marks();
      if (v > 0) inp.value = mode === small ? String(Math.round(v * 1000)) : fmtNumDec(v);
    });
    el.addEventListener('click', e => { const b = e.target.closest('[data-pv]'); if (b) saveQty(+b.dataset.pv); });
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') saveQty(read()); });
    el.querySelector('[data-a=no]').onclick = close;
    el.querySelector('[data-a=ok]').onclick = () => saveQty(read());
    if (!('ontouchstart' in window)) { inp.focus(); inp.select(); }
  });
}

function productForm(p, presetName, draft) {
  const d = draft || {};
  const fields = [
    { key: 'name', type: 'text', label: t('fName'), value: d.name ?? (p ? prodName(p) : (presetName || '')), required: true },
    { key: 'pc', type: 'select', label: t('fCategory'), value: d.pc || p?.pc || (pCat !== 'all' ? pCat : 'other'), options: pcatOptions() },
    { key: 'newPc', type: 'action', label: '+ ' + t('newPCat'),
      onClick: vals => pcatForm(c => productForm(p, presetName, { ...vals, pc: c.id }), () => productForm(p, presetName, vals)) },
    { key: 'unit', type: 'select', label: t('fUnit'), value: d.unit || p?.unit || 'pcs', options: unitOptions() },
  ];
  if (S.stores.length) S.stores.forEach(s => fields.push({ key: 'pr_' + s.id, type: 'amount', label: t('priceIn', s.name), value: ('pr_' + s.id) in d ? d['pr_' + s.id] : p?.prices[s.id] }));
  else fields.push({ key: 'hint', type: 'hint', label: t('noStoresHint') });
  // новый магазин прямо из формы: после создания форма откроется снова с введёнными данными
  fields.push({ key: 'newStore', type: 'action', label: '+ ' + t('addStoreHere'),
    onClick: vals => storeForm(null, () => productForm(p, presetName, vals), () => productForm(p, presetName, vals)) });
  openForm({
    title: p ? t('editProduct') : t('newProduct'),
    fields,
    onSave: v => {
      const item = p || { id: uid(), names: null, prices: {}, pdates: {}, hist: {}, inList: foodSeg === 'list', qty: 1, got: false };
      if (!p || v.name !== prodName(p)) item.name = v.name;
      item.unit = v.unit; item.pc = v.pc || 'other';
      S.stores.forEach(s => {
        const nv = +v['pr_' + s.id] || 0;
        if (nv > 0) { if (nv !== +item.prices[s.id]) addPrice(item, s.id, nv, todayIso()); }
        else { delete item.prices[s.id]; delete item.pdates[s.id]; }
      });
      if (!p) S.products.push(item);
      persist(); render(); toast(t('tSavedProduct', v.name));
    },
    onDelete: p && (() => delItem('products', p, prodName(p))),
  });
}
function storeForm(s, after, back) {
  openForm({
    onCancel: back,
    title: s ? t('editStore') : t('newStore'),
    fields: [{ key: 'name', type: 'text', label: t('storeName'), value: s?.name, required: true }],
    onSave: v => {
      let st = s;
      if (s) s.name = v.name; else { st = { id: uid(), name: v.name }; S.stores.push(st); }
      persist(); render(); toast(t('tSavedStore', v.name));
      after && after(st);
    },
    onDelete: s && (async () => {
      const n = S.products.filter(p => +p.prices[s.id] > 0).length;
      const yes = await confirmBox({ title: t('confirmTitle'), msg: t('storeDelAsk', s.name, n), ok: t('del') });
      if (!yes) return;
      S.products.forEach(p => { delete p.prices[s.id]; delete p.pdates[s.id]; delete p.hist[s.id]; });
      S.stores = S.stores.filter(x => x.id !== s.id); persist(); render(); toast(t('tDeleted', s.name));
    }),
  });
}
function setInList(p, on) {
  p.inList = on; p.got = false; if (!on) p.qty = 1;
  toast(t(on ? 'tAddedList' : 'tRemovedList', prodName(p)));
}
function addToListSheet() {
  let q = '';
  sheet(`<h4>${t('addToList')}</h4><input class="input" id="alq" placeholder="${t('search')}" autocomplete="off">
    <div class="pick-list" id="alist"></div>
    <div class="actions"><button class="btn" data-a="done">${t('done')}</button></div>`, (el, close) => {
    const box = el.querySelector('#alist'), inp = el.querySelector('#alq');
    const draw = () => {
      const ql = q.trim().toLowerCase();
      const items = S.products.filter(p => !ql || prodName(p).toLowerCase().includes(ql)).sort(byCat);
      let lastC = null;
      const exact = S.products.some(p => prodName(p).toLowerCase() === ql);
      box.innerHTML = (ql && !exact ? `<button class="pick new" data-new>+ ${esc(t('createX', q.trim()))}</button>` : '') +
        items.map(p => { const b = priceList(p)[0], c = pcatById(p.pc), h = c !== lastC ? `<div class="pick-h">${c.emoji} ${esc(pcatName(c))}</div>` : ''; lastC = c;
          return h + `<button class="pick ${p.inList ? 'on' : ''}" data-p="${p.id}"><span class="check ${p.inList ? 'on' : ''}"></span><span>${esc(prodName(p))}</span>${b ? `<small>${fmtMoney(b.v)} / ${unitName(p.unit)}</small>` : ''}</button>`; }).join('');
    };
    draw();
    inp.oninput = () => { q = inp.value; draw(); };
    box.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.new !== undefined) {
        const p = { id: uid(), name: q.trim().replace(/^./, c => c.toUpperCase()), names: null, unit: 'pcs', pc: 'other', prices: {}, pdates: {}, hist: {}, inList: false, qty: 1, got: false };
        S.products.push(p); setInList(p, true); q = ''; inp.value = '';
      } else {
        const p = S.products.find(x => x.id === b.dataset.p); setInList(p, !p.inList);
      }
      persist(); draw(); render();
    };
    el.querySelector('[data-a=done]').onclick = close;
  });
}
async function finishShopping() {
  const got = S.products.filter(p => p.inList && p.got);
  if (!got.length) return;
  let est = 0; got.forEach(p => { const b = priceList(p)[0]; if (b) est += b.v * p.qty; });
  const names = got.map(prodName).join(', ');
  got.forEach(p => { p.inList = false; p.got = false; p.qty = 1; });
  persist(); render();
  const yes = await confirmBox({ title: t('askExpTitle'), msg: t('finishAsk', got.length), ok: t('addExp'), okClass: 'green', cancel: t('skip') });
  if (yes) expenseForm(null, { amount: Math.round(est) || '', cat: catById('food') ? 'food' : 'other', title: names.length > 120 ? names.slice(0, 117) + '…' : names, date: todayIso() });
}

function renderFood() {
  const seg = [['list', 'segList'], ['prices', 'segPrices'], ['trend', 'segTrend'], ['stores', 'segStores']]
    .map(([v, k]) => `<button data-seg="${v}" class="${foodSeg === v ? 'on' : ''}">${t(k)}</button>`).join('');
  return `<h2>${t('foodTitle')}</h2><div class="seg">${seg}</div>` + ({ list: renderFoodList, prices: renderFoodPrices, trend: renderFoodTrend, stores: renderFoodStores }[foodSeg] || renderFoodList)();
}
function renderFoodList() {
  const list = S.products.filter(p => p.inList);
  const noStores = !S.stores.length ? `<div class="card"><div class="hint" style="background:none;padding:0">${t('emptyStores')}</div>
    <div style="margin-top:10px"><button class="btn ghost small" data-gostores>+ ${t('goStores')}</button></div></div>` : '';
  if (!list.length) return famBar() + noStores + empty('🧺', 'emptyList');
  const todo = list.filter(p => !p.got).sort(byCat), got = list.filter(p => p.got).sort(byCat);
  // группы по магазину, где продукт дешевле всего
  const groups = new Map(), nop = [];
  let cheap = 0;
  todo.forEach(p => {
    const b = priceList(p)[0];
    if (!b) return nop.push(p);
    cheap += b.v * p.qty;
    if (!groups.has(b.s.id)) groups.set(b.s.id, []);
    groups.get(b.s.id).push(p);
  });
  const per = S.stores.map(s => {
    let sum = 0, miss = 0;
    todo.forEach(p => { const v = +p.prices[s.id]; if (v > 0) sum += v * p.qty; else if (priceList(p).length) miss++; });
    return { s, sum, miss };
  }).filter(r => r.sum > 0).sort((a, b) => a.miss - b.miss || a.sum - b.sum);
  const bestFull = per.find(r => r.miss === 0);
  const priced = todo.length - nop.length;
  // где что покупать: сумма по магазину, где продукт дешевле всего
  const where = [...groups.entries()].map(([sid, arr]) => ({ s: storeById(sid), n: arr.length, sum: arr.reduce((a, p) => a + priceList(p)[0].v * p.qty, 0) }));
  const whereHtml = where.length > 1 ? `<h3 style="margin:12px 0 4px">${t('whereTitle')}</h3>` + where.map(r => `<div class="cat-row"><span>${esc(r.s.name)}
      <span class="chip">${t('itemsN', r.n)}</span></span><span>${fmtMoney(r.sum)}</span></div>`).join('') : '';
  // сравнение «всё в одном магазине» — только если хотя бы в одном есть цены на весь список
  const allHtml = bestFull && per.length > 1 ? `<h3 style="margin:12px 0 4px">${t('allInStore')}</h3>` + per.map(r => `<div class="cat-row"><span>${esc(r.s.name)}
      ${r === bestFull ? `<span class="chip low">${t('bestStore')}</span>` : ''}${r.miss ? `<span class="chip">${t('missingN', r.miss, priced)}</span>` : ''}</span>
      <span>${fmtMoney(r.sum)}</span></div>`).join('') : '';
  const summary = cheap > 0 ? `<div class="card"><div class="meta" style="color:var(--muted);font-size:14px">${t('listCheap')}</div>
    <div class="total">${fmtMoney(cheap)}</div>${whereHtml}${allHtml}</div>` : '';
  const card = p => {
    const pl = priceList(p), b = pl[0], worst = pl[pl.length - 1];
    return `<div class="crow item ${p.got ? 'done' : ''}" data-pid="${p.id}">
      <button class="check ${p.got ? 'on' : ''}" data-got></button>
      <div class="body"><div><span class="pc-ico">${pcatById(p.pc).emoji}</span><span class="name">${esc(prodName(p))}</span> ${famWho(p)}</div>
      ${b ? `<small class="line"><b>${fmtMoney(b.v * p.qty)}</b>${p.qty === 1 ? '' : ` · ${fmtNum(b.v)}/${unitName(p.unit)}`}</small>` : ''}
      ${pl.length > 1 && worst.v > b.v ? `<small class="good">${t('saveUpTo', fmtMoney((worst.v - b.v) * p.qty))}</small>` : ''}</div>
      ${p.got ? `<small>${qtyLabel(p)}</small>` : `<div class="qty"><button data-q="-1">−</button><button class="qv" data-qedit>${qtyLabel(p)}</button><button data-q="1">+</button></div>`}
      <button class="icon-btn" data-pedit>${ICON.edit}</button></div>`;
  };
  return famBar() + noStores + summary +
    [...groups.entries()].map(([sid, arr]) => `<h3 class="store-h">${esc(storeById(sid).name)} · ${arr.length}</h3>${clist(arr, card)}`).join('') +
    (nop.length ? `<h3>${t('noPrice')} · ${nop.length}</h3>${clist(nop, card)}` : '') +
    (got.length ? `<h3>${t('inCart')} · ${got.length}</h3>${clist(got, card)}
      <button class="btn green" style="width:100%;margin-top:4px" id="finishShop">${t('finishShop')}</button>` : '');
}
function renderFoodPrices() {
  const card = p => {
    const pl = priceList(p);
    const diff = pl.length > 1 ? pl[pl.length - 1].v - pl[0].v : 0;
    const c = priceChanges(p)[0];
    return `<div class="crow item" data-pid="${p.id}" data-pc="${pcatById(p.pc).id}" data-name="${esc(prodName(p).toLowerCase())}">
      <div class="body"><span class="name">${esc(prodName(p))}</span> <span class="unit">/ ${unitName(p.unit)}</span> ${c ? trendChip(c.pct) : ''}
      <div class="cprices">${pl.length ? pl.map((r, i) => `<span class="${i === 0 && diff > 0 ? 'good' : ''}">${esc(r.s.name)} <b>${fmtMoney(r.v)}</b></span>`).join('') : t('noPrice')}</div></div>
      ${pl.length ? `<button class="icon-btn" data-hist title="${t('chartBtn')}" aria-label="${t('chartBtn')}">${ICON.chart}</button>` : ''}
      <button class="icon-btn add ${p.inList ? 'on' : ''}" data-tolist title="${t(p.inList ? 'inList' : 'toList')}" aria-label="${t(p.inList ? 'inList' : 'toList')}">${p.inList ? ICON.ok : ICON.plus}</button>
      <button class="icon-btn" data-pedit>${ICON.edit}</button></div>`;
  };
  return `<input class="input search" id="pSearch" placeholder="${t('search')}" value="${esc(pQuery)}" autocomplete="off">` +
    (S.stores.length ? '' : `<div class="card"><div class="hint" style="background:none;padding:0">${t('noStoresHint')}</div>
      <div style="margin-top:10px"><button class="btn ghost small" data-gostores>+ ${t('goStores')}</button></div></div>`) +
    `<div class="cat-chips">${[['all', '', t('allCats')], ...S.pcats.filter(c => S.products.some(p => pcatById(p.pc) === c)).map(c => [c.id, c.emoji, pcatName(c)])]
      .map(([id, e, n]) => `<button data-pcf="${id}" class="${pCat === id ? 'on' : ''}">${e ? e + ' ' : ''}${esc(n)}</button>`).join('')}</div>` +
    S.pcats.map(c => { const arr = S.products.filter(p => pcatById(p.pc) === c).sort(byName); return arr.length
      ? `<div class="pgroup"><h3>${c.emoji} ${esc(pcatName(c))} · ${arr.length}</h3>${clist(arr, card)}</div>` : ''; }).join('') +
    `<div id="pNone" class="card hidden"><div class="hint" style="background:none;padding:0" id="pNoneText"></div>
      <button class="btn" style="width:100%;margin-top:10px" id="pCreate"></button></div>`;
}
function filterPrices() {
  const q = pQuery.trim().toLowerCase();
  let shown = 0;
  document.querySelectorAll('#view [data-name]').forEach(c => {
    const hide = (!!q && !c.dataset.name.includes(q)) || (pCat !== 'all' && c.dataset.pc !== pCat);
    c.classList.toggle('hidden', hide); if (!hide) shown++;
  });
  document.querySelectorAll('#view .pgroup').forEach(g => g.classList.toggle('hidden', !g.querySelector('[data-name]:not(.hidden)')));
  // нет точного совпадения — предложить добавить новый продукт
  const box = $('#pNone'); if (!box) return;
  const exact = S.products.some(p => prodName(p).toLowerCase() === q);
  box.classList.toggle('hidden', !q || exact);
  if (q && !exact) {
    const name = pQuery.trim().replace(/^./, c => c.toUpperCase());
    $('#pNoneText').textContent = shown ? '' : t('notFound', pQuery.trim());
    $('#pNoneText').classList.toggle('hidden', !!shown);
    $('#pCreate').textContent = '+ ' + t('addProduct', name);
  }
}
function renderFoodStores() {
  if (!S.stores.length) return empty('🏪', 'emptyStores');
  return clist(S.stores, s => {
    const n = S.products.filter(p => +p.prices[s.id] > 0).length;
    const best = S.products.filter(p => { const pl = priceList(p); return pl.length > 1 && pl[0].s.id === s.id && pl[0].v < pl[pl.length - 1].v; }).length;
    return `<div class="crow item" data-sid="${s.id}"><div class="body"><span class="name">${esc(s.name)}</span>
      <small>${t('pricesCount', n)}</small>${best ? ` <span class="chip low">${t('cheapestN', best)}</span>` : ''}</div>
      <button class="icon-btn" data-sedit>${ICON.edit}</button></div>`;
  });
}
function foodClick(e) {
  const sg = e.target.closest('[data-seg]');
  if (sg) { foodSeg = sg.dataset.seg; localStorage.setItem(KEY + '.food', foodSeg); render(); return; }
  if (e.target.closest('[data-gostores]')) { foodSeg = 'stores'; localStorage.setItem(KEY + '.food', foodSeg); render(); return storeForm(); }
  if (e.target.closest('#famBar')) return famSheet();
  if (e.target.closest('#finishShop')) return finishShopping();
  const pcf = e.target.closest('[data-pcf]');
  if (pcf) { pCat = pcf.dataset.pcf; document.querySelectorAll('[data-pcf]').forEach(b => b.classList.toggle('on', b === pcf)); filterPrices(); return; }
  if (e.target.closest('#pCreate')) { const n = pQuery.trim().replace(/^./, c => c.toUpperCase()); return productForm(null, n); }
  const hp = e.target.closest('[data-hp]');
  if (hp) return historySheet(S.products.find(x => x.id === hp.dataset.hp));
  const pc = e.target.closest('[data-pid]'), p = pc && S.products.find(x => x.id === pc.dataset.pid);
  if (p) {
    if (e.target.closest('[data-got]')) { p.got = !p.got; persist(); render(); return; }
    if (e.target.closest('[data-qedit]')) return qtySheet(p);
    const q = e.target.closest('[data-q]');
    if (q) {
      const st = qtyStep(p), nq = Math.round((p.qty + +q.dataset.q * st) * 1000) / 1000;
      if (nq <= 0) setInList(p, false); else p.qty = nq;
      persist(); render(); return;
    }
    if (e.target.closest('[data-hist]')) return historySheet(p);
    if (e.target.closest('[data-pdel]')) return delItem('products', p, prodName(p));
    if (e.target.closest('[data-tolist]')) { setInList(p, !p.inList); if (p.inList) p.qty = 1; persist(); render(); filterPrices(); return; }
    if (e.target.closest('[data-pedit]') || (foodSeg === 'prices' && !e.target.closest('button'))) return productForm(p);
    return;
  }
  const sc = e.target.closest('[data-sid]');
  if (sc) storeForm(storeById(sc.dataset.sid));
}

/* ================= PRICE HISTORY & TRENDS ================= */
const HOLIDAY_FIXED = [['01-01', 'hNY'], ['03-08', 'hMar8'], ['03-21', 'hNavruz'], ['05-09', 'hMemory'], ['09-01', 'hIndep'], ['10-01', 'hTeacher'], ['12-08', 'hConst']];
// Даты хайитов по лунному календарю (примерные)
const HOLIDAY_MOVING = {
  hRamazan: ['2024-04-10', '2025-03-30', '2026-03-20', '2027-03-10', '2028-02-27', '2029-02-14', '2030-02-04'],
  hQurbon:  ['2024-06-16', '2025-06-06', '2026-05-27', '2027-05-16', '2028-05-05', '2029-04-24', '2030-04-13'],
};
function holidaysBetween(from, to) {
  const out = [];
  for (let y = +from.slice(0, 4); y <= +to.slice(0, 4); y++) HOLIDAY_FIXED.forEach(([md, k]) => out.push({ d: `${y}-${md}`, k }));
  Object.entries(HOLIDAY_MOVING).forEach(([k, ds]) => ds.forEach(d => out.push({ d, k })));
  return out.filter(h => h.d >= from && h.d <= to).sort((a, b) => a.d.localeCompare(b.d));
}
const dayNum = d => Math.round(new Date(d + 'T00:00').getTime() / 864e5);
const addDays = (d, n) => iso(new Date(new Date(d + 'T00:00').getTime() + n * 864e5));
const storeColor = sid => COLORS[Math.max(0, S.stores.findIndex(s => s.id === sid)) % COLORS.length];
const pctStr = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(Math.round(x * 10) / 10).toString().replace('.', S.lang === 'en' ? '.' : ',') + '%';
const trendChip = x => `<span class="chip ${x > 0 ? 'high' : 'low'}">${x > 0 ? '↑' : '↓'} ${pctStr(x)}</span>`;

// Записать цену в историю (одна запись на магазин в день) и обновить текущую цену
function addPrice(p, sid, v, d) {
  const h = (p.hist[sid] = p.hist[sid] || []);
  const ex = h.find(r => r.d === d);
  if (ex) ex.v = v; else h.push({ d, v });
  h.sort((a, b) => a.d.localeCompare(b.d));
  syncPrice(p, sid);
}
function syncPrice(p, sid) {
  const h = p.hist[sid] || [];
  if (!h.length) { delete p.hist[sid]; delete p.prices[sid]; delete p.pdates[sid]; return; }
  const last = h[h.length - 1]; p.prices[sid] = last.v; p.pdates[sid] = last.d;
}
// Все изменения цен: каждая пара соседних записей одного магазина
function priceChanges(onlyP) {
  const out = [];
  (onlyP ? [onlyP] : S.products).forEach(p => Object.entries(p.hist).forEach(([sid, h]) => {
    const s = storeById(sid); if (!s) return;
    for (let i = 1; i < h.length; i++) if (h[i].v !== h[i - 1].v)
      out.push({ p, s, d: h[i].d, from: h[i - 1].v, to: h[i].v, pct: (h[i].v - h[i - 1].v) / h[i - 1].v * 100 });
  }));
  return out.sort((a, b) => b.d.localeCompare(a.d));
}
const monShort = (y, m) => MONTHS[S.lang][m].slice(0, 3) + ' ' + String(y).slice(2);

function priceChartSvg(p) {
  const series = S.stores.filter(s => (p.hist[s.id] || []).length).map(s => ({ s, h: p.hist[s.id] }));
  if (!series.length) return '';
  const all = series.flatMap(x => x.h);
  let d0 = all.reduce((m, r) => r.d < m ? r.d : m, all[0].d), d1 = all.reduce((m, r) => r.d > m ? r.d : m, all[0].d);
  if (dayNum(d1) - dayNum(d0) < 30) { d0 = addDays(d0, -15); d1 = addDays(d1, 15); }
  let v0 = Math.min(...all.map(r => r.v)), v1 = Math.max(...all.map(r => r.v));
  const padV = (v1 - v0) * 0.15 || v1 * 0.1; v0 = Math.max(0, v0 - padV); v1 += padV;
  const W = 340, H = 200, L = 46, R = 10, T = 22, B = 26;
  const x = d => L + (dayNum(d) - dayNum(d0)) / (dayNum(d1) - dayNum(d0)) * (W - L - R);
  const y = v => T + (1 - (v - v0) / (v1 - v0)) * (H - T - B);
  const short = v => v >= 1e6 ? Math.round(v / 1e5) / 10 + 'M' : v >= 1e3 ? Math.round(v / 100) / 10 + 'k' : Math.round(v);
  let g = '';
  for (let i = 0; i <= 3; i++) { const v = v0 + (v1 - v0) * i / 3, yy = y(v);
    g += `<line x1="${L}" x2="${W - R}" y1="${yy}" y2="${yy}" class="gl"/><text x="${L - 6}" y="${yy + 4}" text-anchor="end" class="ax">${short(v)}</text>`; }
  // подписи месяцев
  const months = []; let c = new Date(d0 + 'T00:00'); c = new Date(c.getFullYear(), c.getMonth() + 1, 1);
  while (iso(c) <= d1) { months.push(iso(c)); c = new Date(c.getFullYear(), c.getMonth() + 1, 1); }
  const stepM = Math.ceil(months.length / 5) || 1;
  months.forEach((d, i) => { if (i % stepM) return; const [yy, mm] = d.split('-');
    g += `<line x1="${x(d)}" x2="${x(d)}" y1="${H - B}" y2="${H - B + 4}" class="gl"/><text x="${x(d)}" y="${H - 8}" text-anchor="middle" class="ax">${monShort(+yy, +mm - 1)}</text>`; });
  // праздники
  const hol = holidaysBetween(d0, d1);
  hol.forEach((h, i) => {
    g += `<line x1="${x(h.d)}" x2="${x(h.d)}" y1="${T - 2}" y2="${H - B}" class="hl"/><circle cx="${x(h.d)}" cy="${T - 9}" r="7" class="hc"/><text x="${x(h.d)}" y="${T - 5.5}" text-anchor="middle" class="hn">${i + 1}</text>`;
  });
  series.forEach(({ s, h }) => {
    const col = storeColor(s.id);
    // ступеньки: цена держится до следующей записи
    let path = '';
    h.forEach((r, i) => { path += (i ? `H${x(r.d)}V${y(r.v)}` : `M${x(r.d)} ${y(r.v)}`); });
    if (h.length) path += `H${Math.max(x(h[h.length - 1].d), x(todayIso() < d1 ? todayIso() : d1))}`;
    g += `<path d="${path}" fill="none" stroke="${col}" stroke-width="2.5" stroke-linejoin="round"/>`;
    h.forEach(r => { g += `<circle cx="${x(r.d)}" cy="${y(r.v)}" r="3.5" fill="${col}"><title>${esc(s.name)}: ${fmtMoney(r.v)} · ${fmtDate(r.d)}</title></circle>`; });
  });
  const legend = series.map(({ s }) => `<span><span class="dot" style="background:${storeColor(s.id)}"></span>${esc(s.name)}</span>`).join('');
  const holLeg = hol.length ? `<div class="hol-legend">${hol.map((h, i) => `<span><b>${i + 1}</b>${esc(t(h.k))} · ${fmtDate(h.d).slice(0, 5)}</span>`).join('')}</div>` : '';
  return `<svg class="chart" viewBox="0 0 ${W} ${H}">${g}</svg><div class="legend">${legend}</div>${holLeg}`;
}

function historySheet(p) {
  const ch = priceChanges(p);
  const rows = [];
  S.stores.forEach(s => (p.hist[s.id] || []).forEach((r, i, h) => rows.push({ s, r, prev: h[i - 1] })));
  rows.sort((a, b) => b.r.d.localeCompare(a.r.d));
  sheet(`<h4>${t('priceHistory')}: ${esc(prodName(p))} <span class="unit">/ ${unitName(p.unit)}</span></h4>
    ${rows.length ? priceChartSvg(p) : `<div class="hint">${t('noStoresHint')}</div>`}
    ${rows.length && !ch.length ? `<div class="hint" style="margin-top:10px">${t('tooFew')}</div>` : ''}
    ${S.stores.length ? `<button class="btn ghost small" style="margin:12px 0 4px" data-a="addp">+ ${t('addPrice')}</button>` : ''}
    ${rows.length ? `<h3>${t('records')} · ${rows.length}</h3><div class="hrows">${rows.map(({ s, r, prev }) => `<div class="hrow" data-s="${s.id}" data-d="${r.d}">
      <span class="hd">${fmtDate(r.d)}</span><span class="hs"><span class="dot" style="background:${storeColor(s.id)}"></span>${esc(s.name)}</span>
      <b>${fmtMoney(r.v)}</b>${prev && prev.v !== r.v ? trendChip((r.v - prev.v) / prev.v * 100) : '<span></span>'}
      <button class="icon-btn" data-delh>${ICON.del}</button></div>`).join('')}</div>` : ''}
    <div class="actions"><button class="btn" data-a="close">${t('done')}</button></div>`, (el, close) => {
    el.querySelector('[data-a=close]').onclick = close;
    const ad = el.querySelector('[data-a=addp]'); if (ad) ad.onclick = () => { close(); addPriceForm(p); };
    el.querySelector('.hrows')?.addEventListener('click', async e => {
      const b = e.target.closest('[data-delh]'); if (!b) return;
      const row = b.closest('.hrow'), sid = row.dataset.s, d = row.dataset.d;
      close();
      const yes = await confirmBox({ title: t('confirmTitle'), msg: t('confirmDel', `${storeById(sid).name} · ${fmtDate(d)}`), ok: t('del') });
      if (yes) { p.hist[sid] = p.hist[sid].filter(r => r.d !== d); syncPrice(p, sid); persist(); render(); }
      historySheet(p);
    });
  });
}
function addPriceForm(p, draft) {
  const d = draft || {};
  const fields = [];
  if (!p) fields.push({ key: 'pid', type: 'select', label: t('fProduct'), value: d.pid || '', required: true, options: [...S.products].sort(byName).map(x => ({ value: x.id, label: prodName(x) })) });
  fields.push(
    { key: 'sid', type: 'select', label: t('fStore'), value: d.sid || S.stores[0]?.id, required: true, options: S.stores.map(s => ({ value: s.id, label: s.name, color: storeColor(s.id) })) },
    { key: 'newStore', type: 'action', label: '+ ' + t('addStoreHere'),
      onClick: vals => storeForm(null, st => addPriceForm(p, { ...vals, sid: st.id }), () => addPriceForm(p, vals)) },
    { key: 'v', type: 'amount', label: t('fPriceNow'), value: d.v, required: true },
    { key: 'd', type: 'date', label: t('fDate'), value: d.d || todayIso() },
  );
  openForm({
    title: t('addPrice') + (p ? ': ' + prodName(p) : ''),
    fields,
    onSave: v => {
      const prod = p || S.products.find(x => x.id === v.pid); if (!prod) return;
      addPrice(prod, v.sid, +v.v, v.d || todayIso());
      persist(); render(); toast(t('tPriceAdded', prodName(prod), fmtMoney(v.v)));
      if (p) historySheet(prod);
    },
  });
}

function renderFoodTrend() {
  const ch = priceChanges();
  const intro = `<div class="hint" style="margin-bottom:10px">${t('trendHint')}</div>`;
  if (!ch.length) return intro + empty('📈', 'noHistory');
  // по месяцам (все годы вместе)
  const ms = Array.from({ length: 12 }, () => ({ n: 0, up: 0, down: 0, sum: 0 }));
  ch.forEach(c => { const m = +c.d.slice(5, 7) - 1, r = ms[m]; r.n++; r.sum += c.pct; c.pct > 0 ? r.up++ : r.down++; });
  const maxAbs = Math.max(1, ...ms.map(r => r.n ? Math.abs(r.sum / r.n) : 0));
  const W = 340, H = 170, mid = 80, bw = 22;
  let bars = `<line x1="4" x2="${W - 4}" y1="${mid}" y2="${mid}" class="gl"/>`;
  ms.forEach((r, i) => {
    const cx = 14 + i * 27.6, avg = r.n ? r.sum / r.n : 0, h = Math.abs(avg) / maxAbs * 62;
    if (r.n) bars += `<rect x="${cx - bw / 2}" y="${avg > 0 ? mid - h : mid}" width="${bw}" height="${Math.max(h, 2)}" rx="4" fill="var(--${avg > 0 ? 'red' : 'green'})"><title>${MONTHS[S.lang][i]}: ${pctStr(avg)}</title></rect>
      <text x="${cx}" y="${avg > 0 ? mid - h - 4 : mid + h + 11}" text-anchor="middle" class="ax">${pctStr(avg).replace('%', '')}</text>`;
    bars += `<text x="${cx}" y="${H - 6}" text-anchor="middle" class="ax">${MONTHS[S.lang][i].slice(0, 3)}</text>`;
  });
  const top = ms.map((r, i) => ({ i, avg: r.n ? r.sum / r.n : 0, r })).filter(x => x.r.n);
  const worst = [...top].sort((a, b) => b.avg - a.avg).filter(x => x.avg > 0).slice(0, 3);
  // праздники: 14 дней до и 3 дня после
  const first = ch[ch.length - 1].d, last = ch[0].d;
  const hs = {};
  holidaysBetween(addDays(first, -3), addDays(last, 14)).forEach(h => {
    const a = addDays(h.d, -14), b = addDays(h.d, 3);
    ch.filter(c => c.d >= a && c.d <= b).forEach(c => { const r = (hs[h.k] = hs[h.k] || { n: 0, up: 0, sum: 0 }); r.n++; r.sum += c.pct; if (c.pct > 0) r.up++; });
  });
  const hRows = Object.entries(hs).map(([k, r]) => ({ k, ...r, avg: r.sum / r.n })).sort((a, b) => b.avg - a.avg);
  // какие продукты дорожают чаще
  const byP = {};
  ch.forEach(c => { const r = (byP[c.p.id] = byP[c.p.id] || { p: c.p, up: 0, down: 0 }); c.pct > 0 ? r.up++ : r.down++; });
  // итоговое изменение: от первой записанной цены до последней, в среднем по магазинам
  Object.values(byP).forEach(r => {
    const ds = Object.values(r.p.hist).filter(h => h.length > 1).map(h => (h[h.length - 1].v - h[0].v) / h[0].v * 100);
    r.sum = ds.length ? ds.reduce((a, b) => a + b, 0) / ds.length : 0;
  });
  const pRows = Object.values(byP).sort((a, b) => b.sum - a.sum).slice(0, 8);
  return intro + `
    <h3>${t('monthsTitle')}</h3>
    <div class="card"><div class="meta" style="color:var(--muted);font-size:13px">${t('monthsHint')}</div>
      <svg class="chart" viewBox="0 0 ${W} ${H}">${bars}</svg>
      ${worst.length ? `<div class="meta" style="margin-top:6px">${t('riseMonths')}: ${worst.map(x => `<span class="chip high">${MONTHS[S.lang][x.i]} ${pctStr(x.avg)}</span>`).join('')}</div>` : ''}</div>
    <h3>${t('holidaysTitle')}</h3>
    <div class="card"><div class="meta" style="color:var(--muted);font-size:13px">${t('holidaysHint')}</div>
      ${hRows.length ? hRows.map(r => `<div class="cat-row"><span>${esc(t(r.k))} <span class="chip">${t('changesN', r.n)}</span></span><span>${trendChip(r.avg)}</span></div>`).join('') : `<div class="meta" style="margin-top:8px">${t('noHolidayData')}</div>`}</div>
    <h3>${t('productsTrend')}</h3>
    <div class="card">${pRows.map(r => `<div class="cat-row" data-hp="${r.p.id}" style="cursor:pointer"><span>${esc(prodName(r.p))}
      <span class="chip high">↑ ${r.up}</span><span class="chip low">↓ ${r.down}</span></span><span>${r.sum ? trendChip(r.sum) : ''}</span></div>`).join('')}</div>
    <h3>${t('recentTitle')}</h3>
    ${clist(ch.slice(0, 15), c => `<div class="crow item" data-hp="${c.p.id}" style="cursor:pointer"><div class="body"><span class="name">${esc(prodName(c.p))}</span>
      <small>${fmtDate(c.d)} · ${esc(c.s.name)}</small><div class="cprices"><span>${fmtMoney(c.from)} → <b>${fmtMoney(c.to)}</b></span></div></div>${trendChip(c.pct)}</div>`)}`;
}

/* ================= SETTINGS ================= */
function renderSettings() {
  const cats = S.cats.map(c => `<div class="set-row" data-cat="${c.id}"><span><span class="dot" style="background:${c.color}"></span>${esc(catName(c))}</span>
    ${c.id === 'other' ? '' : `<button class="icon-btn" data-delcat>${ICON.del}</button>`}</div>`).join('');
  const nextRm = reminders()[0];
  return `<h2>${t('tabSettings')}</h2>
    <div class="card"><div class="field" style="margin:0"><label>${t('language')}</label>
      <button class="input picker" id="langPick"><span>${LANGS.find(l => l[0] === S.lang)[1]}</span>${ICON.down}</button></div></div>
    <h3>${t('reminders')}</h3>
    <div class="card"><div class="set-row"><span>${t(notifPerm === 'granted' ? 'rmOn' : 'rmOff')}${nextRm ? `<div class="note">${esc(t('rmPlanned', nextRm.title))} · ${new Date(nextRm.at).toTimeString().slice(0, 5)}, ${fmtDate(iso(new Date(nextRm.at)))}</div>` : ''}</span>
      ${notifPerm === 'granted' ? `<button class="btn ghost small" id="rmTest">${t('rmTest')}</button>` : `<button class="btn small" id="rmAsk">${t('rmEnable')}</button>`}</div>
      ${LN ? '' : `<div class="note">${t('rmWebHint')}</div>`}</div>
    <h3>${t('backup')}</h3>
    <div class="card"><b class="bk-last">${bkLabel()}</b><div class="note">${FS ? t('bkAuto') + ' ' : ''}${t('bkSendHint')}</div>
      <div class="bk-btns"><button class="btn small" id="exportBtn">${t(FS ? 'bkSend' : 'exportBtn')}</button>
      <button class="btn ghost small" id="importBtn">${t('bkRestore')}</button></div><input type="file" id="importFile" accept=".json,application/json" hidden></div>
    <h3>${t('theme')}</h3>
    <div class="card themes">${THEMES.map(([id, bg, card, acc, names]) => `<button data-theme-pick="${id}" class="${S.theme === id ? 'on' : ''}">
      <span class="sw" style="background:${bg}"><i style="background:${card}"></i><b style="background:${acc}"></b></span><span>${names[S.lang]}</span></button>`).join('')}</div>
    ${wallBlock()}
    <h3>${t('categories')}</h3>
    <div class="card">${cats}<div style="margin-top:10px"><button class="btn ghost small" id="addCat">+ ${t('addCategory')}</button></div></div>
    <h3>${t('pcatsTitle')}</h3>
    <div class="card">${S.pcats.map(c => `<div class="set-row" data-pcat="${c.id}"><span>${c.emoji}&nbsp; ${esc(pcatName(c))} <span class="chip">${S.products.filter(p => pcatById(p.pc) === c).length}</span></span>
      ${c.id === 'other' ? '' : `<button class="icon-btn" data-delpcat>${ICON.del}</button>`}</div>`).join('')}
      <div style="margin-top:10px"><button class="btn ghost small" id="addPCat">+ ${t('newPCat')}</button></div></div>
    <div class="card set-row" style="padding:14px"><span>${t('version')} <b>${APP_VERSION}</b></span><button class="btn ghost small" id="checkUpd">${t('checkUpdate')}</button></div>
    ${NATIVE ? '' : `<div class="card"><a class="btn" style="display:block;text-align:center;text-decoration:none" href="${APK_URL}">${t('downloadApk')}</a></div>`}
    <div class="ver">Kundalik · ${t('version')} ${APP_VERSION}</div>`;
}

/* ================= ВВОД ГОЛОСОМ ================= */
const SR = NATIVE && window.Capacitor.Plugins && window.Capacitor.Plugins.SpeechRecognition;
const WebSR = window.SpeechRecognition || window.webkitSpeechRecognition;
const SR_LANG = { ru: 'ru-RU', uzc: 'uz-UZ', uzl: 'uz-UZ', en: 'en-US' };
let webRec = null;
// возвращает фразу; ошибки: 'perm' | 'none' | 'silent'
async function listen() {
  if (SR) {
    if (!(await SR.available()).available) throw 'none';
    let p = await SR.checkPermissions(); if (p.speechRecognition !== 'granted') p = await SR.requestPermissions();
    if (p.speechRecognition !== 'granted') throw 'perm';
    try { const r = await SR.start({ language: SR_LANG[S.lang], maxResults: 1, popup: false, partialResults: false }); if (r?.matches?.[0]) return r.matches[0]; } catch { /* тишина или сбой */ }
    throw 'silent';
  }
  if (!WebSR) throw 'none';
  return new Promise((res, rej) => {
    webRec = new WebSR(); webRec.lang = SR_LANG[S.lang];
    webRec.onresult = e => res(e.results[0][0].transcript);
    webRec.onerror = e => rej(e.error === 'not-allowed' ? 'perm' : e.error === 'service-not-allowed' || e.error === 'network' || e.error === 'language-not-supported' ? 'none' : 'silent');
    webRec.onend = () => rej('silent'); webRec.start();
  });
}
const stopListen = () => { try { if (SR) SR.stop().catch(() => {}); else webRec && webRec.abort(); } catch { /* уже остановлено */ } };
const KINDS = [['task', 'kTask'], ['buy', 'kBuy'], ['food', 'kFood'], ['expense', 'kExp'], ['income', 'kInc'], ['debt', 'kDebt']];
function voiceSheet() {
  let kind = '', manual = false, r = null, foods = [], alive = true, busy = false;
  sheet(`<h4>${t('vTitle')}</h4><button class="mic-big" id="vMic">${ICON.mic}</button><div class="v-st" id="vSt"></div>
    <div class="field"><textarea class="input" id="vText" rows="2" placeholder="${esc(t('vPh'))}"></textarea></div>
    <div class="hint" id="vHint">${esc(t('vHint'))}</div>
    <div id="vOut" class="hidden"><div class="field"><label>${t('vKind')}</label><div class="chips-pick">${KINDS.map(([v, k]) => `<button type="button" data-v="${v}">${t(k)}</button>`).join('')}</div></div><div class="v-prev" id="vPrev"></div></div>
    <div class="actions"><button class="btn ghost" id="vEdit">${t('vEdit')}</button><button class="btn" id="vSave">${t('save')}</button></div>`, (el, close) => {
    const q = x => el.querySelector(x), end = () => { alive = false; stopListen(); close(); };
    const problem = () => kind === 'food' ? (foods.length ? '' : t('vNeedName')) : ['expense', 'income', 'debt'].includes(kind) && !r.amount ? t('vNeedSum') : ['task', 'buy', 'debt'].includes(kind) && !r.title ? t('vNeedName') : '';
    const draw = () => {
      const text = q('#vText').value.trim(), has = !!text;
      q('#vOut').classList.toggle('hidden', !has); q('#vHint').classList.toggle('hidden', has);
      q('#vSave').disabled = q('#vEdit').disabled = !has; if (!has) return;
      r = VOICE.parse(text, todayIso(), S.lang);
      foods = VOICE.findProducts(text, S.products.map(p => ({ id: p.id, names: p.name ? [p.name] : Object.values(p.names) })));
      if (!manual) kind = r.kind === 'buy' && foods.length && !r.amount && !r.date ? 'food' : r.kind;
      el.querySelectorAll('.chips-pick button').forEach(b => b.classList.toggle('on', b.dataset.v === kind));
      const bits = kind === 'food' ? [foods.map(id => prodName(S.products.find(p => p.id === id))).join(', ')]
        : [r.title, r.amount && kind !== 'task' ? fmtMoney(r.amount) : '', kind === 'expense' || kind === 'buy' ? catName(catById(r.cat) || catById('other')) : '', kind === 'debt' ? t(r.dir === 'in' ? 'owedToMe' : 'iOwe') : '',
          r.date ? fmtDate(r.date) : kind === 'buy' || kind === 'debt' ? '' : fmtDate(todayIso()), kind === 'task' || kind === 'buy' ? r.time : ''];
      const bad = problem();
      q('#vPrev').innerHTML = bits.filter(Boolean).map((b, i) => i ? `<span>${esc(b)}</span>` : `<b>${esc(b)}</b>`).join('') + (bad ? `<div class="err">${bad}</div>` : '');
      q('#vSave').disabled = !!bad;
    };
    const go = async () => {
      if (busy) { stopListen(); return; }
      busy = true; q('#vMic').classList.add('on'); q('#vSt').textContent = t('vListen');
      let msg = '';
      try { const x = await listen(); if (alive) { q('#vText').value = x; manual = false; } }
      catch (e) { msg = t({ none: 'vNoMic', perm: 'vNoPerm' }[e] || 'vNotHeard'); }
      busy = false; if (!alive) return;
      q('#vMic').classList.remove('on'); q('#vSt').textContent = msg; draw();
    };
    q('#vMic').onclick = go; q('#vText').oninput = draw;
    q('.chips-pick').onclick = e => { const b = e.target.closest('button'); if (b) { kind = b.dataset.v; manual = true; draw(); } };
    q('#vSave').onclick = () => { end(); voiceApply(kind, r, foods, true); };
    q('#vEdit').onclick = () => { end(); voiceApply(kind, r, foods, false); };
    draw(); go();
  }, () => { alive = false; stopListen(); });
}
function voiceApply(kind, r, foods, save) {
  const cat = catById(r.cat) ? r.cat : 'other', plan = { date: r.date || (r.time ? todayIso() : ''), time: r.time, remind: r.time || r.remind ? '0' : '', repeat: '' };
  if (kind === 'food') {
    if (!save || !foods.length) { foodSeg = 'list'; setTab('food'); return addToListSheet(); }
    const list = S.products.filter(p => foods.includes(p.id)); list.forEach(p => setInList(p, true));
    persist(); foodSeg = 'list'; setTab('food'); toast(t('vFoodAdded', list.map(prodName).join(', '))); return;
  }
  if (kind === 'task') {
    plan.date = plan.date || todayIso(); setTab('tasks');
    if (!save) return taskForm(null, plan.date, { ...plan, titles: [r.title] });
    const x = { id: uid(), done: false, title: r.title, priority: 'mid', note: '', ...plan };
    S.tasks.unshift(x); persist(); render(); toast(t('tSavedTask', x.title)); return afterPlan(x);
  }
  if (kind === 'buy') {
    setTab('buy'); const pre = { title: r.title, price: r.amount || '', cat, priority: 'mid', note: '', ...plan };
    if (!save) return buyForm(null, pre);
    const x = { id: uid(), bought: false, ...pre }; S.buys.unshift(x); persist(); render(); toast(t('tSavedBuy', x.title)); return afterPlan(x);
  }
  const date = r.date || todayIso();
  if (kind === 'expense') {
    const pre = { title: r.title, amount: r.amount || '', cat, date }; monthCursor = { y: +date.slice(0, 4), m: +date.slice(5, 7) - 1 };
    if (!save) return expenseForm(null, pre);
    S.expenses.unshift({ id: uid(), ...pre }); persist(); setMoneySeg('exp'); return toast(limitWarn(cat, date) || t('tSavedExp', fmtMoney(r.amount)));
  }
  if (kind === 'income') {
    const pre = { title: r.title, amount: r.amount || '', date }; monthCursor = { y: +date.slice(0, 4), m: +date.slice(5, 7) - 1 }; setMoneySeg('inc');
    if (!save) return incomeForm(null, pre);
    S.incomes.unshift({ id: uid(), ...pre }); persist(); render(); return toast(t('tSavedInc', fmtMoney(r.amount)));
  }
  const pre = { title: r.title, amount: r.amount || '', dir: r.dir, date: r.date, remind: '', note: '' }; setMoneySeg('debt');
  if (!save) return debtForm(null, pre);
  S.debts.unshift({ id: uid(), created: todayIso(), paid: [], closed: false, ...pre }); persist(); render(); toast(t('tDebtSaved', pre.title));
}

/* ================= COMMON ================= */
const empty = (ico, key) => `<div class="empty"><div class="big">${ico}</div>${t(key)}</div>`;
async function delItem(coll, item, label) {
  const name = label || item.title;
  const yes = await confirmBox({ title: t('confirmTitle'), msg: t('confirmDel', name) + (item.repeat ? ' ' + t('delRepeat') : ''), ok: t('del') });
  if (!yes) return;
  S[coll] = S[coll].filter(i => i.id !== item.id); persist(); render(); toast(t('tDeleted', name));
}
const RENDER = { home: renderHome, goals: renderGoals, tasks: renderTasks, buy: renderBuy, food: renderFood, money: renderMoney, settings: renderSettings };
const COLL = { home: 'tasks', goals: 'goals', tasks: 'tasks', buy: 'buys', money: 'expenses' };
const FORM = { home: x => x ? taskForm(x) : quickAdd(), goals: goalForm, tasks: x => x ? taskForm(x) : taskSeg === 'habits' ? habitForm() : taskForm(null, taskSeg === 'cal' ? calSel : undefined), buy: buyForm, money: x => x ? expenseForm(x) : ({ inc: incomeForm, debt: debtForm }[moneySeg] || expenseForm)(),
  food: () => foodSeg === 'prices' ? productForm() : foodSeg === 'trend' ? addPriceForm() : foodSeg === 'stores' ? storeForm() : addToListSheet() };

function applyTheme() {
  const th = THEMES.find(x => x[0] === S.theme) || THEMES[0];
  document.documentElement.dataset.theme = th[0];
  document.querySelector('meta[name=theme-color]').setAttribute('content', th[1]);
}
function applyStatic() {
  applyTheme();
  document.documentElement.lang = S.lang === 'en' ? 'en' : S.lang === 'ru' ? 'ru' : 'uz';
  document.querySelectorAll('[data-t]').forEach(el => el.textContent = t(el.dataset.t));
  const d = new Date();
  $('#todayLabel').textContent = `${WD_FULL[S.lang][(d.getDay() + 6) % 7]}, ${fmtDate(todayIso())}`;
}
function render() {
  applyStatic();
  if (!RENDER[tab]) tab = 'home';
  trackScreen();
  const v = $('#view'), was = fxBefore(v);
  v.innerHTML = RENDER[tab]();
  if (tab === 'food' && foodSeg === 'prices') filterPrices();
  fxAfter(v, was);
  document.querySelectorAll('#tabs button, #gear').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
  $('#fab').classList.toggle('hidden', tab === 'settings');
  $('#mic').classList.toggle('hidden', tab === 'settings'); $('#mic').title = t('vTitle'); $('#gear').title = t('tabSettings');
}
function setTab(x) {
  if (x === 'home' && tab !== 'home') { const d = new Date(); monthCursor = { y: d.getFullYear(), m: d.getMonth() }; allCats = false; }
  tab = x; scrollTo(0, 0); render(); }

/* ================= ЖЕСТ И КНОПКА «НАЗАД» ================= */
// Порядок: выпадающий список → окно → предыдущий экран → с главной приложение закрывается.
// trail — пройденные экраны; каждый встречается один раз, на главной путь обнуляется.
let trail = [], curScreen = 'home';
const screenId = () => tab + ({ tasks: ':' + taskSeg, food: ':' + foodSeg, money: ':' + moneySeg }[tab] || '');
function trackScreen() {
  const now = screenId();
  if (now !== curScreen) { trail = now === 'home' ? [] : [...trail.filter(x => x !== now && x !== curScreen), curScreen]; curScreen = now; }
  syncHistory();
}
const openSheets = () => document.querySelectorAll('#layer .backdrop');
const hasPopup = () => !!document.querySelector('.dd,.cal');
function goBack() {
  if (hasPopup()) { closePopups(); return true; }
  const sheets = openSheets();
  if (sheets.length) { sheets[sheets.length - 1].dismiss(); return true; }
  if (!trail.length) return false;
  curScreen = trail.pop();
  const [to, seg] = curScreen.split(':');
  if (to === 'tasks') { taskSeg = seg; localStorage.setItem(KEY + '.tasks', seg); }
  if (to === 'food') { foodSeg = seg; localStorage.setItem(KEY + '.food', seg); }
  if (to === 'money') { moneySeg = seg; localStorage.setItem(KEY + '.money', seg); }
  setTab(to); return true;
}
// На сайте «Назад» идёт по истории браузера: держим в ней столько записей, сколько шагов назад есть в приложении.
const backDepth = () => trail.length + openSheets().length + (hasPopup() ? 1 : 0);
const histDepth = () => (history.state && history.state.k) || 0;
let histTimer = 0, histMoving = false;
function syncHistory() {
  if (NATIVE) return;
  clearTimeout(histTimer);
  histTimer = setTimeout(() => {
    if (histMoving) return;
    const need = backDepth(); let have = histDepth();
    while (have < need) history.pushState({ k: ++have }, '');
    if (have > need) { histMoving = true; history.go(need - have); }
  });
}
function initBack() {
  if (NATIVE) {
    const App = window.Capacitor.Plugins && window.Capacitor.Plugins.App;
    if (App) App.addListener('backButton', () => { if (!goBack()) App.exitApp(); });
    return;
  }
  history.scrollRestoration = 'manual';
  addEventListener('popstate', () => {
    if (histMoving) histMoving = false;
    else while (backDepth() > histDepth() && goBack());
    syncHistory();
  });
  const mo = new MutationObserver(syncHistory);
  mo.observe($('#layer'), { childList: true }); mo.observe(document.body, { childList: true });
}
initBack();

$('#tabs').onclick = e => { const b = e.target.closest('button'); if (b) setTab(b.dataset.tab); };
$('#gear').onclick = () => setTab(tab === 'settings' ? 'home' : 'settings');
$('#mic').innerHTML = ICON.mic; $('#mic').onclick = voiceSheet;
$('#fab').onclick = () => FORM[tab] && FORM[tab]();

/* перетаскивание задач: удержать карточку ~0,4 с и вести вверх/вниз */
const drag = { timer: 0, card: null, startY: 0, curT: 0, x0: 0, y0: 0, justEnded: false };
function dragStart(card, y) {
  drag.card = card; drag.startY = y; drag.curT = 0;
  card.classList.add('dragging'); navigator.vibrate && navigator.vibrate(25);
}
function dragMove(y) {
  const c = drag.card; if (!c) return;
  const g = c.dataset.grp;
  const sib = dir => { let n = dir < 0 ? c.previousElementSibling : c.nextElementSibling; return n && n.dataset && n.dataset.grp === g ? n : null; };
  const shift = fn => { const before = c.getBoundingClientRect().top - drag.curT; fn(); const after = c.getBoundingClientRect().top - drag.curT; drag.startY += after - before; };
  const r = c.getBoundingClientRect(), mid = r.top + r.height / 2 - drag.curT + (y - drag.startY);
  const prev = sib(-1), next = sib(1);
  if (prev) { const pr = prev.getBoundingClientRect(); if (mid < pr.top + pr.height / 2) shift(() => c.parentNode.insertBefore(c, prev)); }
  if (next) { const nr = next.getBoundingClientRect(); if (mid > nr.top + nr.height / 2) shift(() => c.parentNode.insertBefore(c, next.nextSibling)); }
  drag.curT = y - drag.startY;
  c.style.transform = `translateY(${drag.curT}px)`;
  if (y < 90) scrollBy(0, -10); else if (y > innerHeight - 110) scrollBy(0, 10);
}
function dragEnd() {
  clearTimeout(drag.timer); drag.timer = 0;
  const c = drag.card; if (!c) return;
  drag.card = null; drag.justEnded = true; setTimeout(() => { drag.justEnded = false; }, 350);
  const ids = [...document.querySelectorAll(`#view [data-grp="${c.dataset.grp}"]`)].map(el => el.dataset.id);
  ids.forEach((id, i) => { const x = S.tasks.find(x => x.id === id); if (x) x[tab === 'goals' ? 'go' : 'ord'] = i; });
  persist(); render();
}
function pressStart(e, x, y) {
  if (tab !== 'tasks' && tab !== 'goals') return;
  const card = e.target.closest('[data-grp]');
  if (!card || e.target.closest('button')) return;
  drag.x0 = x; drag.y0 = y;
  clearTimeout(drag.timer);
  drag.timer = setTimeout(() => { drag.timer = 0; dragStart(card, drag.y0); }, 400);
}
function pressMove(e, x, y) {
  if (drag.card) { e.cancelable && e.preventDefault(); dragMove(y); return; }
  if (drag.timer && (Math.abs(x - drag.x0) > 8 || Math.abs(y - drag.y0) > 8)) { clearTimeout(drag.timer); drag.timer = 0; }
}
$('#view').addEventListener('touchstart', e => pressStart(e, e.touches[0].clientX, e.touches[0].clientY), { passive: true });
document.addEventListener('touchmove', e => pressMove(e, e.touches[0].clientX, e.touches[0].clientY), { passive: false });
document.addEventListener('touchend', dragEnd); document.addEventListener('touchcancel', dragEnd);
$('#view').addEventListener('mousedown', e => { if (e.button === 0) pressStart(e, e.clientX, e.clientY); });
document.addEventListener('mousemove', e => pressMove(e, e.clientX, e.clientY));
document.addEventListener('mouseup', dragEnd);
$('#view').addEventListener('contextmenu', e => { if (e.target.closest('[data-grp]')) e.preventDefault(); });

$('#view').addEventListener('click', async e => {
  if (drag.justEnded) return;
  if (tab === 'food') return foodClick(e);
  if (tab === 'money' && moneyClick(e)) return;
  if (tab === 'home' && homeClick(e)) return;
  if (tab === 'goals' && goalClick(e)) return;
  if (tab === 'tasks' && taskClick(e)) return;
  const card = e.target.closest('[data-id]');
  const item = card && S[COLL[tab]]?.find(i => i.id === card.dataset.id);
  if (e.target.closest('[data-edit]') && item) return FORM[tab](item);
  const addDay = e.target.closest('[data-addday]');
  if (addDay) return taskForm(null, addDay.dataset.addday);
  if (e.target.closest('[data-check]') && item) {
    if (tab === 'tasks' || tab === 'home') toggleTask(item);
    if (tab === 'buy') toggleBought(item);
    return;
  }
  const step = e.target.closest('[data-step]');
  if (step && item) {
    item.progress = Math.max(0, Math.min(100, (item.progress || 0) + +step.dataset.step));
    if (item.progress >= 100) { item.doneAt = todayIso(); celebrate(t('tGoalDone', item.title)); }
    persist(); render(); return;
  }
  const mn = e.target.closest('[data-month]');
  if (mn) { let { y, m } = monthCursor; m += +mn.dataset.month; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } monthCursor = { y, m }; render(); return; }

  // settings
  if (wallClick(e)) return;
  const tp = e.target.closest('[data-theme-pick]');
  if (tp) { S.theme = tp.dataset.themePick; persist(); render(); toast(t('themeChanged', THEMES.find(x => x[0] === S.theme)[4][S.lang])); return; }
  if (e.target.closest('#langPick')) {
    return dropdown(e.target.closest('#langPick'), LANGS.map(([v, l]) => ({ value: v, label: l })), S.lang, v => { S.lang = v; persist(); render(); toast(t('langChanged')); });
  }
  if (e.target.closest('#addPCat')) return pcatForm();
  const dpc = e.target.closest('[data-delpcat]');
  if (dpc) {
    const c = pcatById(dpc.closest('[data-pcat]').dataset.pcat);
    const used = S.products.filter(p => p.pc === c.id).length;
    const yes = await confirmBox({ title: t('confirmTitle'), msg: used ? t('pcatInUse', pcatName(c), used) : t('confirmDel', pcatName(c)), ok: t('del') });
    if (!yes) return;
    S.products.forEach(p => { if (p.pc === c.id) p.pc = 'other'; });
    S.pcats = S.pcats.filter(x => x.id !== c.id); if (pCat === c.id) pCat = 'all';
    persist(); render(); toast(t('tDeleted', pcatName(c))); return;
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
  if (e.target.closest('#rmAsk')) return askPerm();
  if (e.target.closest('#rmTest')) return testReminder();
  if (e.target.closest('#exportBtn')) return exportBackup();
  if (e.target.closest('#importBtn')) return $('#importFile').click();
  if (e.target.closest('#checkUpd')) return busyBtn(e.target.closest('#checkUpd'), t('checking'), () => checkUpdate(true));
});
$('#view').addEventListener('input', e => { if (e.target.id === 'pSearch') { pQuery = e.target.value; filterPrices(); } });
$('#view').addEventListener('change', async e => {
  if (e.target.id !== 'importFile' && e.target.id !== 'wallFile') return;
  const f = e.target.files[0], wall = e.target.id === 'wallFile'; if (!f) return;
  e.target.value = ''; if (wall) return wallSet(f);
  try {
    const j = JSON.parse(await f.text());
    if (j.app !== 'kundalik' || !j.data || !Array.isArray(j.data.tasks)) throw 0;
    const yes = await confirmBox({ title: t('importTitle'), msg: t('importAsk'), ok: t('continueBtn'), okClass: '' });
    if (!yes) return;
    await autoBackup(true);
    S = { ...freshState(), ...j.data }; normalize(); persist(); render(); toast(t('importOk')); famReset();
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

render(); initWall();

/* запуск напоминаний и копии */
famLoop(); setInterval(famLoop, 1000);
readPerm().then(() => { syncReminders(); if (tab === 'settings') render(); });
autoBackup();
let hiddenAt = 0;
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { hiddenAt = Date.now(); return; }
  // вернулись спустя 10 минут и ничего не заполняют: снова дашборд со свежими данными
  if (!$('#layer').children.length) { if (Date.now() - hiddenAt > 600000) setTab('home'); else if (tab === 'home') render(); }
  famLast = 0; famLoop();
  remindSig = null; readPerm().then(syncReminders); autoBackup();
});
if (LN) LN.addListener('localNotificationActionPerformed', a => { const x = a.notification?.extra?.tab; if (RENDER[x]) setTab(x); });
else {
  navigator.storage?.persist?.();
  let seen = Date.now();
  setInterval(() => { const now = Date.now(); reminders(seen).filter(r => r.at <= now).forEach(webNotify); seen = now; }, 10000);
}
