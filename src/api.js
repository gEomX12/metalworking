/**
 * API сайта.
 *   POST /api/contact — заявка на расчёт. Принимает:
 *       • multipart/form-data (форма с чертежами, поле files[]),
 *       • application/json (заявка без файлов).
 *   GET  /api/health  — проверка работоспособности.
 *
 * Заявки пишутся в data/requests.json, файлы — в data/uploads/<id заявки>/.
 * Для продакшена сюда же добавляется отправка уведомления на почту / в мессенджер.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DATA_DIR = resolve(ROOT, 'data');
const DATA_FILE = join(DATA_DIR, 'requests.json');
const UPLOAD_DIR = join(DATA_DIR, 'uploads');

// Лимиты должны совпадать с клиентскими (public/js/form.js)
export const FILE_LIMITS = {
  maxFiles: 10,
  maxFileSize: 20 * 1024 * 1024, // 20 МБ
  maxTotalSize: 50 * 1024 * 1024, // 50 МБ
  extensions: [
    '.pdf', '.dwg', '.dxf', '.step', '.stp', '.igs', '.iges', '.sldprt', '.x_t',
    '.jpg', '.jpeg', '.png', '.webp', '.heic',
    '.doc', '.docx', '.xls', '.xlsx', '.txt',
    '.zip', '.rar', '.7z',
  ],
};
const MAX_JSON_BODY = 16 * 1024;
const MAX_MULTIPART_BODY = FILE_LIMITS.maxTotalSize + 1024 * 1024; // + запас на текстовые поля

const FIELD_LIMITS = { name: 100, phone: 30, email: 100, company: 150, service: 100, message: 3000, lang: 5 };

export async function handleApi(req, res) {
  const { pathname } = new URL(req.url, `http://${req.headers.host}`);

  if (pathname === '/api/contact') {
    if (req.method !== 'POST') return sendJson(res, 405, { ok: false, error: 'method_not_allowed' });
    return handleContact(req, res);
  }
  if (pathname === '/api/health') return sendJson(res, 200, { ok: true });

  sendJson(res, 404, { ok: false, error: 'not_found' });
}

async function handleContact(req, res) {
  const type = req.headers['content-type'] || '';
  let fields;
  let files = [];

  try {
    if (type.startsWith('multipart/form-data')) {
      const body = await readBody(req, MAX_MULTIPART_BODY);
      // Встроенный парсер multipart из Node (undici) — без внешних зависимостей
      const form = await new Request('http://localhost/', {
        method: 'POST',
        headers: { 'content-type': type },
        body,
      }).formData();
      fields = Object.fromEntries([...form.entries()].filter(([, v]) => typeof v === 'string'));
      fields.consent = fields.consent === 'on' || fields.consent === 'true';
      files = form.getAll('files').filter((f) => typeof f === 'object' && f.size > 0);
    } else if (type.startsWith('application/json')) {
      fields = JSON.parse((await readBody(req, MAX_JSON_BODY)).toString('utf8'));
    } else {
      return sendJson(res, 415, { ok: false, error: 'unsupported_media_type' });
    }
  } catch (err) {
    if (err.code === 'TOO_LARGE') return sendJson(res, 413, { ok: false, error: 'too_large' });
    return sendJson(res, 400, { ok: false, error: 'bad_request' });
  }

  // Honeypot: боты заполняют скрытое поле — отвечаем «успехом», ничего не сохраняя
  if (fields && fields.website) return sendJson(res, 200, { ok: true, id: 'ok' });

  const { errors, value } = validateContact(fields);
  errors.push(...validateFiles(files));
  if (errors.length) return sendJson(res, 422, { ok: false, error: 'validation', fields: errors });

  const id = createRequestId();
  const savedFiles = await saveFiles(id, files);
  const entry = { id, createdAt: new Date().toISOString(), ...value, files: savedFiles };
  await appendRequest(entry);
  console.log(`[заявка ${id}] ${value.name}, ${value.phone}, файлов: ${savedFiles.length}`);

  sendJson(res, 201, { ok: true, id });
}

/** Проверка текстовых полей. Возвращает список ошибок вида { field, code }. */
export function validateContact(body) {
  const errors = [];
  const value = {};
  if (!body || typeof body !== 'object') return { errors: [{ field: 'form', code: 'empty' }], value };

  for (const [key, max] of Object.entries(FIELD_LIMITS)) {
    const raw = typeof body[key] === 'string' ? body[key].trim() : '';
    if (raw.length > max) errors.push({ field: key, code: 'too_long' });
    value[key] = raw.slice(0, max);
  }

  if (!value.name) errors.push({ field: 'name', code: 'required' });
  if (value.phone.replace(/\D/g, '').length < 10) errors.push({ field: 'phone', code: 'phone' });
  if (value.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.email)) errors.push({ field: 'email', code: 'email' });
  if (body.consent !== true) errors.push({ field: 'consent', code: 'consent' });

  return { errors, value };
}

function validateFiles(files) {
  const errors = [];
  if (files.length > FILE_LIMITS.maxFiles) errors.push({ field: 'files', code: 'file_count' });
  let total = 0;
  for (const f of files) {
    total += f.size;
    if (!FILE_LIMITS.extensions.includes(extname(f.name).toLowerCase())) {
      errors.push({ field: 'files', code: 'file_type', name: f.name });
    }
    if (f.size > FILE_LIMITS.maxFileSize) errors.push({ field: 'files', code: 'file_size', name: f.name });
  }
  if (total > FILE_LIMITS.maxTotalSize) errors.push({ field: 'files', code: 'file_total' });
  return errors;
}

async function saveFiles(id, files) {
  if (!files.length) return [];
  const dir = join(UPLOAD_DIR, id);
  await mkdir(dir, { recursive: true });
  const saved = [];
  for (const [i, f] of files.entries()) {
    const stored = `${String(i + 1).padStart(2, '0')}_${safeFileName(f.name)}`;
    await writeFile(join(dir, stored), Buffer.from(await f.arrayBuffer()));
    saved.push({ name: f.name, stored, size: f.size });
  }
  return saved;
}

/** Имя файла без путей и опасных символов; кириллица сохраняется. */
function safeFileName(name) {
  const base = String(name).split(/[\\/]/).pop() || 'file';
  const clean = base.replace(/[^\p{L}\p{N}._ -]+/gu, '_').replace(/^\.+/, '').trim();
  return (clean || 'file').slice(-120);
}

/** Короткий читаемый номер заявки: 20261204-AB12CD */
function createRequestId() {
  const d = new Date();
  const date = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  return `${date}-${randomUUID().slice(0, 6).toUpperCase()}`;
}

function readBody(req, limit) {
  return new Promise((resolveBody, reject) => {
    const declared = Number(req.headers['content-length'] || 0);
    if (declared > limit) {
      const err = new Error('Body too large');
      err.code = 'TOO_LARGE';
      req.resume(); // дочитываем вхолостую, чтобы клиент получил ответ 413
      return reject(err);
    }
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > limit) {
        const err = new Error('Body too large');
        err.code = 'TOO_LARGE';
        req.removeAllListeners('data');
        req.resume();
        reject(err);
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolveBody(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

// Последовательная запись: параллельные заявки не перетирают файл друг друга
let writeQueue = Promise.resolve();

function appendRequest(entry) {
  writeQueue = writeQueue.catch(() => {}).then(async () => {
    await mkdir(DATA_DIR, { recursive: true });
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
