/**
 * Светлая / тёмная тема.
 * Начальное значение ставит inline-скрипт в <head> (без «вспышки»),
 * здесь — переключатель, сохранение выбора и слежение за системной темой,
 * пока пользователь сам ничего не выбрал.
 */
import { t, onLangChange } from './i18n.js';

const STORAGE_KEY = 'theme';
const META_COLORS = { light: '#ffffff', dark: '#0a111d' };

const root = document.documentElement;
const media = window.matchMedia('(prefers-color-scheme: dark)');

export function getTheme() {
  return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

function hasSavedChoice() {
  try {
    return ['light', 'dark'].includes(localStorage.getItem(STORAGE_KEY));
  } catch {
    return false;
  }
}

function apply(theme) {
  root.setAttribute('data-theme', theme);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', META_COLORS[theme]);
  updateButton();
}

function updateButton() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  const dark = getTheme() === 'dark';
  btn.setAttribute('aria-label', t(dark ? 'ctl.themeToLight' : 'ctl.themeToDark'));
  btn.title = btn.getAttribute('aria-label');
}

export function toggleTheme() {
  const next = getTheme() === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem(STORAGE_KEY, next); } catch { /* ignore */ }
  apply(next);
}

export function initTheme({ onToggle } = {}) {
  apply(getTheme());

  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    toggleTheme();
    onToggle?.();
  });

  // Если пользователь не выбирал тему вручную — следуем за системой
  media.addEventListener('change', (e) => {
    if (!hasSavedChoice()) apply(e.matches ? 'dark' : 'light');
  });

  onLangChange(updateButton);
}
