/**
 * Модальное окно «Запрос КП»: прикрепление чертежей (кнопка и drag&drop),
 * список файлов с размером и удалением, проверка полей, отправка с прогрессом.
 * Ошибки хранятся как ключи перевода, поэтому при смене языка они
 * перерисовываются на новом языке.
 */
import { t, getLang, onLangChange } from './i18n.js';
import { openModal, setupModal } from './modal.js';
import { play } from './sound.js';

// Лимиты совпадают с серверными (src/api.js)
const LIMITS = {
  maxFiles: 10,
  maxFileSize: 20 * 1024 * 1024,
  maxTotalSize: 50 * 1024 * 1024,
};
const CONTACT_EMAIL = 'eleksis10.2013@gmail.com';

const dialog = document.getElementById('quote-modal');
const form = document.getElementById('quote-form');
const success = document.getElementById('quote-success');
const successText = document.getElementById('quote-success-text');
const fileInput = document.getElementById('q-files');
const fileBtn = document.getElementById('q-files-btn');
const fileList = document.getElementById('q-file-list');
const fileTotal = document.getElementById('q-file-total');
const statusEl = document.getElementById('q-status');
const submitBtn = form.querySelector('.quote-form__submit');
const submitText = form.querySelector('.quote-form__submit-text');
const progressBar = form.querySelector('.progress__bar');

const ACCEPTED = fileInput.accept.split(',').map((s) => s.trim().toLowerCase());

let files = [];           // выбранные File
let errors = {};          // field -> [{ key, vars }]
let status = null;        // { key, vars } для строки состояния
let sending = false;
let lastRequestId = null;

/* ------------------------------ Утилиты ------------------------------ */
export function formatSize(bytes) {
  const locale = getLang() === 'en' ? 'en-US' : getLang() === 'kk' ? 'kk-KZ' : 'ru-RU';
  const fmt = (n, digits) => n.toLocaleString(locale, { maximumFractionDigits: digits });
  if (bytes < 1024) return `${bytes} ${t('unit.b')}`;
  if (bytes < 1024 * 1024) return `${fmt(bytes / 1024, 0)} ${t('unit.kb')}`;
  return `${fmt(bytes / (1024 * 1024), 1)} ${t('unit.mb')}`;
}

const extOf = (name) => {
  const i = name.lastIndexOf('.');
  return i >= 0 ? name.slice(i).toLowerCase() : '';
};
const fileKey = (f) => `${f.name}|${f.size}|${f.lastModified}`;

/* ------------------------------ Файлы ------------------------------ */
function addFiles(list) {
  const fileErrors = [];
  let added = 0;
  const known = new Set(files.map(fileKey));
  let total = files.reduce((s, f) => s + f.size, 0);

  for (const f of list) {
    if (known.has(fileKey(f))) continue; // тот же файл второй раз не добавляем
    if (!ACCEPTED.includes(extOf(f.name))) {
      fileErrors.push({ key: 'err.fileType', vars: { name: f.name } });
      continue;
    }
    if (f.size > LIMITS.maxFileSize) {
      fileErrors.push({ key: 'err.fileSize', vars: { name: f.name } });
      continue;
    }
    if (files.length >= LIMITS.maxFiles) {
      fileErrors.push({ key: 'err.fileCount' });
      break;
    }
    if (total + f.size > LIMITS.maxTotalSize) {
      fileErrors.push({ key: 'err.fileTotal' });
      break;
    }
    files.push(f);
    known.add(fileKey(f));
    total += f.size;
    added += 1;
  }

  setErrors('files', fileErrors);
  renderFiles();
  if (fileErrors.length) play('error');
  else if (added) play('file');
}

function removeFile(index, row) {
  const finish = () => {
    files.splice(index, 1);
    setErrors('files', []);
    renderFiles();
    play('remove');
    // фокус — на следующую кнопку удаления или на «выбрать файлы»
    const buttons = fileList.querySelectorAll('.file-item__remove');
    (buttons[Math.min(index, buttons.length - 1)] || fileBtn).focus();
  };
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return finish();
  row.classList.add('is-removing');
  setTimeout(finish, 180);
}

function renderFiles() {
  fileList.replaceChildren(
    ...files.map((f, i) => {
      const li = document.createElement('li');
      li.className = 'file-item';
      li.innerHTML = `
        <svg class="icon" aria-hidden="true"><use href="#i-file"/></svg>
        <span class="file-item__name"></span>
        <span class="file-item__size"></span>
        <button class="icon-btn file-item__remove" type="button">
          <svg class="icon" aria-hidden="true"><use href="#i-trash"/></svg>
        </button>`;
      // имя файла — только через textContent, никакого HTML из пользовательских данных
      li.querySelector('.file-item__name').textContent = f.name;
      li.querySelector('.file-item__name').title = f.name;
      li.querySelector('.file-item__size').textContent = formatSize(f.size);
      const btn = li.querySelector('.file-item__remove');
      btn.setAttribute('aria-label', t('form.fileRemove', { name: f.name }));
      btn.addEventListener('click', () => removeFile(i, li));
      return li;
    })
  );
  const total = files.reduce((s, f) => s + f.size, 0);
  fileTotal.textContent = files.length > 1 ? t('form.filesTotal', { n: files.length, size: formatSize(total) }) : '';
}

function initDropzone(zone, { openOnDrop = false } = {}) {
  let depth = 0;
  zone.addEventListener('dragenter', (e) => {
    if (!e.dataTransfer?.types.includes('Files')) return;
    e.preventDefault();
    depth += 1;
    zone.classList.add('is-dragover');
  });
  zone.addEventListener('dragover', (e) => {
    if (!e.dataTransfer?.types.includes('Files')) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  });
  zone.addEventListener('dragleave', () => {
    depth = Math.max(0, depth - 1);
    if (!depth) zone.classList.remove('is-dragover');
  });
  zone.addEventListener('drop', (e) => {
    e.preventDefault();
    depth = 0;
    zone.classList.remove('is-dragover');
    if (!e.dataTransfer?.files.length) return;
    if (openOnDrop) openQuote();
    addFiles(e.dataTransfer.files);
  });
}

/* ------------------------------ Проверка ------------------------------ */
const FIELD_INPUTS = {
  name: () => form.elements.name,
  phone: () => form.elements.phone,
  email: () => form.elements.email,
  consent: () => form.elements.consent,
  files: () => null,
};

function setErrors(field, list) {
  if (list.length) errors[field] = list;
  else delete errors[field];
  renderErrors(field);
}

function renderErrors(field) {
  const box = document.getElementById(`q-${field}-err`);
  const input = FIELD_INPUTS[field]?.();
  const list = errors[field] || [];
  if (box) box.textContent = list.map((e) => t(e.key, e.vars)).join(' · ');
  if (input) {
    input.setAttribute('aria-invalid', String(list.length > 0));
    if (list.length) input.setAttribute('aria-describedby', box.id);
    else input.removeAttribute('aria-describedby');
    if (field === 'consent') input.closest('.consent').classList.toggle('is-invalid', list.length > 0);
  }
}

function validate() {
  const v = (name) => form.elements[name].value.trim();
  const check = {
    name: v('name') ? [] : [{ key: 'err.required' }],
    phone: !v('phone') ? [{ key: 'err.required' }] : v('phone').replace(/\D/g, '').length < 10 ? [{ key: 'err.phone' }] : [],
    email: v('email') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email')) ? [{ key: 'err.email' }] : [],
    consent: form.elements.consent.checked ? [] : [{ key: 'err.consent' }],
  };
  Object.entries(check).forEach(([field, list]) => setErrors(field, list));
  const firstInvalid = ['name', 'phone', 'email', 'consent'].find((f) => check[f].length);
  if (firstInvalid) FIELD_INPUTS[firstInvalid]().focus();
  return !firstInvalid;
}

/* ------------------------------ Состояние ------------------------------ */
function setStatus(key, vars, isError = false) {
  status = key ? { key, vars, isError } : null;
  renderStatus();
}
function renderStatus() {
  statusEl.textContent = status ? t(status.key, status.vars) : '';
  statusEl.classList.toggle('is-error', Boolean(status?.isError));
}

function setSending(state, percent = 0) {
  sending = state;
  form.classList.toggle('is-sending', state);
  submitBtn.disabled = state;
  form.setAttribute('aria-busy', String(state));
  progressBar.style.width = `${percent}%`;
  submitText.textContent = state ? t('form.sending', { p: percent }) : t('form.submit');
}

/* ------------------------------ Отправка ------------------------------ */
function submit() {
  const data = new FormData();
  ['name', 'company', 'phone', 'email', 'service', 'message', 'website'].forEach((name) => {
    data.append(name, form.elements[name].value.trim());
  });
  data.append('consent', form.elements.consent.checked ? 'true' : 'false');
  data.append('lang', getLang());
  files.forEach((f) => data.append('files', f, f.name));

  setStatus(null);
  setSending(true, 0);

  // XHR, а не fetch — ради прогресса загрузки файлов
  const xhr = new XMLHttpRequest();
  xhr.open('POST', '/api/contact');
  xhr.responseType = 'json';
  xhr.upload.addEventListener('progress', (e) => {
    if (e.lengthComputable) setSending(true, Math.min(99, Math.round((e.loaded / e.total) * 100)));
  });
  xhr.addEventListener('load', () => {
    const res = xhr.response || {};
    if (xhr.status >= 200 && xhr.status < 300 && res.ok) {
      setSending(true, 100);
      setTimeout(() => {
        setSending(false);
        showSuccess(res.id);
      }, 250);
      return;
    }
    setSending(false);
    play('error');
    if (xhr.status === 413) return setStatus('err.tooLarge', { email: CONTACT_EMAIL }, true);
    if (xhr.status === 422 && Array.isArray(res.fields)) return applyServerErrors(res.fields);
    setStatus('err.network', { email: CONTACT_EMAIL }, true);
  });
  xhr.addEventListener('error', () => {
    setSending(false);
    play('error');
    setStatus('err.network', { email: CONTACT_EMAIL }, true);
  });
  xhr.send(data);
}

function applyServerErrors(list) {
  const map = { required: 'err.required', phone: 'err.phone', email: 'err.email', consent: 'err.consent',
    file_type: 'err.fileType', file_size: 'err.fileSize', file_count: 'err.fileCount', file_total: 'err.fileTotal' };
  const grouped = {};
  list.forEach((e) => {
    if (!FIELD_INPUTS[e.field]) return;
    (grouped[e.field] ||= []).push({ key: map[e.code] || 'err.form', vars: { name: e.name } });
  });
  Object.entries(grouped).forEach(([field, errs]) => setErrors(field, errs));
  setStatus('err.form', null, true);
}

function showSuccess(id) {
  lastRequestId = id;
  successText.textContent = t('form.successText', { id });
  form.hidden = true;
  success.hidden = false;
  success.focus();
  play('success');
}

function resetForm() {
  form.reset();
  files = [];
  errors = {};
  lastRequestId = null;
  ['name', 'phone', 'email', 'consent', 'files'].forEach(renderErrors);
  renderFiles();
  setStatus(null);
  setSending(false);
  form.hidden = false;
  success.hidden = true;
}

/* ------------------------------ Открытие ------------------------------ */
export function openQuote(service, { pickFiles = false } = {}) {
  if (!form.hidden && !dialog.open) setStatus(null);
  if (service !== undefined) form.elements.service.value = service || '';
  if (!dialog.open) {
    play('open');
    openModal(dialog, { focus: form.hidden ? success : form.elements.name });
  }
  // Выбор файла — в том же клике пользователя, иначе браузер не откроет диалог
  if (pickFiles) fileInput.click();
}

export function initForm() {
  setupModal(dialog);

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-quote]');
    if (!trigger) return;
    openQuote(undefined, { pickFiles: trigger.dataset.openQuote === 'files' });
  });

  fileBtn.addEventListener('click', () => fileInput.click());
  fileInput.addEventListener('change', () => {
    if (fileInput.files.length) addFiles(fileInput.files);
    fileInput.value = ''; // чтобы тот же файл можно было выбрать снова после удаления
  });

  initDropzone(form.querySelector('[data-dropzone="form"]'));
  initDropzone(document.querySelector('[data-dropzone="cta"]'), { openOnDrop: true });
  // Файл, брошенный мимо зоны, не должен открываться в браузере вместо сайта
  window.addEventListener('dragover', (e) => e.preventDefault());
  window.addEventListener('drop', (e) => e.preventDefault());

  // Ошибка поля снимается, как только пользователь начинает его исправлять
  form.addEventListener('input', (e) => {
    const field = e.target.name;
    if (errors[field]) setErrors(field, []);
    if (status?.isError && !Object.keys(errors).length) setStatus(null);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (sending) return;
    if (!validate()) {
      play('error');
      setStatus('err.form', null, true);
      return;
    }
    submit();
  });

  document.getElementById('quote-again').addEventListener('click', () => {
    resetForm();
    form.elements.name.focus();
  });

  // После успешной отправки следующее открытие начинается с чистой формы
  dialog.addEventListener('close', () => {
    if (!success.hidden) resetForm();
  });

  onLangChange(() => {
    renderFiles();
    Object.keys(errors).forEach(renderErrors);
    renderStatus();
    if (!sending) submitText.textContent = t('form.submit');
    if (lastRequestId) successText.textContent = t('form.successText', { id: lastRequestId });
  });
}
