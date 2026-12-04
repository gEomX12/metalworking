(() => {
  'use strict';

  // ----- Мобильное меню -----
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('nav');

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    nav.classList.toggle('is-open', open);
  }

  toggle.addEventListener('click', () => {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });
  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMenu(false);
  });

  // ----- Подсветка текущего раздела в меню -----
  const links = new Map(
    [...nav.querySelectorAll('a[href^="#"]')].map((a) => [a.getAttribute('href').slice(1), a])
  );
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const link = links.get(entry.target.id);
        if (link && entry.isIntersecting) {
          links.forEach((l) => l.classList.remove('is-current'));
          link.classList.add('is-current');
        }
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  links.forEach((_, id) => {
    const section = document.getElementById(id);
    if (section) observer.observe(section);
  });

  // ----- Фильтр портфолио -----
  const filters = document.querySelectorAll('.filter');
  const works = document.querySelectorAll('.work');
  filters.forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.dataset.filter;
      filters.forEach((b) => b.classList.toggle('is-active', b === btn));
      works.forEach((w) => {
        w.hidden = value !== 'all' && w.dataset.category !== value;
      });
    });
  });

  // ----- Форма заявки -----
  const form = document.getElementById('contact-form');
  const status = form.querySelector('.form__status');
  const submit = form.querySelector('.form__submit');

  function setStatus(text, type) {
    status.textContent = text;
    status.className = 'form__status' + (type ? ' is-' + type : '');
  }

  function validate() {
    let firstInvalid = null;
    form.querySelectorAll('input, textarea, select').forEach((el) => {
      if (el.name === 'website') return;
      let ok = el.checkValidity();
      if (ok && el.name === 'phone') ok = el.value.replace(/\D/g, '').length >= 10;
      if (ok && el.required && el.type !== 'checkbox') ok = el.value.trim() !== '';
      el.classList.toggle('is-invalid', !ok);
      el.setAttribute('aria-invalid', String(!ok));
      if (!ok && !firstInvalid) firstInvalid = el;
    });
    if (firstInvalid) firstInvalid.focus();
    return !firstInvalid;
  }

  form.addEventListener('input', (e) => {
    if (e.target.classList.contains('is-invalid')) {
      e.target.classList.remove('is-invalid');
      e.target.removeAttribute('aria-invalid');
    }
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validate()) {
      setStatus('Проверьте заполнение отмеченных полей.', 'err');
      return;
    }

    const data = Object.fromEntries(new FormData(form));
    data.consent = form.elements.consent.checked;

    submit.disabled = true;
    setStatus('Отправляем…');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || 'Ошибка сервера');
      form.reset();
      setStatus('Спасибо! Заявка принята, мы свяжемся с вами в ближайшее время.', 'ok');
    } catch (err) {
      setStatus('Не удалось отправить заявку: ' + err.message + '. Попробуйте позвонить нам.', 'err');
    } finally {
      submit.disabled = false;
    }
  });

  // ----- Год в футере -----
  document.getElementById('year').textContent = new Date().getFullYear();
})();
