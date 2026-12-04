/**
 * Интерфейс страницы: шапка, мобильное меню, выпадающий список услуг,
 * слайдер первого экрана, появление блоков при скролле, «Подробнее о компании»
 * и модальное окно услуги.
 */
import { t, onLangChange } from './i18n.js';
import { openModal, setupModal } from './modal.js';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------ Шапка ------------------------------ */
function initHeader() {
  const header = document.querySelector('.header');
  const update = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  update();
  window.addEventListener('scroll', update, { passive: true });
}

/* -------------------- Мобильное меню и выпадающий список -------------------- */
function initNav() {
  const nav = document.getElementById('nav');
  const toggle = document.querySelector('.nav-toggle');
  const dropBtn = nav.querySelector('.nav__drop-btn');
  const dropdown = document.getElementById('services-menu');
  const mobile = window.matchMedia('(max-width: 1180px)');

  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', t(open ? 'nav.close' : 'nav.open'));
    nav.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) setDropdown(false);
  };
  const setDropdown = (open) => dropBtn.setAttribute('aria-expanded', String(open));

  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  dropBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    setDropdown(dropBtn.getAttribute('aria-expanded') !== 'true');
  });

  // Наведение на десктопе открывает список, уход курсора — закрывает
  const item = dropBtn.parentElement;
  let hoverTimer;
  item.addEventListener('mouseenter', () => {
    if (mobile.matches) return;
    clearTimeout(hoverTimer);
    setDropdown(true);
  });
  item.addEventListener('mouseleave', () => {
    if (mobile.matches) return;
    hoverTimer = setTimeout(() => setDropdown(false), 180);
  });

  // Клик по пункту меню закрывает меню и список
  nav.addEventListener('click', (e) => {
    if (e.target.closest('a, [data-service], [data-open-quote]')) {
      setDropdown(false);
      if (mobile.matches) setMenu(false);
    }
  });
  document.addEventListener('click', (e) => {
    if (!item.contains(e.target)) setDropdown(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (dropBtn.getAttribute('aria-expanded') === 'true') {
      setDropdown(false);
      dropBtn.focus();
    } else if (nav.classList.contains('is-open')) {
      setMenu(false);
      toggle.focus();
    }
  });
  // Стрелки внутри выпадающего списка
  dropdown.addEventListener('keydown', (e) => {
    if (!['ArrowDown', 'ArrowUp'].includes(e.key)) return;
    e.preventDefault();
    const items = [...dropdown.querySelectorAll('button, a')];
    const i = items.indexOf(document.activeElement);
    items[(i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length].focus();
  });

  setMenu(false); // проставляет переведённую подпись кнопки сразу при загрузке
  mobile.addEventListener('change', () => setMenu(false));
  onLangChange(() => setMenu(nav.classList.contains('is-open')));

  // Подсветка текущего раздела
  const links = [...nav.querySelectorAll('.nav__link[href^="#"]')];
  const targets = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.classList.toggle('is-current', a.getAttribute('href') === `#${entry.target.id}`));
      });
    },
    { rootMargin: '-45% 0px -50% 0px' }
  );
  targets.forEach((s) => spy.observe(s));
}

/* ------------------------------ Слайдер ------------------------------ */
function initHero() {
  const hero = document.querySelector('.hero');
  const slides = [...hero.querySelectorAll('.hero__slide')];
  const visuals = [...hero.querySelectorAll('.hero__visual')];
  const dots = [...hero.querySelectorAll('.hero__dot')];
  const DELAY = 7000;
  let index = 0;
  let timer = null;
  let paused = false;

  hero.style.setProperty('--hero-delay', `${DELAY}ms`);

  const go = (i) => {
    index = (i + slides.length) % slides.length;
    slides.forEach((s, n) => {
      s.classList.toggle('is-active', n === index);
      s.setAttribute('aria-hidden', String(n !== index));
    });
    visuals.forEach((v, n) => v.classList.toggle('is-active', n === index));
    dots.forEach((d, n) => {
      d.classList.toggle('is-active', n === index);
      if (n === index) d.setAttribute('aria-current', 'true');
      else d.removeAttribute('aria-current');
    });
    restart();
  };

  // Автопрокрутка выключена при prefers-reduced-motion
  const restart = () => {
    clearTimeout(timer);
    if (reducedMotion()) {
      hero.classList.remove('is-autoplay');
      return;
    }
    hero.classList.add('is-autoplay');
    // перезапуск CSS-анимации прогресса на точке
    dots.forEach((d) => { d.style.animation = 'none'; void d.offsetWidth; d.style.animation = ''; });
    if (!paused) timer = setTimeout(() => go(index + 1), DELAY);
  };

  const pause = (state) => {
    paused = state;
    hero.classList.toggle('is-paused', state);
    if (state) clearTimeout(timer);
    else restart();
  };

  dots.forEach((d, n) => d.addEventListener('click', () => go(n)));

  // Пауза при наведении, фокусе внутри и в скрытой вкладке
  hero.addEventListener('mouseenter', () => pause(true));
  hero.addEventListener('mouseleave', () => pause(false));
  hero.addEventListener('focusin', () => pause(true));
  hero.addEventListener('focusout', (e) => { if (!hero.contains(e.relatedTarget)) pause(false); });
  document.addEventListener('visibilitychange', () => pause(document.hidden));

  // Клавиатура: стрелки, когда фокус на точках
  hero.querySelector('.hero__dots').addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      go(index + (e.key === 'ArrowRight' ? 1 : -1));
      dots[index].focus();
    }
  });

  // Свайп на сенсорных экранах
  let startX = null;
  hero.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
  hero.addEventListener('touchend', (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
    startX = null;
  });

  const label = () => dots.forEach((d, n) => d.setAttribute('aria-label', t('hero.slide', { n: n + 1, total: dots.length })));
  label();
  onLangChange(label);

  go(0);
}

/* -------------------------- Появление при скролле -------------------------- */
function initReveal() {
  const items = document.querySelectorAll('.reveal');
  // Ступенчатая задержка для карточек в одной группе
  document.querySelectorAll('.reveal-group').forEach((group) => {
    [...group.querySelectorAll('.reveal')].forEach((el, i) => el.style.setProperty('--reveal-delay', `${Math.min(i, 8) * 70}ms`));
  });

  if (!('IntersectionObserver' in window) || reducedMotion()) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
  );
  items.forEach((el) => io.observe(el));
}

/* ------------------------ «Подробнее о компании» ------------------------ */
function initAbout() {
  const btn = document.getElementById('about-toggle');
  const more = document.getElementById('about-more');
  const label = btn.querySelector('[data-i18n]');
  const sync = () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    label.textContent = t(open ? 'about.less' : 'about.more');
  };
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(open));
    more.hidden = !open;
    sync();
  });
  onLangChange(sync);
}

/* --------------------------- Модалка услуги --------------------------- */
function initServiceModal({ onQuote }) {
  const dialog = document.getElementById('service-modal');
  const title = dialog.querySelector('.modal__title');
  const desc = dialog.querySelector('.svc-modal__desc');
  const list = dialog.querySelector('.svc-modal__list');
  const artUse = dialog.querySelector('.svc-modal__media use');
  const quoteBtn = document.getElementById('svc-modal-quote');
  let current = null;

  setupModal(dialog);

  const render = () => {
    if (!current) return;
    title.textContent = t(`svc.${current}.title`);
    desc.textContent = t(`svc.${current}.desc`);
    list.replaceChildren(...t(`svc.${current}.items`).map((text) => {
      const li = document.createElement('li');
      li.textContent = text;
      return li;
    }));
    artUse.setAttribute('href', `#art-${current}`);
  };

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-service]');
    if (!trigger || trigger.tagName === 'OPTION') return;
    current = trigger.dataset.service;
    render();
    openModal(dialog, { focus: quoteBtn });
  });

  quoteBtn.addEventListener('click', () => {
    dialog.classList.remove('is-open');
    dialog.close();
    onQuote?.(current);
  });

  onLangChange(render);
}

export function initUI({ onQuote }) {
  initHeader();
  initNav();
  initHero();
  initReveal();
  initAbout();
  initServiceModal({ onQuote });
}
