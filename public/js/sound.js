/**
 * Тихие звуковые отклики на Web Audio API — синтез, без аудиофайлов.
 *
 * • AudioContext создаётся лениво, при первом звуке (браузеры разрешают
 *   звук только после действия пользователя), и «будится» resume(),
 *   если браузер его приостановил.
 * • Когда вкладка скрыта, контекст приостанавливается, чтобы не тратить ресурсы.
 * • Состояние «вкл/выкл» хранится в localStorage (по умолчанию — включено, очень тихо).
 */
import { t, onLangChange } from './i18n.js';

const STORAGE_KEY = 'sound';
const MASTER_VOLUME = 0.35; // общий уровень; сами звуки ещё тише

let ctx = null;
let master = null;
let enabled = readEnabled();

function readEnabled() {
  try {
    return localStorage.getItem(STORAGE_KEY) !== 'off';
  } catch {
    return true;
  }
}

const AudioCtor = window.AudioContext || window.webkitAudioContext;
export const soundSupported = Boolean(AudioCtor);

function getContext() {
  if (!AudioCtor) return null;
  if (!ctx) {
    ctx = new AudioCtor();
    master = ctx.createGain();
    master.gain.value = MASTER_VOLUME;
    // Лёгкий срез верхов — звуки мягче и не «пищат»
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 4200;
    master.connect(filter).connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}

/** Один тон с плавной атакой и затуханием (без щелчков). */
function tone({ freq, to = freq, type = 'sine', dur = 0.08, gain = 0.05, delay = 0 }) {
  const ac = ctx;
  const start = ac.currentTime + 0.005 + delay;
  const osc = ac.createOscillator();
  const amp = ac.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (to !== freq) osc.frequency.exponentialRampToValueAtTime(to, start + dur);

  amp.gain.setValueAtTime(0.0001, start);
  amp.gain.exponentialRampToValueAtTime(gain, start + Math.min(0.012, dur / 4));
  amp.gain.exponentialRampToValueAtTime(0.0001, start + dur);

  osc.connect(amp).connect(master);
  osc.start(start);
  osc.stop(start + dur + 0.02);
}

/** Набор звуков. Каждый — пара коротких тонов, громкость ≈ 3–5 % от максимума. */
const SOUNDS = {
  // Тихий тактильный клик: переключение языка
  click() {
    tone({ freq: 1500, to: 900, type: 'triangle', dur: 0.035, gain: 0.05 });
  },
  // Переключение темы / звука: два мягких тона
  toggle() {
    tone({ freq: 620, dur: 0.06, gain: 0.04 });
    tone({ freq: 930, dur: 0.08, gain: 0.035, delay: 0.05 });
  },
  // Открытие формы: короткий восходящий «вжик»
  open() {
    tone({ freq: 380, to: 720, dur: 0.14, gain: 0.04 });
  },
  // Файл добавлен
  file() {
    tone({ freq: 1180, type: 'triangle', dur: 0.05, gain: 0.04 });
    tone({ freq: 1580, type: 'triangle', dur: 0.07, gain: 0.035, delay: 0.045 });
  },
  // Файл удалён
  remove() {
    tone({ freq: 700, to: 420, type: 'triangle', dur: 0.07, gain: 0.035 });
  },
  // Заявка отправлена: мягкий аккорд до-ми-соль
  success() {
    [523.25, 659.25, 783.99].forEach((f, i) => tone({ freq: f, dur: 0.32, gain: 0.04, delay: i * 0.075 }));
  },
  // Ошибка: один низкий приглушённый тон
  error() {
    tone({ freq: 240, to: 200, dur: 0.16, gain: 0.04 });
  },
};

export function play(name) {
  if (!enabled || !SOUNDS[name]) return;
  if (!getContext()) return;
  try {
    SOUNDS[name]();
  } catch {
    /* звук не критичен — молча пропускаем */
  }
}

export function isSoundOn() {
  return enabled;
}

function updateButton() {
  const btn = document.getElementById('sound-toggle');
  if (!btn) return;
  btn.setAttribute('aria-pressed', String(enabled));
  btn.setAttribute('aria-label', t(enabled ? 'ctl.soundOn' : 'ctl.soundOff'));
  btn.title = btn.getAttribute('aria-label');
}

export function initSound() {
  const btn = document.getElementById('sound-toggle');
  if (!soundSupported) {
    btn?.remove();
    return;
  }

  updateButton();
  btn?.addEventListener('click', () => {
    enabled = !enabled;
    try { localStorage.setItem(STORAGE_KEY, enabled ? 'on' : 'off'); } catch { /* ignore */ }
    updateButton();
    if (enabled) play('toggle'); // подтверждаем, что звук включился
  });

  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    if (document.hidden) ctx.suspend().catch(() => {});
    // resume() — при следующем звуке, внутри действия пользователя
  });

  onLangChange(updateButton);
}
