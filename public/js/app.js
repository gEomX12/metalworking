/**
 * Точка входа. Порядок важен: сначала язык (тексты для aria-label
 * остальных модулей), затем тема, звук, интерфейс и форма.
 *
 *   i18n.js  — словарь RU/KZ/EN и переключение языка
 *   theme.js — светлая/тёмная тема
 *   sound.js — звуковые отклики (Web Audio API)
 *   modal.js — открытие/закрытие <dialog>
 *   ui.js    — меню, слайдер, анимации появления, модалка услуги
 *   form.js  — форма заявки с файлами
 */
import { initI18n } from './i18n.js';
import { initTheme } from './theme.js';
import { initSound, play } from './sound.js';
import { initUI } from './ui.js';
import { initForm, openQuote } from './form.js';

initI18n({ onSwitch: () => play('click') });
initTheme({ onToggle: () => play('toggle') });
initSound();
initForm();
initUI({ onQuote: (service) => openQuote(service) });
