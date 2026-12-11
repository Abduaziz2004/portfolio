'use strict';

require('dotenv').config();

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const express = require('express');
const helmet = require('helmet');
const compression = require('compression');

const apiRoutes = require('./routes/api');

const PUBLIC_DIR = path.join(__dirname, 'public');
const NOT_FOUND_PAGE = path.join(PUBLIC_DIR, '404.html');
const isProd = process.env.NODE_ENV === 'production';

// 404.html ichidagi kichik <style>/<script> bloklari uchun CSP xeshlari.
// Fayl tahrirlansa ham, server qayta ishga tushganda xeshlar avtomatik yangilanadi.
function inlineHashes(file) {
  let html = '';
  try {
    html = fs.readFileSync(file, 'utf8');
  } catch (_) {
    return { styles: [], scripts: [] };
  }
  const hash = (s) => `'sha256-${crypto.createHash('sha256').update(s, 'utf8').digest('base64')}'`;
  const pick = (re) => Array.from(html.matchAll(re), (m) => hash(m[1]));
  return {
    styles: pick(/<style>([\s\S]*?)<\/style>/g),
    scripts: pick(/<script>([\s\S]*?)<\/script>/g),
  };
}

function createApp() {
  const app = express();
  const inline = inlineHashes(NOT_FOUND_PAGE);

  // Proxy (Render, Railway, Nginx...) ortida ishlaganda haqiqiy IP ni olish uchun
  app.set('trust proxy', 1);

  // Xavfsizlik sarlavhalari (Content-Security-Policy bilan)
  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'", ...inline.scripts],
          styleSrc: ["'self'", 'https://fonts.googleapis.com', 'https://cdnjs.cloudflare.com', ...inline.styles],
          fontSrc: ["'self'", 'https://fonts.gstatic.com', 'https://cdnjs.cloudflare.com', 'data:'],
          imgSrc: ["'self'", 'data:'],
          connectSrc: ["'self'"],
          formAction: ["'self'"],
          frameAncestors: ["'none'"],
          objectSrc: ["'none'"],
          baseUri: ["'self'"],
          // Lokal (http://localhost) rejimda kerak emas
          upgradeInsecureRequests: isProd ? [] : null,
        },
      },
      crossOriginEmbedderPolicy: false,
    })
  );
  app.use(compression());
  app.use(express.json({ limit: '10kb' }));

  // API
  app.use('/api', apiRoutes);
  app.use('/api', (req, res) => res.status(404).json({ error: 'Topilmadi' }));

  // Statik fayllar (index.html, css, js, images)
  app.use(
    express.static(PUBLIC_DIR, {
      etag: true,
      setHeaders(res, filePath) {
        if (filePath.endsWith('.html')) {
          res.setHeader('Cache-Control', 'no-cache');
        } else if (/\.(jpe?g|png|webp|svg|ico|gif)$/i.test(filePath)) {
          res.setHeader('Cache-Control', isProd ? 'public, max-age=604800' : 'no-cache');
        } else {
          res.setHeader('Cache-Control', isProd ? 'public, max-age=3600' : 'no-cache');
        }
      },
    })
  );

  // 404 — mavjud bo'lmagan sahifalar
  app.use((req, res) => {
    res.status(404);
    if (req.accepts('html')) return res.sendFile(NOT_FOUND_PAGE);
    return res.type('txt').send('404 — Topilmadi');
  });

  // Markaziy xatoliklar ishlovchisi
  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    if (err.type === 'entity.parse.failed') {
      return res.status(400).json({ error: "Noto'g'ri JSON format" });
    }
    if (err.type === 'entity.too.large') {
      return res.status(413).json({ error: 'Xabar juda katta' });
    }
    console.error('[XATO]', err);
    return res.status(500).json({ error: 'Serverda ichki xatolik' });
  });

  return app;
}

// `node server.js` bilan ishga tushirilganda serverni yoqamiz
// (testlarda esa faqat createApp() ishlatiladi)
if (require.main === module) {
  const PORT = Number(process.env.PORT) || 3000;
  const server = createApp().listen(PORT, () => {
    console.log(`✅ Portfolio server ishga tushdi: http://localhost:${PORT}`);
    if (!process.env.TELEGRAM_BOT_TOKEN || !process.env.TELEGRAM_CHAT_ID) {
      console.log("ℹ️  Telegram sozlanmagan — xabarlar faqat data/messages.json ga yoziladi (.env.example ga qarang).");
    }
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`❌ ${PORT}-port band. .env faylida boshqa PORT kiriting (masalan PORT=3001).`);
      process.exit(1);
    }
    throw err;
  });

  const shutdown = () => server.close(() => process.exit(0));
  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

module.exports = { createApp };
