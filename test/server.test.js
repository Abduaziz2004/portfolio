'use strict';

// Ishga tushirish: npm test
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-test-'));
const messagesFile = path.join(tmpDir, 'nested', 'messages.json');
process.env.MESSAGES_FILE = messagesFile;
delete process.env.TELEGRAM_BOT_TOKEN;
delete process.env.TELEGRAM_CHAT_ID;

const { createApp } = require('../server');
const PROJECTS = require('../public/js/projects-data');

let server;
let base;

before(async () => {
  server = createApp().listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});

after(() => {
  server.close();
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

const postContact = (body) =>
  fetch(`${base}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

test('bosh sahifa ochiladi va xavfsizlik sarlavhalari bor', async () => {
  const res = await fetch(`${base}/`);
  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-type'), /text\/html/);
  assert.match(res.headers.get('content-security-policy'), /default-src 'self'/);
  const html = await res.text();
  assert.match(html, /Abduaziz Tojiboyev/);
  assert.doesNotMatch(html, /cdn\.tailwindcss\.com/, 'Tailwind CDN ishlatilmasligi kerak');
});

test("statik fayllar mavjud", async () => {
  for (const file of ['css/style.css', 'js/main.js', 'js/projects-data.js', 'js/theme-init.js', 'images/profile.jpg', 'images/profile.webp', 'favicon.svg']) {
    const res = await fetch(`${base}/${file}`);
    assert.equal(res.status, 200, file);
  }
});

test('GET /api/health', async () => {
  const res = await fetch(`${base}/api/health`);
  assert.equal(res.status, 200);
  assert.equal((await res.json()).status, 'ok');
});

test('GET /api/projects sayt bilan bir xil ma\'lumotni qaytaradi', async () => {
  const res = await fetch(`${base}/api/projects`);
  assert.equal(res.status, 200);
  const data = await res.json();
  assert.deepEqual(data, PROJECTS);
  assert.ok(data.length > 0);
  for (const p of data) {
    assert.ok(p.id && p.title && p.description, `loyiha maydonlari to'liq: ${p.id}`);
  }
});

test("POST /api/contact — bo'sh maydonlar rad etiladi", async () => {
  const res = await postContact({ name: 'Ali' });
  assert.equal(res.status, 400);
  assert.ok((await res.json()).error);
});

test('POST /api/contact — qisqa xabar rad etiladi', async () => {
  const res = await postContact({ name: 'Ali', contact: '@ali', subject: 'Salom', message: 'qisqa' });
  assert.equal(res.status, 400);
});

test('POST /api/contact — to\'g\'ri xabar saqlanadi', async () => {
  const res = await postContact({ name: 'Ali', contact: '@ali', subject: 'Hamkorlik', message: 'Salom! Loyiha bo\'yicha gaplashsak.' });
  assert.equal(res.status, 201);
  const saved = JSON.parse(fs.readFileSync(messagesFile, 'utf8'));
  assert.equal(saved.length, 1);
  assert.equal(saved[0].name, 'Ali');
});

test('POST /api/contact — spam-bot (honeypot) saqlanmaydi', async () => {
  const res = await postContact({ name: 'Bot', contact: 'x', subject: 'x', message: 'spam spam spam', website: 'http://spam' });
  assert.equal(res.status, 201);
  const saved = JSON.parse(fs.readFileSync(messagesFile, 'utf8'));
  assert.equal(saved.length, 1);
});

test("noto'g'ri JSON — 400", async () => {
  const res = await fetch(`${base}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{buzilgan',
  });
  assert.equal(res.status, 400);
});

test("mavjud bo'lmagan sahifa — 404", async () => {
  const page = await fetch(`${base}/bunday-sahifa-yoq`, { headers: { Accept: 'text/html' } });
  assert.equal(page.status, 404);
  assert.match(await page.text(), /Sahifa topilmadi/);

  const api = await fetch(`${base}/api/yoq`);
  assert.equal(api.status, 404);
  assert.match(api.headers.get('content-type'), /application\/json/);
});
