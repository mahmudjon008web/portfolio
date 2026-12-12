export const DEFAULT_PROFILE = {
  id: 1,
  name: 'Mahmudjon Abdivohidov',
  role: 'Full-Stack Web & Telegram Bot Developer',
  tagline:
    "O'quv markazlari va bizneslar uchun tezkor veb-platformalar hamda AI asosidagi avtomatlashtirilgan Telegram botlar yarataman.",
  status_text: 'Yangi loyihalar uchun ochiqman',
  is_available: true,
  current_focus: 'CEFR & IELTS Mock tizimlarini rivojlantirish',
  location: "Andijon, O'zbekiston (GMT+5)",
  telegram_handle: '@imadev',
  telegram_url: 'https://t.me/imadev',
  email: 'hamidovahilola420@gmail.com',
  github_handle: 'github.com/mahmudjon008web',
  github_url: 'https://github.com/mahmudjon008web',
  principles: [
    'Shablon yechimlardan foydalanmayman',
    "Arxitektura va xavfsizlik birinchi o'rinda",
    'Aniq muddat va shaffof jarayon',
  ],
};

export const DEFAULT_TECH_STACK = [
  { id: 'ts-1', name: 'React', category: 'Frontend', sort_order: 1 },
  { id: 'ts-2', name: 'Vite', category: 'Frontend', sort_order: 2 },
  { id: 'ts-3', name: 'Node.js', category: 'Backend', sort_order: 3 },
  { id: 'ts-4', name: 'Express', category: 'Backend', sort_order: 4 },
  { id: 'ts-5', name: 'PostgreSQL', category: 'Database', sort_order: 5 },
  { id: 'ts-6', name: 'Supabase', category: 'Database', sort_order: 6 },
  { id: 'ts-7', name: 'Python', category: 'AI & Bots', sort_order: 7 },
  { id: 'ts-8', name: 'Google Gemini AI', category: 'AI & Bots', sort_order: 8 },
  { id: 'ts-9', name: 'Swagger', category: 'Backend', sort_order: 9 },
  { id: 'ts-10', name: 'Render / Vercel', category: 'Cloud', sort_order: 10 },
];

export const DEFAULT_METRICS = [
  { id: 'm-1', value: '10+', label: 'Ishga tushirilgan loyihalar', accent: 'indigo', sort_order: 1 },
  { id: 'm-2', value: 'Full-Stack + AI', label: 'Ekotizim', accent: 'emerald', sort_order: 2 },
  { id: 'm-3', value: '99.9%', label: 'Barqarorlik', accent: 'amber', sort_order: 3 },
];

export const DEFAULT_PROJECTS = [
  {
    id: 'p-1',
    title: 'CEFR & IELTS CD Mock Platform',
    summary:
      "O'quv markazlari uchun real-time nazoratchi paneli, anti-cheat brauzer himoyasi va 4 ta modulni (Listening, Reading, Writing, Speaking) o'z ichiga olgan multi-tenant imtihon tizimi.",
    problem:
      "O'quv markazlarida kompyuterlashgan (CD) IELTS va CEFR mock imtihonlarini o'tkazishda qog'ozbozlik, natijalarni qo'lda tekshirishdagi xatolar va imtihon vaqtida o'quvchilarning boshqa oynalarga o'tib ketishini nazorat qilish qiyin edi.",
    solution:
      "Multi-tenant arxitekturaga ega React + Node.js/PostgreSQL platformasi yaratildi. Real-time nazoratchi paneli orqali barcha nomzodlarning holati jonli kuzatiladi, anti-cheat himoyasi tab almashish va nusxa ko'chirishni bloklaydi, 4 ta modul esa xalqaro CD imtihon standartiga moslashtirildi.",
    result:
      "Imtihonlarni tashkil etish va tekshirish vaqti 75% ga qisqardi. Bir vaqtning o'zida 200+ nomzod uzilishlarsiz test topshirish imkoniyatiga ega bo'ldi.",
    cover_url: '/covers/cefr-mock.svg',
    tech_tags: ['React', 'Node.js', 'PostgreSQL', 'WebSockets', 'Anti-Cheat'],
    live_url: 'https://t.me/imadev',
    github_url: 'https://github.com/mahmudjon008web',
    sort_order: 1,
    is_published: true,
  },
  {
    id: 'p-2',
    title: '@tekin_slaydbot (AI Telegram Bot)',
    summary:
      'Python (asyncpg) va Google Gemini API asosida ishlovchi, foydalanuvchilar uchun avtomatik taqdimotlar yaratuvchi yuqori tezlikdagi Telegram bot.',
    problem:
      "Talabalar va o'qituvchilar sifatli taqdimot (slayd) tayyorlash uchun soatlab vaqt sarflashar, mavzuni tuzish va dizayn qilishda qiynalishar edi.",
    solution:
      "Python'da asinxron arxitektura (asyncpg + PostgreSQL) va Google Gemini AI integratsiyasi bilan bot ishlab chiqildi. Foydalanuvchi mavzu va tilni tanlaydi, AI esa tuzilgan kontentni generatsiya qilib, tayyor .pptx faylni bir necha soniyada taqdim etadi.",
    result:
      "Minglab foydalanuvchilarga xizmat ko'rsatuvchi tezkor tizim yo'lga qo'yildi. Taqdimot tayyorlash jarayoni 2 soatdan 30 soniyaga tushirildi.",
    cover_url: '/covers/tekin-slaydbot.svg',
    tech_tags: ['Python', 'asyncpg', 'PostgreSQL', 'Google Gemini AI', 'Telegram Bot API'],
    live_url: 'https://t.me/tekin_slaydbot',
    github_url: 'https://github.com/mahmudjon008web',
    sort_order: 2,
    is_published: true,
  },
  {
    id: 'p-3',
    title: 'IELTS Mock RESTful Backend API',
    summary:
      'Express, Sequelize, Multer va Swagger hujjatlashtirish tizimi bilan qurilgan kengaytiriluvchi backend arxitekturasi.',
    problem:
      "EdTech ilovalarida audio fayllar (Listening/Speaking), rasm va katta hajmdagi test savollarini xavfsiz boshqarish hamda frontend jamoasi uchun aniq API hujjatlarining yo'qligi rivojlanishni sekinlashtirar edi.",
    solution:
      "Express va Sequelize ORM asosida modulli RESTful API ishlab chiqildi. Media fayllar uchun Multer oqimi, rolga asoslangan JWT autentifikatsiya hamda to'liq interaktiv Swagger (OpenAPI) hujjatlashtiruvi joriy qilindi.",
    result:
      "Frontend va mobil ilovalar bilan integratsiya tezligi 2 barobar oshdi, API javob berish vaqti o'rtacha 50ms dan past darajada barqarorlashtirildi.",
    cover_url: '/covers/ielts-api.svg',
    tech_tags: ['Node.js', 'Express', 'Sequelize', 'PostgreSQL', 'Swagger', 'Multer'],
    live_url: 'https://t.me/imadev',
    github_url: 'https://github.com/mahmudjon008web',
    sort_order: 3,
    is_published: true,
  },
];
