/* =========================================================
   Eman Restaurant — Samarkand
   Clean Vanilla JS Application (Instagram Bio-Link Ready)
   ========================================================= */

"use strict";

/**
 * ---------------------------------------------------------
 * CENTRAL CONFIGURATION — Edit these values in one place
 * ---------------------------------------------------------
 */
const APP_CONFIG = {
  brandName: "Eman Restaurant",
  botUsername: "eman_restaurant_bot", // <-- O'zingizning Telegram bot username'ingizni yozing (@ belgisiz)
  instagramHandle: "@eman_restaurant_samarkand",
  instagramUrl: "https://www.instagram.com/eman_restaurant_samarkand/", // <-- Restoran Instagram havolasi
  staffPin: "1234", // <-- Xodimlar paneli PIN kodi (o'zingizga moslab o'zgartiring)
  phoneDisplay: "+998 70 050 85 55",
  phoneTel: "+998700508555",
  addressUz: "Samarqand, Spitamen shoh ko‘chasi, 203",
  addressRu: "Самарканд, проспект Спитамена, 203",
  lat: 39.679723,
  lon: 66.904905,
  deliveryThreshold: 300000, // 300 000 UZS dan bepul yetkazish
  deliveryFee: 30000, // 300 000 UZS gacha yetkazish narxi
};

const STORAGE_KEYS = {
  unavailable: "eman_unavailable_v1",
  cart: "eman_cart_v1",
  lang: "eman_lang_v1",
  lastOrder: "eman_last_order_v1",
  orderType: "eman_order_type_v1",
  customer: "eman_customer_v1",
};

/**
 * ---------------------------------------------------------
 * CATEGORIES & MENU CATALOG (UZ / RU)
 * ---------------------------------------------------------
 */
const CATEGORIES = [
  { id: "all", uz: "Hammasi", ru: "Все" },
  { id: "national", uz: "Milliy taomlar", ru: "Национальные" },
  { id: "grill", uz: "Shashlik & Mangalda", ru: "Шашлык и мангал" },
  { id: "salads", uz: "Salatlar", ru: "Салаты" },
  { id: "bakery", uz: "Non", ru: "Хлеб" },
  { id: "drinks", uz: "Ichimliklar", ru: "Напитки" },
  { id: "desserts", uz: "Desertlar", ru: "Десерты" },
];

const MENU_ITEMS = [
  {
    id: "plov-samarqand",
    category: "national",
    price: 55000,
    weight: "400 g",
    badge: { uz: "Xit", ru: "Хит" },
    image: "image/dish-plov.jpg",
    name: {
      uz: "Samarqand oshi",
      ru: "Самаркандский плов",
    },
    desc: {
      uz: "Qatlamlab pishirilgan zig‘ir yog‘li osh: sariq sabzi, no‘xat, mol go‘shti, sarimsoq va bedana tuxumi bilan.",
      ru: "Фирменный слоёный плов на зигирном масле с жёлтой морковью, нутом, говядиной, чесноком и перепелиным яйцом.",
    },
  },
  {
    id: "jiz-beef",
    category: "national",
    price: 85000,
    weight: "380 g",
    badge: { uz: "Oshpaz tanlovi", ru: "Выбор шефа" },
    image: "image/dish-jiz.jpg",
    name: {
      uz: "Jiz (mol go‘shti)",
      ru: "Джиз из говядины",
    },
    desc: {
      uz: "Yumshoq qovurilgan mol go‘shti, oltinrang kartoshka, qizil piyoz halqalari va yangi ko‘katlar bilan.",
      ru: "Нежная томлёная и обжаренная говядина с хрустящим картофелем, красным луком и свежей зеленью.",
    },
  },
  {
    id: "qozon-kabob",
    category: "national",
    price: 92000,
    weight: "420 g",
    badge: null,
    image: "image/dish-qozon-kabob.jpg",
    name: {
      uz: "Qozon kabob",
      ru: "Казан кебаб",
    },
    desc: {
      uz: "Qozonda zira bilan qizartirib pishirilgan qo‘y go‘shti va butun qovurilgan kartoshka.",
      ru: "Ароматное мясо ягнёнка с зирой и целым обжаренным до золотистой корочки картофелем.",
    },
  },
  {
    id: "manti-classic",
    category: "national",
    price: 48000,
    weight: "5 dona",
    badge: null,
    image: "image/dish-manti.jpg",
    name: {
      uz: "Qo‘lbola manti",
      ru: "Манты ручной лепки",
    },
    desc: {
      uz: "Yupqa xamir, maydalangan shirador go‘sht va piyoz. Suzma va qora murch bilan tortiladi.",
      ru: "Тонкое тесто, сочная рубленая начинка из мяса и лука. Подаются с сузьмой и чёрным перцем.",
    },
  },
  {
    id: "shashlik-lamb",
    category: "grill",
    price: 34000,
    weight: "1 six",
    badge: { uz: "Mangalda", ru: "На углях" },
    image: "image/dish-shashlik-lamb.jpg",
    name: {
      uz: "Qo‘y go‘shti shashlik",
      ru: "Шашлык из баранины",
    },
    desc: {
      uz: "Maxsus marinaddagi qo‘y go‘shti, cho‘g‘da pishirilgan. Lavash va marinadlangan piyoz bilan.",
      ru: "Сочная баранина в фирменном маринаде на углях. Подаётся на лаваше с маринованным луком.",
    },
  },
  {
    id: "shashlik-lyulya",
    category: "grill",
    price: 28000,
    weight: "1 six",
    badge: { uz: "Xit", ru: "Хит" },
    image: "image/dish-lyulya.jpg",
    name: {
      uz: "Qiyma shashlik (Lyulya)",
      ru: "Люля-кебаб",
    },
    desc: {
      uz: "Shirador qiyma, ziravorlar, sumax, anor donachalari va yupqa lavash bilan issiq tortiladi.",
      ru: "Сочный рубленый кебаб с ароматными специями, сумахом, зёрнами граната и тонким лавашом.",
    },
  },
  {
    id: "salad-achichuk",
    category: "salads",
    price: 22000,
    weight: "250 g",
    badge: null,
    image: "image/dish-achichuk.jpg",
    name: {
      uz: "Achichuk (Samarqandcha)",
      ru: "Ачичук по-самаркандски",
    },
    desc: {
      uz: "Yupqa to‘g‘ralgan pishgan pomidor, shirin piyoz, rayhon va achchiq qalampir.",
      ru: "Тонко нарезанные спелые томаты, сладкий лук, свежий базилик и щепотка острого перца.",
    },
  },
  {
    id: "salad-caesar",
    category: "salads",
    price: 46000,
    weight: "290 g",
    badge: { uz: "Yangi", ru: "Новинка" },
    image: "image/dish-caesar.jpg",
    name: {
      uz: "Tsezar tovuqli salati",
      ru: "Цезарь с курицей",
    },
    desc: {
      uz: "Grilda pishirilgan tovuq filesi, roman salati, parmezan, qarsildoq kruton va maxsus sous.",
      ru: "Куриное филе на гриле, салат романо, пармезан, хрустящие гренки и сливочный соус.",
    },
  },
  {
    id: "patir-samarqand",
    category: "bakery",
    price: 14000,
    weight: "1 dona",
    badge: { uz: "Issiq tandir", ru: "Из тандыра" },
    image: "image/dish-patir.jpg",
    name: {
      uz: "Samarqand patir noni",
      ru: "Самаркандская патыр лепёшка",
    },
    desc: {
      uz: "Tandirda yangi yopilgan, yaltiroq, kunjut va sedana sepilgan an’anaviy patir.",
      ru: "Свежеиспечённая в тандыре румяная лепёшка с кунжутом и чёрным тмином.",
    },
  },
  {
    id: "drink-green-tea",
    category: "drinks",
    price: 18000,
    weight: "Choynak",
    badge: { uz: "An’anaviy", ru: "Классика" },
    image: "image/dish-tea.jpg",
    name: {
      uz: "Limonli ko‘k choy",
      ru: "Зелёный чай с лимоном",
    },
    desc: {
      uz: "Xushbo‘y ko‘k choy yangi limon bo‘lagi va yalpiz bargi bilan chinni choynakda.",
      ru: "Ароматный зелёный чай со свежим лимоном и мятой в фарфоровом чайнике.",
    },
  },
  {
    id: "dessert-medovik",
    category: "desserts",
    price: 38000,
    weight: "150 g",
    badge: { uz: "Uy shirinligi", ru: "Домашний" },
    image: "image/dish-medovik.jpg",
    name: {
      uz: "Medovik asal torti",
      ru: "Медовик",
    },
    desc: {
      uz: "Tabiiy asaldan tayyorlangan nozik qatlamli tort, mayin smetanali krem bilan.",
      ru: "Нежные коржи на натуральном мёде с лёгким сливочно-сметанным кремом.",
    },
  },
];

const REVIEWS = [
  {
    initials: "SA",
    name: "Sardor Alimov",
    date: { uz: "2 kun oldin", ru: "2 дня назад" },
    stars: 5,
    text: {
      uz: "Samarqand oshi va qiyma shashlik juda mazali! Spitamen ko‘chasiga yaqin yashaymiz, buyurtma 35 daqiqada issiq yetib keldi.",
      ru: "Самаркандский плов и люля-кебаб просто великолепны! Живём рядом со Спитамена, заказ привезли горячим за 35 минут.",
    },
  },
  {
    initials: "MK",
    name: "Malika Karimova",
    date: { uz: "1 hafta oldin", ru: "1 неделю назад" },
    stars: 5,
    text: {
      uz: "Oilaviy kechki ovqat uchun 300 000 so‘mdan oshirib buyurtma berdik — yetkazib berish bepul bo‘ldi. Operator darhol qo‘ng‘iroq qilib tasdiqladi.",
      ru: "Заказали семейный ужин на сумму свыше 300 000 сум — доставка вышла бесплатно. Оператор сразу перезвонил для подтверждения.",
    },
  },
  {
    initials: "JR",
    name: "Jamshid Rahimov",
    date: { uz: "2 hafta oldin", ru: "2 недели назад" },
    stars: 5,
    text: {
      uz: "Tandir somsa va patir noni doim yangi. Interyer shinam, xizmat ko‘rsatish esa juda samimiy.",
      ru: "Тандырная самса и патыр всегда свежие. Уютный интерьер и очень доброжелательное обслуживание.",
    },
  },
  {
    initials: "DN",
    name: "Dilnoza Nazarova",
    date: { uz: "3 hafta oldin", ru: "3 недели назад" },
    stars: 5,
    text: {
      uz: "Instagram havolasidan kirib bir zumda Telegram bot orqali buyurtma berdim. Jiz va limonli ko‘k choyga alohida rahmat!",
      ru: "Перешла по ссылке из Instagram и за минуту оформила заказ через Telegram-бот. Отдельное спасибо за джиз и чай с лимоном!",
    },
  },
];

/**
 * ---------------------------------------------------------
 * TRANSLATIONS (UZ default / RU optional)
 * ---------------------------------------------------------
 */
const I18N = {
  uz: {
    skipToMenu: "Menyuga o‘tish",
    brandSub: "Samarqand",
    navMenu: "Menyu",
    navBot: "Telegram Bot",
    navLocation: "Manzil",
    navReviews: "Sharhlar",
    cartBtn: "Savat",
    heroEyebrow: "Samarqand • Spitamen shoh ko‘chasi, 203",
    heroTitle: "Eman Restaurant — yangi ta’m, chin mehmondo‘stlik",
    heroSubtitle:
      "Samarqandning sara milliy va zamonaviy taomlari, issiq tandir somsalari va mangalda pishirilgan shashliklar. Tez yetkazib berish va qulay buyurtma.",
    heroCtaMenu: "Menyuni ko‘rish",
    heroCtaTg: "Telegram Bot",
    heroFactHours: "Har kuni: 09:00 – 23:00",
    heroFactDelivery: "300 000 so‘mdan bepul yetkazish",
    quickMenu: "Menyu",
    quickDelivery: "Yetkazib berish",
    quickMap: "Xarita",
    menuKicker: "Onlayn menyu",
    menuTitle: "Bugungi sara taomlar",
    searchPlaceholder: "Taom nomi yoki tarkibini qidiring...",
    availableOnly: "Faqat mavjud",
    emptyMenuTitle: "Taom topilmadi",
    emptyMenuDesc: "Qidiruv so‘zini o‘zgartiring yoki boshqa toifani tanlang.",
    resetFilters: "Filtrlarni tozalash",
    resultsCount: (n) => `${n} ta taom`,
    unavailableBadge: "Tugagan",
    addBtn: "+ Qo‘shish",
    currency: "so‘m",
    deliveryBadge: "Yetkazib berish shartlari",
    deliveryTitle: "300 000 so‘mdan boshlab — bepul yetkazib beramiz",
    deliveryDesc:
      "Samarqand shahri bo‘ylab issiq holda yetkazamiz. Buyurtma yuborilgach, operatorimiz +998 70 050 85 55 raqami orqali qo‘ng‘iroq qilib tasdiqlaydi.",
    tierLowLabel: "300 000 so‘mgacha",
    tierLowPrice: "30 000 so‘m",
    tierLowSub: "Standart yetkazib berish",
    tierFreeLabel: "300 000 so‘m va yuqori",
    tierFreePrice: "0 so‘m · Bepul",
    tierFreeSub: "Samarqand bo‘ylab bepul",
    confirmNoteText: "Barcha buyurtmalar qo‘lda telefon orqali tasdiqlanadi:",
    hubKicker: "Ijtimoiy tarmoqlar va bot",
    hubTitle: "Telegram Bot va Instagram",
    igCardTitle: "Instagram sahifamizga obuna bo‘ling",
    igCardDesc:
      "Yangi taomlar, aksiyalar, jonli videolar va kunning maxsus takliflarini birinchilardan bo‘lib ko‘ring.",
    igOpenBtn: "Instagram’da ochish",
    tgOrderTitle: "Buyurtma berish",
    tgOrderDesc: "Savatni to‘g‘ridan-to‘g‘ri Telegram bot orqali rasmiylashtiring.",
    tgStatusTitle: "Buyurtma holati",
    tgStatusDesc: "Oxirgi buyurtmangiz qaysi bosqichda ekanini botda tekshiring.",
    tgStatusWithCode: (code) => `Oxirgi buyurtma: ${code} — holatini botda tekshiring.`,
    tgInfoTitle: "Restoran haqida",
    tgInfoDesc: "Ish vaqti, manzil, stol band qilish va banket xizmatlari.",
    tgJobsTitle: "Ishga ariza / Rezyume",
    tgJobsDesc: "Oshpaz, ofitsiant, barista yoki kuryer bo‘lib jamoamizga qo‘shiling.",
    locKicker: "Bizning manzil",
    locTitle: "Bizni oson toping",
    locAddressLabel: "Manzil",
    locHoursLabel: "Ish vaqti",
    locHoursValue: "Har kuni, 09:00 – 23:00",
    locPhoneLabel: "Telefon va tasdiqlash",
    copyBtn: "Nusxalash",
    openYandexMaps: "Yandex Maps’da ochish",
    openYandexNav: "Yandex Navigator marshrut",
    openNavApp: "Navigator ilovasida",
    revKicker: "Mehmonlar fikri",
    revTitle: "Biz haqimizda sharhlar",
    revCount: "180+ mehmon sharhlari asosida",
    leaveReviewBtn: "Yandex Maps’da sharh qoldirish",
    footerAddress: "Samarqand, Spitamen shoh ko‘chasi, 203",
    footerHours: "Har kuni 09:00 – 23:00 • Tel: +998 70 050 85 55",
    staffPanelBtn: "Xodimlar paneli (PIN)",
    allRights: "Barcha huquqlar himoyalangan.",
    openCartLabel: "Savatni ko‘rish",
    cartTitle: "Sizning savatingiz",
    cartCount: (n) => `${n} dona taom`,
    cartEmptyTitle: "Savatingiz hozircha bo‘sh",
    cartEmptyDesc: "Menyudan yoqtirgan taomlaringizni tanlab qo‘shing.",
    cartGoMenu: "Menyuga o‘tish",
    typeDelivery: "Yetkazib berish",
    typePickup: "Olib ketish",
    progressNeed: (amt) => `Bepul yetkazish uchun yana ${amt} qo‘shing`,
    progressFree: "Tabriklaymiz! Yetkazib berish — BEPUL",
    progressPickup: "Olib ketish — 0 so‘m (Spitamen shoh ko‘chasi, 203)",
    removeItem: "O‘chirish",
    checkoutFormTitle: "Buyurtma ma’lumotlari",
    labelName: "Ismingiz",
    placeholderName: "Masalan: Aziz",
    labelPhone: "Telefon raqamingiz",
    labelAddress: "Yetkazish manzili / Mo‘ljal",
    placeholderAddress: "Ko‘cha, uy, kvartira, mo‘ljal",
    labelNote: "Izoh (ixtiyoriy)",
    placeholderNote: "Achchiqroq, qoshiq-vilka qo‘shing va h.k.",
    checkoutConfirmNote: "Buyurtmangiz operator tomonidan qo‘ng‘iroq orqali tasdiqlanadi:",
    clearCartBtn: "Savatni tozalash",
    subtotalLabel: "Taomlar (oraliq jami)",
    deliveryFeeLabel: "Yetkazib berish",
    freeWord: "Bepul (0 so‘m)",
    totalLabel: "Jami to‘lov",
    sendTgBtn: "Telegram Botga yuborish",
    copyOrderBtn: "Xabarni nusxalash",
    callNowBtn: "Qo‘ng‘iroq",
    orderModalTitle: "Buyurtma xabari tayyor",
    orderModalDesc:
      "Buyurtma matni nusxalandi. Telegram bot ochilganda xabarni joylashtirib yuboring yoki +998 70 050 85 55 raqamiga qo‘ng‘iroq qiling.",
    orderModalOpenTg: "Telegram botda ochish",
    staffTitle: "Xodimlar paneli",
    staffSub: "Taomlar mavjudligini boshqarish",
    pinHeading: "4 xonali PIN kodni kiriting",
    pinHint: "Faqat restoran xodimlari uchun. Demo PIN: 1234",
    pinError: "Noto‘g‘ri PIN kod. Qayta urinib ko‘ring.",
    pinClear: "Tozalash",
    statTotal: "Jami",
    statAvail: "Mavjud",
    statOut: "Tugagan",
    staffSearchPlaceholder: "Taomni qidirish...",
    markAllAvail: "Hammasini yoqish",
    staffNote:
      "Taomni “Tugagan” holatga o‘tkazsangiz, u menyuda xiralashadi, buyurtma qilish bloklanadi va savatdan avtomatik olib tashlanadi.",
    lockPanelBtn: "Panelni qulflash",
    statusAvailable: "Mavjud",
    statusOut: "Tugagan",
    toastAdded: (name) => `“${name}” savatga qo‘shildi`,
    toastUnavailable: (name) => `“${name}” hozirda tugagan`,
    toastRemovedFromCart: (name) => `“${name}” tugagani sababli savatdan olib tashlandi`,
    toastStaffSetOut: (name) => `“${name}” — Tugagan deb belgilandi`,
    toastStaffSetAvail: (name) => `“${name}” — yana mavjud`,
    toastAllAvailable: "Barcha taomlar mavjud holatga o‘tkazildi",
    toastUnlocked: "Xodimlar paneli ochildi",
    toastLocked: "Xodimlar paneli qulflandi",
    toastCopiedOrder: "Buyurtma xabari nusxalandi!",
    toastCopiedAddress: "Manzil nusxalandi!",
    toastCopyFailed: "Nusxalab bo‘lmadi — matnni qo‘lda belgilang.",
    toastCartCleared: "Savat tozalandi",
    toastEmptyCart: "Avval savatga taom qo‘shing",
  },
  ru: {
    skipToMenu: "Перейти к меню",
    brandSub: "Самарканд",
    navMenu: "Меню",
    navBot: "Telegram Бот",
    navLocation: "Адрес",
    navReviews: "Отзывы",
    cartBtn: "Корзина",
    heroEyebrow: "Самарканд • проспект Спитамена, 203",
    heroTitle: "Eman Restaurant — свежий вкус, тёплое гостеприимство",
    heroSubtitle:
      "Национальная и современная кухня Самарканда, горячая тандырная самса и сочный шашлык на углях. Быстрая доставка и удобный заказ.",
    heroCtaMenu: "Открыть меню",
    heroCtaTg: "Telegram Бот",
    heroFactHours: "Ежедневно: 09:00 – 23:00",
    heroFactDelivery: "От 300 000 сум — бесплатно",
    quickMenu: "Меню",
    quickDelivery: "Доставка",
    quickMap: "Карта",
    menuKicker: "Онлайн-меню",
    menuTitle: "Сегодняшние блюда",
    searchPlaceholder: "Поиск по названию или составу...",
    availableOnly: "Только в наличии",
    emptyMenuTitle: "Блюда не найдены",
    emptyMenuDesc: "Попробуйте изменить запрос или выбрать другую категорию.",
    resetFilters: "Сбросить фильтры",
    resultsCount: (n) => `${n} блюд`,
    unavailableBadge: "Нет в наличии",
    addBtn: "+ В корзину",
    currency: "сум",
    deliveryBadge: "Условия доставки",
    deliveryTitle: "От 300 000 сум — доставляем бесплатно",
    deliveryDesc:
      "Доставляем горячими по Самарканду. После отправки заказа оператор перезвонит по номеру +998 70 050 85 55 для подтверждения.",
    tierLowLabel: "До 300 000 сум",
    tierLowPrice: "30 000 сум",
    tierLowSub: "Стандартная доставка",
    tierFreeLabel: "От 300 000 сум и выше",
    tierFreePrice: "0 сум · Бесплатно",
    tierFreeSub: "Бесплатно по Самарканду",
    confirmNoteText: "Все заказы подтверждаются оператором по телефону:",
    hubKicker: "Соцсети и бот",
    hubTitle: "Telegram Бот и Instagram",
    igCardTitle: "Подписывайтесь на наш Instagram",
    igCardDesc:
      "Новые блюда, акции, живые видео и специальные предложения дня — узнавайте первыми.",
    igOpenBtn: "Открыть в Instagram",
    tgOrderTitle: "Сделать заказ",
    tgOrderDesc: "Оформите корзину напрямую через Telegram-бот.",
    tgStatusTitle: "Статус заказа",
    tgStatusDesc: "Проверьте текущий статус последнего заказа в боте.",
    tgStatusWithCode: (code) => `Последний заказ: ${code} — проверьте статус в боте.`,
    tgInfoTitle: "О ресторане",
    tgInfoDesc: "График работы, адрес, бронь столов и банкеты.",
    tgJobsTitle: "Вакансии / Резюме",
    tgJobsDesc: "Присоединяйтесь к команде: повар, официант, бариста, курьер.",
    locKicker: "Наш адрес",
    locTitle: "Как нас найти",
    locAddressLabel: "Адрес",
    locHoursLabel: "Часы работы",
    locHoursValue: "Ежедневно, 09:00 – 23:00",
    locPhoneLabel: "Телефон и подтверждение",
    copyBtn: "Копировать",
    openYandexMaps: "Открыть в Яндекс Картах",
    openYandexNav: "Маршрут в Навигаторе",
    openNavApp: "В приложении Навигатор",
    revKicker: "Мнения гостей",
    revTitle: "Отзывы о нас",
    revCount: "На основе 180+ отзывов гостей",
    leaveReviewBtn: "Оставить отзыв в Яндекс Картах",
    footerAddress: "Самарканд, проспект Спитамена, 203",
    footerHours: "Ежедневно 09:00 – 23:00 • Тел: +998 70 050 85 55",
    staffPanelBtn: "Панель персонала (PIN)",
    allRights: "Все права защищены.",
    openCartLabel: "Открыть корзину",
    cartTitle: "Ваша корзина",
    cartCount: (n) => `${n} поз.`,
    cartEmptyTitle: "Ваша корзина пока пуста",
    cartEmptyDesc: "Выберите понравившиеся блюда из меню.",
    cartGoMenu: "Перейти к меню",
    typeDelivery: "Доставка",
    typePickup: "Самовывоз",
    progressNeed: (amt) => `Добавьте ещё ${amt} для бесплатной доставки`,
    progressFree: "Поздравляем! Доставка — БЕСПЛАТНО",
    progressPickup: "Самовывоз — 0 сум (пр. Спитамена, 203)",
    removeItem: "Удалить",
    checkoutFormTitle: "Данные для заказа",
    labelName: "Ваше имя",
    placeholderName: "Например: Азиз",
    labelPhone: "Номер телефона",
    labelAddress: "Адрес доставки / Ориентир",
    placeholderAddress: "Улица, дом, квартира, ориентир",
    labelNote: "Комментарий (необязательно)",
    placeholderNote: "Поострее, приборы и т. д.",
    checkoutConfirmNote: "Заказ подтверждается оператором по телефону:",
    clearCartBtn: "Очистить корзину",
    subtotalLabel: "Блюда (подытог)",
    deliveryFeeLabel: "Доставка",
    freeWord: "Бесплатно (0 сум)",
    totalLabel: "Итого к оплате",
    sendTgBtn: "Отправить в Telegram Бот",
    copyOrderBtn: "Скопировать текст",
    callNowBtn: "Позвонить",
    orderModalTitle: "Текст заказа готов",
    orderModalDesc:
      "Текст заказа скопирован. Вставьте и отправьте его в Telegram-боте или позвоните по номеру +998 70 050 85 55.",
    orderModalOpenTg: "Открыть Telegram-бот",
    staffTitle: "Панель персонала",
    staffSub: "Управление наличием блюд",
    pinHeading: "Введите 4-значный PIN-код",
    pinHint: "Только для сотрудников ресторана. Демо PIN: 1234",
    pinError: "Неверный PIN-код. Попробуйте снова.",
    pinClear: "Очистить",
    statTotal: "Всего",
    statAvail: "В наличии",
    statOut: "Закончилось",
    staffSearchPlaceholder: "Поиск блюда...",
    markAllAvail: "Включить всё",
    staffNote:
      "Если отметить блюдо как «Нет в наличии», оно затемнится в меню, кнопка заказа отключится, и оно автоматически удалится из корзины.",
    lockPanelBtn: "Заблокировать панель",
    statusAvailable: "В наличии",
    statusOut: "Нет в наличии",
    toastAdded: (name) => `«${name}» добавлено в корзину`,
    toastUnavailable: (name) => `«${name}» сейчас нет в наличии`,
    toastRemovedFromCart: (name) => `«${name}» удалено из корзины (нет в наличии)`,
    toastStaffSetOut: (name) => `«${name}» — отмечено как закончилось`,
    toastStaffSetAvail: (name) => `«${name}» — снова в наличии`,
    toastAllAvailable: "Все блюда снова отмечены в наличии",
    toastUnlocked: "Панель персонала открыта",
    toastLocked: "Панель персонала заблокирована",
    toastCopiedOrder: "Текст заказа скопирован!",
    toastCopiedAddress: "Адрес скопирован!",
    toastCopyFailed: "Не удалось скопировать — выделите текст вручную.",
    toastCartCleared: "Корзина очищена",
    toastEmptyCart: "Сначала добавьте блюда в корзину",
  },
};

/**
 * ---------------------------------------------------------
 * STATE
 * ---------------------------------------------------------
 */
const state = {
  lang: loadJSON(STORAGE_KEYS.lang, "uz"),
  activeCategory: "all",
  searchQuery: "",
  availableOnly: false,
  unavailableIds: new Set(loadJSON(STORAGE_KEYS.unavailable, [])),
  cart: loadJSON(STORAGE_KEYS.cart, {}),
  orderType: loadJSON(STORAGE_KEYS.orderType, "delivery"),
  lastOrder: loadJSON(STORAGE_KEYS.lastOrder, null),
  staffUnlocked: false,
  pinBuffer: "",
  staffSearch: "",
  lastPreparedOrderText: "",
  lastPreparedOrderCode: "",
};

// Ensure lang is valid
if (state.lang !== "uz" && state.lang !== "ru") {
  state.lang = "uz";
}

// Sanitize cart against unavailable items on startup
pruneUnavailableFromCart(false);

/**
 * ---------------------------------------------------------
 * HELPERS
 * ---------------------------------------------------------
 */
function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private mode failures
  }
}

function t(key, ...args) {
  const dict = I18N[state.lang] || I18N.uz;
  const val = dict[key];
  return typeof val === "function" ? val(...args) : val ?? key;
}

function formatPrice(num) {
  const formatted = Math.round(num)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return `${formatted} ${t("currency")}`;
}

function formatPriceShort(num) {
  return Math.round(num)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isUnavailable(id) {
  return state.unavailableIds.has(id);
}

function getDishById(id) {
  return MENU_ITEMS.find((d) => d.id === id) || null;
}

function getCartMetrics() {
  let itemCount = 0;
  let subtotal = 0;

  for (const [id, qty] of Object.entries(state.cart)) {
    const dish = getDishById(id);
    if (!dish || isUnavailable(id) || qty <= 0) continue;
    itemCount += qty;
    subtotal += dish.price * qty;
  }

  let deliveryFee = 0;
  if (state.orderType === "delivery" && subtotal > 0) {
    deliveryFee = subtotal >= APP_CONFIG.deliveryThreshold ? 0 : APP_CONFIG.deliveryFee;
  }

  const total = subtotal + deliveryFee;
  const remainingForFree = Math.max(0, APP_CONFIG.deliveryThreshold - subtotal);
  const progressPct = Math.min(100, (subtotal / APP_CONFIG.deliveryThreshold) * 100);

  return { itemCount, subtotal, deliveryFee, total, remainingForFree, progressPct };
}

function pruneUnavailableFromCart(showAlert = true) {
  const removedNames = [];
  let changed = false;

  for (const id of Object.keys(state.cart)) {
    const dish = getDishById(id);
    if (!dish || isUnavailable(id) || state.cart[id] <= 0) {
      if (dish && isUnavailable(id) && state.cart[id] > 0) {
        removedNames.push(dish.name[state.lang]);
      }
      delete state.cart[id];
      changed = true;
    }
  }

  if (changed) {
    saveJSON(STORAGE_KEYS.cart, state.cart);
  }

  if (showAlert && removedNames.length > 0) {
    removedNames.forEach((name) => showToast(t("toastRemovedFromCart", name), "warn"));
  }
}

function buildTgBotUrl(startPayload) {
  const cleanUser = APP_CONFIG.botUsername.replace(/^@/, "").trim();
  const base = `https://t.me/${cleanUser}`;
  if (!startPayload) return base;
  // Telegram start parameter supports [A-Za-z0-9_-] up to 64 chars
  const safe = String(startPayload).replace(/[^A-Za-z0-9_-]/g, "").slice(0, 64);
  return safe ? `${base}?start=${safe}` : base;
}

function showToast(message, variant = "default") {
  const stack = document.getElementById("toastStack");
  if (!stack) return;

  const toast = document.createElement("div");
  toast.className = `toast${variant === "warn" ? " toast--warn" : variant === "ok" ? " toast--ok" : ""}`;
  toast.textContent = message;
  stack.appendChild(toast);

  // Keep stack compact on small screens
  while (stack.children.length > 3) {
    stack.firstElementChild.remove();
  }

  window.setTimeout(() => {
    toast.classList.add("is-leaving");
    window.setTimeout(() => toast.remove(), 220);
  }, 2900);
}

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below for Instagram in-app browser
    }
  }

  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, text.length);
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}

/**
 * ---------------------------------------------------------
 * DOM REFERENCES
 * ---------------------------------------------------------
 */
const els = {
  langBtns: document.querySelectorAll(".lang-btn"),
  categoryTabs: document.getElementById("categoryTabs"),
  menuSearch: document.getElementById("menuSearch"),
  clearSearchBtn: document.getElementById("clearSearchBtn"),
  availableOnlyBtn: document.getElementById("availableOnlyBtn"),
  dishGrid: document.getElementById("dishGrid"),
  menuEmptyState: document.getElementById("menuEmptyState"),
  menuResultCount: document.getElementById("menuResultCount"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),

  // Header & sticky cart
  openCartBtn: document.getElementById("openCartBtn"),
  headerCartBadge: document.getElementById("headerCartBadge"),
  stickyCartBar: document.getElementById("stickyCartBar"),
  stickyCartBtn: document.getElementById("stickyCartBtn"),
  stickyCartCount: document.getElementById("stickyCartCount"),
  stickyCartDeliveryHint: document.getElementById("stickyCartDeliveryHint"),
  stickyCartTotal: document.getElementById("stickyCartTotal"),

  // Cart drawer
  cartOverlay: document.getElementById("cartOverlay"),
  cartDrawer: document.getElementById("cartDrawer"),
  closeCartBtn: document.getElementById("closeCartBtn"),
  cartDrawerCount: document.getElementById("cartDrawerCount"),
  cartEmptyState: document.getElementById("cartEmptyState"),
  cartGoMenuBtn: document.getElementById("cartGoMenuBtn"),
  cartFilledContent: document.getElementById("cartFilledContent"),
  cartDrawerFooter: document.getElementById("cartDrawerFooter"),
  cartItemsList: document.getElementById("cartItemsList"),
  orderTypeBtns: document.querySelectorAll("[data-order-type]"),
  deliveryProgressBox: document.getElementById("deliveryProgressBox"),
  deliveryProgressText: document.getElementById("deliveryProgressText"),
  deliveryProgressFill: document.getElementById("deliveryProgressFill"),
  addressFieldWrap: document.getElementById("addressFieldWrap"),
  customerName: document.getElementById("customerName"),
  customerPhone: document.getElementById("customerPhone"),
  customerAddress: document.getElementById("customerAddress"),
  customerNote: document.getElementById("customerNote"),
  summarySubtotal: document.getElementById("summarySubtotal"),
  summaryDelivery: document.getElementById("summaryDelivery"),
  summaryTotal: document.getElementById("summaryTotal"),
  sendTelegramOrderBtn: document.getElementById("sendTelegramOrderBtn"),
  copyOrderBtn: document.getElementById("copyOrderBtn"),
  clearCartBtn: document.getElementById("clearCartBtn"),

  // Order modal
  orderModalOverlay: document.getElementById("orderModalOverlay"),
  orderModal: document.getElementById("orderModal"),
  closeOrderModalBtn: document.getElementById("closeOrderModalBtn"),
  orderModalCode: document.getElementById("orderModalCode"),
  orderPreviewText: document.getElementById("orderPreviewText"),
  orderModalTgLink: document.getElementById("orderModalTgLink"),
  orderModalCopyBtn: document.getElementById("orderModalCopyBtn"),

  // Staff drawer
  openStaffBtn: document.getElementById("openStaffBtn"),
  footerStaffBtn: document.getElementById("footerStaffBtn"),
  staffOverlay: document.getElementById("staffOverlay"),
  staffDrawer: document.getElementById("staffDrawer"),
  closeStaffBtn: document.getElementById("closeStaffBtn"),
  staffPinView: document.getElementById("staffPinView"),
  staffManageView: document.getElementById("staffManageView"),
  staffDrawerFooter: document.getElementById("staffDrawerFooter"),
  pinDots: document.getElementById("pinDots"),
  pinError: document.getElementById("pinError"),
  pinKeypad: document.getElementById("pinKeypad"),
  staffStatTotal: document.getElementById("staffStatTotal"),
  staffStatAvail: document.getElementById("staffStatAvail"),
  staffStatOut: document.getElementById("staffStatOut"),
  staffSearch: document.getElementById("staffSearch"),
  markAllAvailableBtn: document.getElementById("markAllAvailableBtn"),
  staffDishList: document.getElementById("staffDishList"),
  lockStaffBtn: document.getElementById("lockStaffBtn"),

  // Social & Location
  heroTelegramBtn: document.getElementById("heroTelegramBtn"),
  quickInstagramLink: document.getElementById("quickInstagramLink"),
  instagramProfileBtn: document.getElementById("instagramProfileBtn"),
  igHandleLabel: document.getElementById("igHandleLabel"),
  tgActionOrder: document.getElementById("tgActionOrder"),
  tgActionStatus: document.getElementById("tgActionStatus"),
  tgStatusDesc: document.getElementById("tgStatusDesc"),
  tgActionInfo: document.getElementById("tgActionInfo"),
  tgActionJobs: document.getElementById("tgActionJobs"),
  addressText: document.getElementById("addressText"),
  copyAddressBtn: document.getElementById("copyAddressBtn"),
  yandexMapsLink: document.getElementById("yandexMapsLink"),
  yandexNavigatorLink: document.getElementById("yandexNavigatorLink"),
  reviewsGrid: document.getElementById("reviewsGrid"),
  currentYear: document.getElementById("currentYear"),
};

/**
 * ---------------------------------------------------------
 * INITIALIZATION
 * ---------------------------------------------------------
 */
function init() {
  if (els.currentYear) {
    els.currentYear.textContent = String(new Date().getFullYear());
  }

  // Restore customer info convenience
  const savedCustomer = loadJSON(STORAGE_KEYS.customer, {});
  if (savedCustomer.name) els.customerName.value = savedCustomer.name;
  if (savedCustomer.phone) els.customerPhone.value = savedCustomer.phone;
  if (savedCustomer.address) els.customerAddress.value = savedCustomer.address;

  wireStaticLinks();
  bindEvents();
  applyLanguage();
}

function wireStaticLinks() {
  // Instagram links
  if (els.quickInstagramLink) els.quickInstagramLink.href = APP_CONFIG.instagramUrl;
  if (els.instagramProfileBtn) els.instagramProfileBtn.href = APP_CONFIG.instagramUrl;
  if (els.igHandleLabel) els.igHandleLabel.textContent = APP_CONFIG.instagramHandle;

  // Telegram Bot Hub links
  if (els.heroTelegramBtn) els.heroTelegramBtn.href = buildTgBotUrl("menu");
  if (els.tgActionOrder) els.tgActionOrder.href = buildTgBotUrl("order");
  if (els.tgActionInfo) els.tgActionInfo.href = buildTgBotUrl("info");
  if (els.tgActionJobs) els.tgActionJobs.href = buildTgBotUrl("jobs");
  updateStatusCardLink();

  // Yandex Maps & Navigator
  const mapsUrl = `https://yandex.uz/maps/?pt=${APP_CONFIG.lon},${APP_CONFIG.lat}&z=16&l=map`;
  const navUrl = `https://yandex.uz/maps/?rtext=~${APP_CONFIG.lat},${APP_CONFIG.lon}&rtt=auto`;
  if (els.yandexMapsLink) els.yandexMapsLink.href = mapsUrl;
  if (els.yandexNavigatorLink) els.yandexNavigatorLink.href = navUrl;
}

function updateStatusCardLink() {
  if (!els.tgActionStatus) return;
  const code = state.lastOrder?.code;
  const payload = code ? `status_${code.replace(/[^A-Za-z0-9]/g, "")}` : "status";
  els.tgActionStatus.href = buildTgBotUrl(payload);
  if (els.tgStatusDesc) {
    els.tgStatusDesc.textContent = code ? t("tgStatusWithCode", code) : t("tgStatusDesc");
  }
}

/**
 * ---------------------------------------------------------
 * LANGUAGE / I18N
 * ---------------------------------------------------------
 */
function applyLanguage() {
  document.documentElement.lang = state.lang;

  // Text content translations
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = t(key);
    if (typeof val === "string") el.textContent = val;
  });

  // Placeholder translations
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    const val = t(key);
    if (typeof val === "string") el.setAttribute("placeholder", val);
  });

  // Address text
  if (els.addressText) {
    els.addressText.textContent = state.lang === "ru" ? APP_CONFIG.addressRu : APP_CONFIG.addressUz;
  }

  // Active lang button
  els.langBtns.forEach((btn) => {
    const active = btn.dataset.lang === state.lang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  updateStatusCardLink();
  renderCategories();
  renderMenu();
  renderReviews();
  renderCart();
  if (state.staffUnlocked) renderStaffList();
}

/**
 * ---------------------------------------------------------
 * RENDER: CATEGORIES & MENU
 * ---------------------------------------------------------
 */
function renderCategories() {
  const html = CATEGORIES.map((cat) => {
    const count =
      cat.id === "all"
        ? MENU_ITEMS.length
        : MENU_ITEMS.filter((item) => item.category === cat.id).length;
    const isActive = state.activeCategory === cat.id;
    return `
      <button
        type="button"
        role="tab"
        aria-selected="${isActive}"
        class="cat-tab${isActive ? " is-active" : ""}"
        data-category="${cat.id}"
      >
        <span>${escapeHtml(cat[state.lang])}</span>
        <span class="cat-count">${count}</span>
      </button>
    `;
  }).join("");

  els.categoryTabs.innerHTML = html;
}

function getFilteredMenu() {
  const q = state.searchQuery.trim().toLowerCase();

  return MENU_ITEMS.filter((item) => {
    if (state.activeCategory !== "all" && item.category !== state.activeCategory) {
      return false;
    }
    if (state.availableOnly && isUnavailable(item.id)) {
      return false;
    }
    if (q) {
      const hay = [
        item.name.uz,
        item.name.ru,
        item.desc.uz,
        item.desc.ru,
        item.weight || "",
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    }
    return true;
  });
}

function renderMenu() {
  const items = getFilteredMenu();
  els.menuResultCount.textContent = t("resultsCount", items.length);

  if (items.length === 0) {
    els.dishGrid.innerHTML = "";
    els.menuEmptyState.hidden = false;
    return;
  }

  els.menuEmptyState.hidden = true;

  els.dishGrid.innerHTML = items
    .map((item) => {
      const unavailable = isUnavailable(item.id);
      const qty = unavailable ? 0 : state.cart[item.id] || 0;
      const name = escapeHtml(item.name[state.lang]);
      const desc = escapeHtml(item.desc[state.lang]);
      const badgeHtml = item.badge
        ? `<span class="badge badge--tag">${escapeHtml(item.badge[state.lang])}</span>`
        : `<span></span>`;
      const weightHtml = item.weight
        ? `<span class="badge badge--weight">${escapeHtml(item.weight)}</span>`
        : "";

      const actionHtml = unavailable
        ? `<button type="button" class="add-btn" disabled aria-disabled="true">${escapeHtml(t("unavailableBadge"))}</button>`
        : qty > 0
          ? `<div class="qty-stepper" data-id="${item.id}" aria-label="${name}">
               <button type="button" data-action="dec" data-id="${item.id}" aria-label="−">−</button>
               <span>${qty}</span>
               <button type="button" data-action="inc" data-id="${item.id}" aria-label="+">+</button>
             </div>`
          : `<button type="button" class="add-btn" data-action="add" data-id="${item.id}">${escapeHtml(t("addBtn"))}</button>`;

      return `
        <article class="dish-card${unavailable ? " is-unavailable" : ""}" role="listitem" data-dish-id="${item.id}">
          <div class="dish-media">
            <img
              src="${escapeHtml(item.image)}"
              alt="${name}"
              class="dish-img"
              loading="lazy"
              decoding="async"
            />
            <div class="dish-badges">
              ${badgeHtml}
              ${weightHtml}
            </div>
            ${
              unavailable
                ? `<div class="unavailable-overlay">
                     <span class="badge badge--out">${escapeHtml(t("unavailableBadge"))}</span>
                   </div>`
                : ""
            }
          </div>

          <div class="dish-body">
            <div class="dish-title-row">
              <h3 class="dish-name">${name}</h3>
            </div>
            <p class="dish-desc">${desc}</p>
            <div class="dish-foot">
              <div class="dish-price-wrap">
                <strong class="dish-price">${formatPrice(item.price)}</strong>
                ${item.weight ? `<span class="dish-price-note">${escapeHtml(item.weight)}</span>` : ""}
              </div>
              ${actionHtml}
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

/**
 * ---------------------------------------------------------
 * RENDER: REVIEWS
 * ---------------------------------------------------------
 */
function renderReviews() {
  els.reviewsGrid.innerHTML = REVIEWS.map((rev) => {
    const stars = "★".repeat(rev.stars);
    return `
      <article class="review-card">
        <div class="review-top">
          <div class="review-author">
            <span class="review-avatar" aria-hidden="true">${escapeHtml(rev.initials)}</span>
            <div>
              <strong>${escapeHtml(rev.name)}</strong>
              <span>${escapeHtml(rev.date[state.lang])}</span>
            </div>
          </div>
          <span class="review-stars" aria-label="${rev.stars}/5">${stars}</span>
        </div>
        <p class="review-text">${escapeHtml(rev.text[state.lang])}</p>
      </article>
    `;
  }).join("");
}

/**
 * ---------------------------------------------------------
 * CART LOGIC & RENDER
 * ---------------------------------------------------------
 */
function updateCartQty(dishId, delta) {
  const dish = getDishById(dishId);
  if (!dish) return;

  if (delta > 0 && isUnavailable(dishId)) {
    showToast(t("toastUnavailable", dish.name[state.lang]), "warn");
    return;
  }

  const current = state.cart[dishId] || 0;
  const next = current + delta;

  if (next <= 0) {
    delete state.cart[dishId];
  } else {
    state.cart[dishId] = next;
    if (current === 0 && delta > 0) {
      showToast(t("toastAdded", dish.name[state.lang]), "ok");
    }
  }

  saveJSON(STORAGE_KEYS.cart, state.cart);
  renderMenu();
  renderCart();
}

function removeFromCart(dishId) {
  if (!(dishId in state.cart)) return;
  delete state.cart[dishId];
  saveJSON(STORAGE_KEYS.cart, state.cart);
  renderMenu();
  renderCart();
}

function renderCart() {
  const { itemCount, subtotal, deliveryFee, total, remainingForFree, progressPct } =
    getCartMetrics();

  // Header badge
  els.headerCartBadge.hidden = itemCount === 0;
  els.headerCartBadge.textContent = String(itemCount);

  // Sticky bottom bar
  const showSticky = itemCount > 0;
  els.stickyCartBar.hidden = !showSticky;
  document.body.classList.toggle("has-sticky-cart", showSticky);

  if (showSticky) {
    els.stickyCartCount.textContent = String(itemCount);
    els.stickyCartTotal.textContent = formatPrice(total);
    if (state.orderType === "pickup") {
      els.stickyCartDeliveryHint.textContent = t("typePickup");
    } else if (deliveryFee === 0) {
      els.stickyCartDeliveryHint.textContent = t("freeWord");
    } else {
      els.stickyCartDeliveryHint.textContent = `+${formatPriceShort(remainingForFree)} → 0`;
    }
  }

  // Drawer subtitle
  els.cartDrawerCount.textContent = itemCount > 0 ? t("cartCount", itemCount) : "";

  // Toggle empty vs filled
  const isEmpty = itemCount === 0;
  els.cartEmptyState.hidden = !isEmpty;
  els.cartFilledContent.hidden = isEmpty;
  els.cartDrawerFooter.hidden = isEmpty;

  if (isEmpty) return;

  // Order type segmented control
  els.orderTypeBtns.forEach((btn) => {
    const active = btn.dataset.orderType === state.orderType;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  els.addressFieldWrap.hidden = state.orderType === "pickup";

  // Delivery progress bar
  const isFree = state.orderType === "pickup" || deliveryFee === 0;
  els.deliveryProgressBox.classList.toggle("is-free", isFree);
  els.deliveryProgressFill.style.width = `${state.orderType === "pickup" ? 100 : progressPct}%`;

  if (state.orderType === "pickup") {
    els.deliveryProgressText.textContent = t("progressPickup");
  } else if (deliveryFee === 0) {
    els.deliveryProgressText.textContent = t("progressFree");
  } else {
    els.deliveryProgressText.textContent = t("progressNeed", formatPrice(remainingForFree));
  }

  // Cart item list
  const entries = Object.entries(state.cart).filter(([id, qty]) => {
    return getDishById(id) && !isUnavailable(id) && qty > 0;
  });

  els.cartItemsList.innerHTML = entries
    .map(([id, qty]) => {
      const dish = getDishById(id);
      const name = escapeHtml(dish.name[state.lang]);
      const lineTotal = dish.price * qty;
      return `
        <li class="cart-item">
          <img src="${escapeHtml(dish.image)}" alt="${name}" class="cart-item-img" />
          <div class="cart-item-info">
            <strong class="cart-item-name">${name}</strong>
            <span class="cart-item-price">${formatPrice(lineTotal)}</span>
          </div>
          <div class="cart-item-actions">
            <div class="qty-stepper qty-stepper--sm">
              <button type="button" data-cart-action="dec" data-id="${id}" aria-label="−">−</button>
              <span>${qty}</span>
              <button type="button" data-cart-action="inc" data-id="${id}" aria-label="+">+</button>
            </div>
            <button type="button" class="cart-remove-btn" data-cart-action="remove" data-id="${id}">
              ${escapeHtml(t("removeItem"))}
            </button>
          </div>
        </li>
      `;
    })
    .join("");

  // Explicit Subtotal / Delivery Fee / Total rows
  els.summarySubtotal.textContent = formatPrice(subtotal);
  els.summaryDelivery.textContent =
    deliveryFee === 0 ? t("freeWord") : formatPrice(deliveryFee);
  els.summaryDelivery.classList.toggle("is-free", deliveryFee === 0);
  els.summaryTotal.textContent = formatPrice(total);
}

/**
 * ---------------------------------------------------------
 * CHECKOUT & ORDER MESSAGE FORMATTING
 * ---------------------------------------------------------
 */
function generateOrderCode() {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `EMAN-${num}`;
}

function saveCustomerFields() {
  saveJSON(STORAGE_KEYS.customer, {
    name: els.customerName.value.trim(),
    phone: els.customerPhone.value.trim(),
    address: els.customerAddress.value.trim(),
  });
}

function buildOrderMessage(orderCode) {
  const { subtotal, deliveryFee, total } = getCartMetrics();
  const isRu = state.lang === "ru";
  const name = els.customerName.value.trim();
  const phone = els.customerPhone.value.trim();
  const address = els.customerAddress.value.trim();
  const note = els.customerNote.value.trim();
  const now = new Date();
  const timeStr = now.toLocaleString(isRu ? "ru-RU" : "uz-UZ", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const lines = [];
  lines.push(isRu ? `🍽 Новый заказ — Eman Restaurant` : `🍽 Yangi buyurtma — Eman Restaurant`);
  lines.push(isRu ? `🔖 Код: #${orderCode}` : `🔖 Kod: #${orderCode}`);
  lines.push(isRu ? `🕒 Время: ${timeStr}` : `🕒 Vaqt: ${timeStr}`);
  lines.push(
    isRu
      ? `📦 Способ: ${state.orderType === "pickup" ? "Самовывоз" : "Доставка"}`
      : `📦 Turi: ${state.orderType === "pickup" ? "Olib ketish" : "Yetkazib berish"}`
  );
  lines.push("");
  lines.push(isRu ? "📋 Состав заказа:" : "📋 Buyurtma tarkibi:");

  for (const [id, qty] of Object.entries(state.cart)) {
    const dish = getDishById(id);
    if (!dish || isUnavailable(id) || qty <= 0) continue;
    lines.push(
      `• ${dish.name[state.lang]} × ${qty} = ${formatPrice(dish.price * qty)}`
    );
  }

  lines.push("");
  lines.push(
    `${isRu ? "Подытог" : "Taomlar (oraliq jami)"}: ${formatPrice(subtotal)}`
  );
  lines.push(
    `${isRu ? "Доставка" : "Yetkazib berish"}: ${
      deliveryFee === 0 ? t("freeWord") : formatPrice(deliveryFee)
    }`
  );
  lines.push(`${isRu ? "ИТОГО" : "JAMI TO‘LOV"}: ${formatPrice(total)}`);
  lines.push("");

  if (name) lines.push(`${isRu ? "Имя" : "Ism"}: ${name}`);
  if (phone) lines.push(`${isRu ? "Телефон" : "Telefon"}: ${phone}`);
  if (state.orderType === "delivery" && address) {
    lines.push(`${isRu ? "Адрес" : "Manzil"}: ${address}`);
  } else if (state.orderType === "pickup") {
    lines.push(
      `${isRu ? "Точка самовывоза" : "Olib ketish manzili"}: ${
        isRu ? APP_CONFIG.addressRu : APP_CONFIG.addressUz
      }`
    );
  }
  if (note) lines.push(`${isRu ? "Комментарий" : "Izoh"}: ${note}`);

  lines.push("");
  lines.push(
    isRu
      ? `📞 Подтверждение по телефону: ${APP_CONFIG.phoneDisplay}`
      : `📞 Telefon orqali tasdiqlash: ${APP_CONFIG.phoneDisplay}`
  );

  return lines.join("\n");
}

async function handleSendTelegramOrder() {
  pruneUnavailableFromCart(true);
  const { itemCount, total } = getCartMetrics();
  if (itemCount === 0) {
    showToast(t("toastEmptyCart"), "warn");
    return;
  }

  saveCustomerFields();
  const code = generateOrderCode();
  const message = buildOrderMessage(code);
  const tgUrl = buildTgBotUrl(`order_${code.replace(/[^A-Za-z0-9]/g, "")}`);

  state.lastPreparedOrderCode = `#${code}`;
  state.lastPreparedOrderText = message;
  state.lastOrder = {
    code: `#${code}`,
    total,
    createdAt: Date.now(),
    text: message,
  };
  saveJSON(STORAGE_KEYS.lastOrder, state.lastOrder);
  updateStatusCardLink();

  const copied = await copyText(message);
  if (copied) {
    showToast(t("toastCopiedOrder"), "ok");
  }

  // Show Order Ready modal (reliable fallback inside Instagram in-app browser)
  els.orderModalCode.textContent = `#${code}`;
  els.orderPreviewText.textContent = message;
  els.orderModalTgLink.href = tgUrl;
  openOrderModal();

  // Attempt opening Telegram bot in a new tab as well
  window.open(tgUrl, "_blank", "noopener,noreferrer");
}

async function handleCopyOrderOnly() {
  pruneUnavailableFromCart(true);
  const { itemCount } = getCartMetrics();
  if (itemCount === 0) {
    showToast(t("toastEmptyCart"), "warn");
    return;
  }

  saveCustomerFields();
  const code = generateOrderCode();
  const message = buildOrderMessage(code);
  const ok = await copyText(message);
  showToast(ok ? t("toastCopiedOrder") : t("toastCopyFailed"), ok ? "ok" : "warn");
}

/**
 * ---------------------------------------------------------
 * STAFF / ADMIN AVAILABILITY PANEL (PIN PROTECTED)
 * ---------------------------------------------------------
 */
function updatePinDots(isError = false) {
  const dots = els.pinDots.querySelectorAll("span");
  dots.forEach((dot, i) => {
    dot.classList.toggle("is-filled", i < state.pinBuffer.length);
  });
  els.pinDots.classList.toggle("is-error", isError);
}

function handlePinInput(digit) {
  if (state.staffUnlocked || state.pinBuffer.length >= 4) return;
  els.pinError.hidden = true;
  state.pinBuffer += digit;
  updatePinDots(false);

  if (state.pinBuffer.length === 4) {
    window.setTimeout(checkPin, 120);
  }
}

function checkPin() {
  if (state.pinBuffer === APP_CONFIG.staffPin) {
    state.staffUnlocked = true;
    state.pinBuffer = "";
    els.openStaffBtn.classList.add("is-unlocked");
    updateStaffPanelView();
    showToast(t("toastUnlocked"), "ok");
  } else {
    els.pinError.hidden = false;
    updatePinDots(true);
    window.setTimeout(() => {
      state.pinBuffer = "";
      updatePinDots(false);
    }, 450);
  }
}

function updateStaffPanelView() {
  els.staffPinView.hidden = state.staffUnlocked;
  els.staffManageView.hidden = !state.staffUnlocked;
  els.staffDrawerFooter.hidden = !state.staffUnlocked;

  if (!state.staffUnlocked) {
    state.pinBuffer = "";
    els.pinError.hidden = true;
    updatePinDots(false);
  } else {
    renderStaffList();
  }
}

function renderStaffList() {
  const total = MENU_ITEMS.length;
  const outCount = MENU_ITEMS.filter((d) => isUnavailable(d.id)).length;
  const availCount = total - outCount;

  els.staffStatTotal.textContent = String(total);
  els.staffStatAvail.textContent = String(availCount);
  els.staffStatOut.textContent = String(outCount);

  const q = state.staffSearch.trim().toLowerCase();
  const filtered = MENU_ITEMS.filter((item) => {
    if (!q) return true;
    return `${item.name.uz} ${item.name.ru}`.toLowerCase().includes(q);
  });

  els.staffDishList.innerHTML = filtered
    .map((item) => {
      const available = !isUnavailable(item.id);
      const name = escapeHtml(item.name[state.lang]);
      return `
        <li class="staff-row${available ? "" : " is-out"}">
          <img src="${escapeHtml(item.image)}" alt="${name}" class="staff-row-img" loading="lazy" />
          <div class="staff-row-info">
            <strong>${name}</strong>
            <span class="staff-row-status">${formatPrice(item.price)} · ${
              available ? escapeHtml(t("statusAvailable")) : escapeHtml(t("statusOut"))
            }</span>
          </div>
          <button
            type="button"
            class="switch"
            role="switch"
            aria-checked="${available}"
            aria-label="${name}"
            data-toggle-id="${item.id}"
          ></button>
        </li>
      `;
    })
    .join("");
}

function toggleDishAvailability(dishId) {
  const dish = getDishById(dishId);
  if (!dish) return;

  if (state.unavailableIds.has(dishId)) {
    state.unavailableIds.delete(dishId);
    showToast(t("toastStaffSetAvail", dish.name[state.lang]), "ok");
  } else {
    state.unavailableIds.add(dishId);
    const wasInCart = (state.cart[dishId] || 0) > 0;
    if (wasInCart) {
      delete state.cart[dishId];
      saveJSON(STORAGE_KEYS.cart, state.cart);
      showToast(t("toastRemovedFromCart", dish.name[state.lang]), "warn");
    } else {
      showToast(t("toastStaffSetOut", dish.name[state.lang]), "warn");
    }
  }

  saveJSON(STORAGE_KEYS.unavailable, Array.from(state.unavailableIds));
  renderStaffList();
  renderMenu();
  renderCart();
}

/**
 * ---------------------------------------------------------
 * DRAWER & MODAL OPEN/CLOSE
 * ---------------------------------------------------------
 */
function syncBodyScroll() {
  const anyOpen =
    !els.cartDrawer.hidden || !els.staffDrawer.hidden || !els.orderModal.hidden;
  document.body.classList.toggle("no-scroll", anyOpen);
}

function openCartDrawer() {
  closeStaffDrawer();
  els.cartOverlay.hidden = false;
  els.cartDrawer.hidden = false;
  syncBodyScroll();
  els.closeCartBtn.focus();
}

function closeCartDrawer() {
  els.cartOverlay.hidden = true;
  els.cartDrawer.hidden = true;
  syncBodyScroll();
}

function openStaffDrawer() {
  closeCartDrawer();
  updateStaffPanelView();
  els.staffOverlay.hidden = false;
  els.staffDrawer.hidden = false;
  syncBodyScroll();
  els.closeStaffBtn.focus();
}

function closeStaffDrawer() {
  els.staffOverlay.hidden = true;
  els.staffDrawer.hidden = true;
  syncBodyScroll();
}

function openOrderModal() {
  els.orderModalOverlay.hidden = false;
  els.orderModal.hidden = false;
  syncBodyScroll();
  els.closeOrderModalBtn.focus();
}

function closeOrderModal() {
  els.orderModalOverlay.hidden = true;
  els.orderModal.hidden = true;
  syncBodyScroll();
}

/**
 * ---------------------------------------------------------
 * EVENT LISTENERS
 * ---------------------------------------------------------
 */
function bindEvents() {
  // Language switch
  els.langBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.lang;
      if (next === state.lang) return;
      state.lang = next;
      saveJSON(STORAGE_KEYS.lang, next);
      applyLanguage();
    });
  });

  // Category filter tabs (delegated)
  els.categoryTabs.addEventListener("click", (e) => {
    const tab = e.target.closest("[data-category]");
    if (!tab) return;
    state.activeCategory = tab.dataset.category;
    renderCategories();
    renderMenu();
    tab.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  });

  // Search input
  els.menuSearch.addEventListener("input", () => {
    state.searchQuery = els.menuSearch.value;
    els.clearSearchBtn.hidden = state.searchQuery.length === 0;
    renderMenu();
  });

  els.clearSearchBtn.addEventListener("click", () => {
    state.searchQuery = "";
    els.menuSearch.value = "";
    els.clearSearchBtn.hidden = true;
    els.menuSearch.focus();
    renderMenu();
  });

  // Available only toggle
  els.availableOnlyBtn.addEventListener("click", () => {
    state.availableOnly = !state.availableOnly;
    els.availableOnlyBtn.classList.toggle("is-active", state.availableOnly);
    els.availableOnlyBtn.setAttribute("aria-pressed", String(state.availableOnly));
    renderMenu();
  });

  // Reset filters
  els.resetFiltersBtn.addEventListener("click", () => {
    state.activeCategory = "all";
    state.searchQuery = "";
    state.availableOnly = false;
    els.menuSearch.value = "";
    els.clearSearchBtn.hidden = true;
    els.availableOnlyBtn.classList.remove("is-active");
    els.availableOnlyBtn.setAttribute("aria-pressed", "false");
    renderCategories();
    renderMenu();
  });

  // Dish grid add/stepper actions (delegated)
  els.dishGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const id = btn.dataset.id;
    const action = btn.dataset.action;
    if (action === "add" || action === "inc") {
      updateCartQty(id, 1);
    } else if (action === "dec") {
      updateCartQty(id, -1);
    }
  });

  // Open/close cart
  els.openCartBtn.addEventListener("click", openCartDrawer);
  els.stickyCartBtn.addEventListener("click", openCartDrawer);
  els.closeCartBtn.addEventListener("click", closeCartDrawer);
  els.cartOverlay.addEventListener("click", closeCartDrawer);
  els.cartGoMenuBtn.addEventListener("click", () => {
    closeCartDrawer();
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
  });

  // Cart item actions (delegated)
  els.cartItemsList.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cart-action]");
    if (!btn) return;
    const id = btn.dataset.id;
    const action = btn.dataset.cartAction;
    if (action === "inc") updateCartQty(id, 1);
    else if (action === "dec") updateCartQty(id, -1);
    else if (action === "remove") removeFromCart(id);
  });

  // Order type toggle (Delivery / Pickup)
  els.orderTypeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.orderType = btn.dataset.orderType;
      saveJSON(STORAGE_KEYS.orderType, state.orderType);
      renderCart();
    });
  });

  // Clear cart
  els.clearCartBtn.addEventListener("click", () => {
    state.cart = {};
    saveJSON(STORAGE_KEYS.cart, state.cart);
    renderMenu();
    renderCart();
    showToast(t("toastCartCleared"));
  });

  // Save customer fields on blur
  [els.customerName, els.customerPhone, els.customerAddress].forEach((input) => {
    input.addEventListener("blur", saveCustomerFields);
  });

  // Checkout actions
  els.sendTelegramOrderBtn.addEventListener("click", handleSendTelegramOrder);
  els.copyOrderBtn.addEventListener("click", handleCopyOrderOnly);

  // Order modal
  els.closeOrderModalBtn.addEventListener("click", closeOrderModal);
  els.orderModalOverlay.addEventListener("click", closeOrderModal);
  els.orderModalCopyBtn.addEventListener("click", async () => {
    const ok = await copyText(state.lastPreparedOrderText);
    showToast(ok ? t("toastCopiedOrder") : t("toastCopyFailed"), ok ? "ok" : "warn");
  });

  // Telegram Hub Order card opens cart directly if user has items
  els.tgActionOrder.addEventListener("click", (e) => {
    const { itemCount } = getCartMetrics();
    if (itemCount > 0) {
      e.preventDefault();
      openCartDrawer();
    }
  });

  // Copy address button
  els.copyAddressBtn.addEventListener("click", async () => {
    const addr = state.lang === "ru" ? APP_CONFIG.addressRu : APP_CONFIG.addressUz;
    const ok = await copyText(addr);
    showToast(ok ? t("toastCopiedAddress") : t("toastCopyFailed"), ok ? "ok" : "warn");
  });

  // Staff drawer open/close
  els.openStaffBtn.addEventListener("click", openStaffDrawer);
  els.footerStaffBtn.addEventListener("click", openStaffDrawer);
  els.closeStaffBtn.addEventListener("click", closeStaffDrawer);
  els.staffOverlay.addEventListener("click", closeStaffDrawer);

  // PIN keypad
  els.pinKeypad.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    if (btn.dataset.digit !== undefined) {
      handlePinInput(btn.dataset.digit);
    } else if (btn.dataset.action === "clear") {
      state.pinBuffer = "";
      els.pinError.hidden = true;
      updatePinDots(false);
    } else if (btn.dataset.action === "back") {
      state.pinBuffer = state.pinBuffer.slice(0, -1);
      els.pinError.hidden = true;
      updatePinDots(false);
    }
  });

  // Staff search & toggles
  els.staffSearch.addEventListener("input", () => {
    state.staffSearch = els.staffSearch.value;
    renderStaffList();
  });

  els.staffDishList.addEventListener("click", (e) => {
    const toggle = e.target.closest("[data-toggle-id]");
    if (!toggle) return;
    toggleDishAvailability(toggle.dataset.toggleId);
  });

  els.markAllAvailableBtn.addEventListener("click", () => {
    state.unavailableIds.clear();
    saveJSON(STORAGE_KEYS.unavailable, []);
    renderStaffList();
    renderMenu();
    renderCart();
    showToast(t("toastAllAvailable"), "ok");
  });

  els.lockStaffBtn.addEventListener("click", () => {
    state.staffUnlocked = false;
    els.openStaffBtn.classList.remove("is-unlocked");
    updateStaffPanelView();
    showToast(t("toastLocked"));
  });

  // Keyboard support (Escape to close + physical digits for PIN)
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!els.orderModal.hidden) closeOrderModal();
      else if (!els.cartDrawer.hidden) closeCartDrawer();
      else if (!els.staffDrawer.hidden) closeStaffDrawer();
      return;
    }

    if (!els.staffDrawer.hidden && !state.staffUnlocked) {
      if (/^[0-9]$/.test(e.key)) {
        handlePinInput(e.key);
      } else if (e.key === "Backspace") {
        state.pinBuffer = state.pinBuffer.slice(0, -1);
        els.pinError.hidden = true;
        updatePinDots(false);
      }
    }
  });

  // Cross-tab sync for staff toggling availability in another tab
  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEYS.unavailable) {
      state.unavailableIds = new Set(loadJSON(STORAGE_KEYS.unavailable, []));
      pruneUnavailableFromCart(true);
      renderMenu();
      renderCart();
      if (state.staffUnlocked) renderStaffList();
    }
  });
}

// Start app
init();
