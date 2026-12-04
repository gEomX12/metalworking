import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';

const DATA_FILE = resolve(fileURLToPath(new URL('..', import.meta.url)), 'data', 'requests.json');
const MAX_BODY = 16 * 1024; // 16 КБ достаточно для текстовой заявки

const LIMITS = { name: 100, phone: 30, email: 100, service: 100, message: 2000 };

export async function handleApi(req, res) {
  const { pathname } = new URL(req.url, `http://${req.headers.host}`);

  if (pathname === '/api/contact') {
    if (req.method !== 'POST') return sendJson(res, 405, { ok: false, error: 'Метод не поддерживается' });
    return handleContact(req, res);
  }

  if (pathname === '/api/health') {
    return sendJson(res, 200, { ok: true });
  }

  sendJson(res, 404, { ok: false, error: 'Not found' });
}

async function handleContact(req, res) {
  let body;
  try {
    body = JSON.parse(await readBody(req));
  } catch (err) {
    const status = err.code === 'TOO_LARGE' ? 413 : 400;
    return sendJson(res, status, { ok: false, error: 'Некорректный запрос' });
  }

  // Honeypot: боты заполняют скрытое поле — делаем вид, что всё хорошо
  if (body && body.website) return sendJson(res, 200, { ok: true });

  const { errors, value } = validateContact(body);
  if (errors.length) return sendJson(res, 422, { ok: false, error: errors.join(', ') });

  const entry = { id: randomUUID(), createdAt: new Date().toISOString(), ...value };
  await appendRequest(entry);
  console.log(`[заявка] ${entry.createdAt} ${entry.name} ${entry.phone}`);

  sendJson(res, 201, { ok: true, id: entry.id });
}

export function validateContact(body) {
  const errors = [];
  const value = {};
  if (!body || typeof body !== 'object') return { errors: ['пустая заявка'], value };

  for (const [key, max] of Object.entries(LIMITS)) {
    const raw = typeof body[key] === 'string' ? body[key].trim() : '';
    if (raw.length > max) errors.push(`поле «${key}» слишком длинное`);
    value[key] = raw.slice(0, max);
  }

  if (!value.name) errors.push('укажите имя');
  if (value.phone.replace(/\D/g, '').length < 10) errors.push('укажите корректный телефон');
  if (value.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.email)) errors.push('некорректный email');
  if (!value.message) errors.push('опишите задачу');
  if (body.consent !== true) errors.push('нужно согласие на обработку данных');

  return { errors, value };
}

function readBody(req) {
  return new Promise((resolveBody, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY) {
        const err = new Error('Body too large');
        err.code = 'TOO_LARGE';
        req.destroy();
        reject(err);
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolveBody(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

// Простая файловая очередь записи, чтобы параллельные заявки не перетирали друг друга
let writeQueue = Promise.resolve();

function appendRequest(entry) {
  writeQueue = writeQueue.catch(() => {}).then(async () => {
    await mkdir(dirname(DATA_FILE), { recursive: true });
    let list = [];
    try {
      list = JSON.parse(await readFile(DATA_FILE, 'utf8'));
    } catch {
      /* файла ещё нет */
    }
    list.push(entry);
    await writeFile(DATA_FILE, JSON.stringify(list, null, 2));
  });
  return writeQueue;
}

export function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}
