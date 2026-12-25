/* ==========================================================================
   LOYIHALAR — yagona ma'lumot manbasi.
   Sayt (kartalar, modal oyna, terminal) ham, server (/api/projects) ham
   shu fayldan foydalanadi. Yangi loyiha qo'shish uchun pastdagi ro'yxatga
   yangi obyekt qo'shing — boshqa hech narsani o'zgartirish shart emas.

   Maydonlar:
     id        — takrorlanmas kalit (lotin harflari, tire)
     title     — loyiha nomi
     badge     — kartadagi kichik yorliq
     icon      — Font Awesome ikonka klassi (https://fontawesome.com/icons)
     theme     — rang: 'brand' | 'cyan' | 'emerald' | 'pink'
     summary   — kartadagi qisqa tavsif
     description, features, tech — modal oynadagi batafsil ma'lumot
     links     — ixtiyoriy: { github: '...', demo: '...' }
   ========================================================================== */
(function (root, factory) {
  'use strict';
  var data = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = data; // Node.js (server)
  } else {
    root.PORTFOLIO_PROJECTS = data; // Brauzer
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  return [
    {
      id: "crm-nextjs-fullstack",
      title: "Full-stack CRM",
      badge: "Next.js",
      icon: "fa-solid fa-users-gear",
      theme: "brand",
      summary: "Login va rollar, drag-and-drop savdo voronkasi va tushum prognozi bor to'liq CRM.",
      description: "Login va rollar, drag-and-drop savdo voronkasi va tushum prognozi bor to'liq CRM. Namuna loyiha, kodi GitHub'da ochiq.",
      tech: ["Next.js 16", "TypeScript", "Prisma", "Playwright", "Docker"],
      features: ["Login va foydalanuvchi rollari", "Bitimlarni sudrab ko'chiriladigan voronka", "Unit va E2E testlar"],
      links: { github: "https://github.com/Abduaziz2004/crm-nextjs-fullstack" },
    },
    {
      id: "crm-vue-invoices",
      title: "InvoiceCRM",
      badge: "Vue 3",
      icon: "fa-solid fa-file-invoice",
      theme: "emerald",
      summary: "Hisob-fakturalar, qisman to'lovlar va qarzdorlikni nazorat qilish moduli.",
      description: "Hisob-fakturalar, qisman to'lovlar va qarzdorlikni nazorat qilish moduli. Namuna loyiha, kodi GitHub'da ochiq.",
      tech: ["Vue 3", "Pinia", "Vitest", "Playwright"],
      features: ["Qisman to'lov va muddati o'tgan qarzlar", "QQS hisobi va PDF", "Brauzerda ochiladigan jonli demo"],
      links: { github: "https://github.com/Abduaziz2004/crm-vue-invoices", demo: "https://abduaziz2004.github.io/crm-vue-invoices/" },
    },
    {
      id: "crm-telegram-bot",
      title: "CRM Telegram bot",
      badge: "Python",
      icon: "fa-brands fa-telegram",
      theme: "cyan",
      summary: "Mijozdan ariza yig'adi, menejerlar guruhiga yuboradi va javob muddatini eslatadi.",
      description: "Mijozdan ariza yig'adi, menejerlar guruhiga yuboradi va javob muddatini eslatadi. Namuna loyiha, kodi GitHub'da ochiq.",
      tech: ["Python", "aiogram 3", "Redis", "Docker"],
      features: ["Qadamma-qadam ariza yig'ish", "Menejerlar guruhi va eslatmalar", "Statistika"],
      links: { github: "https://github.com/Abduaziz2004/crm-telegram-bot" },
    },
    {
      id: "crm-react-dashboard",
      title: "SmartCRM Dashboard",
      badge: "React",
      icon: "fa-solid fa-chart-line",
      theme: "pink",
      summary: "Mijozlar, savdo voronkasi, vazifalar va analitika bitta boshqaruv panelida.",
      description: "Mijozlar, savdo voronkasi, vazifalar va analitika bitta boshqaruv panelida. Namuna loyiha, kodi GitHub'da ochiq.",
      tech: ["React", "Vite", "Recharts"],
      features: ["Drag & drop voronka", "Daromad va konversiya grafiklari", "Brauzerda ochiladigan jonli demo"],
      links: { github: "https://github.com/Abduaziz2004/crm-react-dashboard", demo: "https://abduaziz2004.github.io/crm-react-dashboard/" },
    },
    {
      id: "crm-django-rest",
      title: "CRM REST API",
      badge: "Django",
      icon: "fa-solid fa-server",
      theme: "brand",
      summary: "Rollar, bosqichlar tarixi va analitikaga ega backend. Hujjati Swagger'da.",
      description: "Rollar, bosqichlar tarixi va analitikaga ega backend. Hujjati Swagger'da. Namuna loyiha, kodi GitHub'da ochiq.",
      tech: ["Django 5", "DRF", "PostgreSQL", "JWT", "Docker"],
      features: ["Har menejer faqat o'z mijozlarini ko'radi", "Bitim bosqichlari tarixi", "Swagger hujjati"],
      links: { github: "https://github.com/Abduaziz2004/crm-django-rest" },
    },
    {
      id: "crm-microservices-docker",
      title: "CRM mikroservislari",
      badge: "Go",
      icon: "fa-solid fa-diagram-project",
      theme: "emerald",
      summary: "Go va Python xizmatlari Redis Streams orqali xabar almashadi.",
      description: "Go va Python xizmatlari Redis Streams orqali xabar almashadi. Namuna loyiha, kodi GitHub'da ochiq.",
      tech: ["Go", "Python", "Redis Streams", "PostgreSQL", "nginx"],
      features: ["Transactional outbox", "Bitta docker compose buyrug'i bilan ishga tushadi", "E2E testlar"],
      links: { github: "https://github.com/Abduaziz2004/crm-microservices-docker" },
    },
    {
      id: 'python-bot',
      title: 'Smart Telegram Assistant Bot',
      badge: 'Python',
      icon: 'fa-brands fa-python',
      theme: 'brand',
      summary:
        "Foydalanuvchi so'rovlarini avtomatik qayta ishlovchi va ma'lumotlarni tartibga soluvchi maxsus bot.",
      description:
        "Ushbu Telegram bot foydalanuvchilarga avtomatlashtirilgan xizmat ko'rsatish, buyurtmalarni qabul qilish va ma'lumotlar bazasiga saqlash uchun mo'ljallangan.",
      tech: ['Python', 'aiogram', 'SQLite', 'Asyncio'],
      features: [
        'Asinxron ishlash arxitekturasi',
        'Foydalanuvchilar qulayligi uchun interaktiv tugmalar',
        "Ma'lumotlar xavfsizligi va tezkor qayta ishlash",
      ],
      links: {},
    },
    {
      id: 'cpp-algo',
      title: 'Algoritmik Boshqaruv Tizimi',
      badge: 'C++',
      icon: 'fa-solid fa-gears',
      theme: 'cyan',
      summary:
        "C++ tilida yozilgan, xotira bilan tezkor ishlovchi va ma'lumotlar bazasini simulyatsiya qiluvchi dastur.",
      description:
        "Obyektga yo'naltirilgan dasturlash tamoyillari asosida tayyorlangan yuqori unumdorlikka ega konsol dasturi.",
      tech: ['C++', 'STL', 'OOP', 'Data Structures'],
      features: [
        "Binary Search va QuickSort algoritmlari qo'llanilgan",
        'Xotirani samarali boshqarish va pointerlar bilan ishlash',
      ],
      links: {},
    },
    {
      id: 'cisco-net',
      title: 'Enterprise Campus Tarmoq Topologiyasi',
      badge: 'Cisco',
      icon: 'fa-solid fa-network-wired',
      theme: 'emerald',
      summary:
        "Cisco Packet Tracer orqali ko'p qavatli bino va bo'limlar uchun xavfsiz VLAN va router infratuzilmasi.",
      description: 'Universitet va korxonalar uchun simulyatsiya qilingan tarmoq loyihasi.',
      tech: ['Cisco Packet Tracer', 'OSPF', 'VLAN', 'DHCP', 'NAT'],
      features: ['Xavfsiz va alohida VLAN zonalari', 'Dinamik routing (OSPF) va IP adreslash'],
      links: {},
    },
    {
      id: 'max-render',
      title: 'Zamonaviy Interyer 3D Vizualizatsiya',
      badge: '3ds Max',
      icon: 'fa-solid fa-cube',
      theme: 'pink',
      summary:
        "O'quv xonalari va ofis interyeri uchun yaratilgan uch o'lchamli, yuqori sifatli vizual modellar.",
      description: "Zamonaviy uslubdagi o'quv va ish xonalarining 3D modeli.",
      tech: ['3ds Max', 'Corona / V-Ray Render'],
      features: ['Fotorealistik yoritish (HDRI va Sun setup)', 'Detallashgan tekstura va materiallar'],
      links: {},
    },
  ];
});
