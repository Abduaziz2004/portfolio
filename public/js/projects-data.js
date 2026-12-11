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
