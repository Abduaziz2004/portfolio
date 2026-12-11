# Abduaziz Tojiboyev — Portfolio

[![CI](https://github.com/Abduaziz2004/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/Abduaziz2004/portfolio/actions/workflows/ci.yml)

Shaxsiy portfolio sayti: **HTML + Tailwind CSS + JavaScript** (frontend) va ixtiyoriy **Node.js/Express** (backend).

🌐 **Sayt:** https://abduaziz2004.github.io/portfolio/ *(GitHub Pages yoqilgandan keyin ishlaydi — pastga qarang)*

## Imkoniyatlar

- Dark / light mavzu (tanlov eslab qolinadi)
- Moslashuvchan dizayn — telefon, planshet, kompyuter
- Loyihalar kartalari va batafsil ma'lumot oynasi (bitta fayldan boshqariladi)
- Ko'nikmalar filtri, typewriter effekti, scroll animatsiyalari
- Interaktiv CLI terminal (`help`, `skills`, `projects`, `open 2`, `theme`, Tab — avtoto'ldirish)
- Aloqa formasi:
  - Node.js server bilan — xabar `data/messages.json` ga saqlanadi va **Telegramingizga** keladi
  - Serversiz (GitHub Pages) — tayyor xat bilan pochta ilovasi ochiladi
- SEO va ijtimoiy tarmoqlar uchun preview rasm (Telegram'da havola chiroyli ko'rinadi)
- Xavfsizlik: Content-Security-Policy, rate limit, spam-bot tuzog'i (honeypot)
- Klaviatura va ekran o'quvchi dasturlar uchun qulaylik (a11y)

## Ishga tushirish

### 1-usul: eng oson — hech narsa o'rnatmasdan

`public/index.html` faylini brauzerda oching. Hamma narsa ishlaydi (aloqa formasi pochta ilovasini ochadi).

### 2-usul: Node.js server bilan (to'liq versiya)

[Node.js](https://nodejs.org) 20 yoki undan yangi versiya kerak.

```bash
npm install
cp .env.example .env     # Windows: copy .env.example .env
npm run dev              # yoki: npm start
```

Brauzerda oching: http://localhost:3000

Formadagi xabarlar Telegramga kelishi uchun `.env` ichida `TELEGRAM_BOT_TOKEN` va `TELEGRAM_CHAT_ID` ni to'ldiring (yo'riqnoma `.env.example` ichida).

## Internetga joylash

### GitHub Pages (bepul, tavsiya etiladi)

Bir martalik sozlash:

1. Repozitoriyada **Settings → Pages** bo'limiga kiring.
2. **Build and deployment → Source** maydonida **GitHub Actions** ni tanlang.
3. **Actions** bo'limida **Deploy to GitHub Pages** workflow'ini oching va **Run workflow** tugmasini bosing.

Bir-ikki daqiqadan so'ng sayt https://abduaziz2004.github.io/portfolio/ manzilida ochiladi. Keyin `main` branchga har bir o'zgarish avtomatik joylanadi.

### Render.com (Node.js server + Telegram bilan)

1. [Render](https://render.com) da **New → Blueprint** ni tanlang va shu repozitoriyani ulang (`render.yaml` avtomatik o'qiladi).
2. `TELEGRAM_BOT_TOKEN` va `TELEGRAM_CHAT_ID` qiymatlarini kiriting.

> Render'ning bepul tarifida fayllar server qayta ishga tushganda o'chadi — shuning uchun xabarlarni Telegram orqali olish ishonchliroq.

Agar sayt boshqa manzilda joylansa, `public/index.html` dagi `og:url` va `og:image` havolalarini yangi manzilga almashtiring.

## Tahrirlash

| Nimani o'zgartirmoqchisiz | Qaysi fayl |
|---|---|
| Loyihalar (qo'shish, o'chirish, matn) | `public/js/projects-data.js` |
| Sahifa matnlari, ko'nikmalar, aloqa ma'lumotlari | `public/index.html` |
| Terminal buyruqlari, typewriter so'zlari | `public/js/main.js` |
| Ranglar, shriftlar | `tailwind.config.js` |
| Maxsus uslublar | `src/styles.css` |
| Profil rasmi | `public/images/profile.jpg` (va `profile.webp`) |

**Muhim:** HTML yoki JS da yangi Tailwind klassi yozsangiz yoki `src/styles.css` ni o'zgartirsangiz, CSS ni qayta yig'ing:

```bash
npm run build:css     # bir marta
npm run watch:css     # o'zgarishlarni kuzatib, avtomatik yig'ish
```

`public/css/style.css` — yig'ilgan fayl, uni qo'lda tahrirlamang.

## Testlar

```bash
npm test
```

GitHub'da har bir push va pull request'da testlar avtomatik ishga tushadi (CI).

## Tuzilma

```
portfolio/
├── server.js                 # Express server (CSP, statik fayllar, 404)
├── routes/api.js             # /api/health, /api/projects, /api/contact
├── public/                   # Sayt (GitHub Pages aynan shu papkani joylaydi)
│   ├── index.html
│   ├── 404.html
│   ├── css/style.css         # Tailwind'dan yig'ilgan CSS
│   ├── js/projects-data.js   # Loyihalar — yagona manba
│   ├── js/main.js            # Barcha interaktivlik
│   ├── js/theme-init.js      # Mavzuni sahifa chizilishidan oldin qo'llash
│   └── images/
├── src/styles.css            # Tailwind manba fayli
├── tailwind.config.js
├── test/server.test.js
├── .github/workflows/        # CI va GitHub Pages
├── render.yaml               # Render.com sozlamalari
└── .env.example
```
