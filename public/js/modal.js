/**
 * Модальные окна на нативном <dialog>: фокус внутри окна, Esc и
 * блокировка прокрутки страницы — средствами браузера.
 * Здесь — плавное открытие/закрытие и закрытие по клику на фон.
 */

const CLOSE_MS = 240;

export function openModal(dialog, { focus } = {}) {
  if (!dialog || dialog.open) return;
  dialog.showModal();
  // Следующий кадр — чтобы сработал CSS-переход из начального состояния
  requestAnimationFrame(() => dialog.classList.add('is-open'));
  (focus || dialog.querySelector('[autofocus]'))?.focus();
}

export function closeModal(dialog) {
  if (!dialog || !dialog.open || dialog.dataset.closing) return;
  dialog.dataset.closing = '1';
  dialog.classList.remove('is-open');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  setTimeout(() => {
    dialog.close();
    delete dialog.dataset.closing;
  }, reduced ? 0 : CLOSE_MS);
}

/** Общие обработчики: кнопки [data-close], клик по фону, Esc с анимацией. */
export function setupModal(dialog) {
  dialog.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) closeModal(dialog);
    // Клик по самому <dialog> (вне панели) = клик по затемнённому фону
    else if (e.target === dialog) closeModal(dialog);
  });
  dialog.addEventListener('cancel', (e) => {
    e.preventDefault(); // вместо мгновенного закрытия по Esc — плавное
    closeModal(dialog);
  });
}
