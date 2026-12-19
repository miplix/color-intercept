/* Помощь: перед каждой картиной игрок выбирает одну из трёх или идёт без неё. Действует только на эту картину. */
window.CI = window.CI || {};
CI.upgrades = (() => {
  'use strict';
  const LIST = [
    { id: 'wide',    icon: '🖌', name: 'Wide brush',    text: 'Platform is 30% wider' },
    { id: 'magnet',  icon: '🧲', name: 'Magnet',        text: 'Colors you need drift toward you' },
    { id: 'solvent', icon: '🧴', name: 'Solvent',       text: 'Two mistakes are forgiven' },
    { id: 'slow',    icon: '🍯', name: 'Thick paint',   text: 'Blocks fall 16% slower' },
    { id: 'time',    icon: '⏳', name: 'Patience',      text: '40% more time for every color' },
    { id: 'rainbow', icon: '🌈', name: 'Rainbow drops', text: 'More star blocks that fit any recipe' },
    { id: 'bottle',  icon: '🧪', name: 'Big bottle',    text: 'Color powers last 80% longer' },
    { id: 'gold',    icon: '✨', name: 'Gold leaf',     text: 'Finished colors score 60% more' },
    { id: 'heal',    icon: '❤️', name: 'Fresh start',   text: 'Restore 50 health right now' }
  ];
  const POWER = 2;                         // сила помощи: правила игры умножают её на свою долю
  const level = {};                        // 0 — не выбрана, POWER — действует
  let last = null;                         // что выбирали в прошлый раз — сразу то же самое не предлагаем
  function reset(id) { LIST.forEach(u => { level[u.id] = u.id === id ? POWER : 0; }); }
  function offer(hp, only) {               // лечение предлагается, только когда оно нужно; only — выбор для новичка
    const free = LIST.filter(u => (only ? only.indexOf(u.id) >= 0 : u.id !== last) && (u.id !== 'heal' || hp <= 60)), out = [];
    while (out.length < 3 && free.length) out.push(free.splice((Math.random() * free.length) | 0, 1)[0]);
    return out;
  }
  function take(id) { reset(id); last = id; }
  function active() { return LIST.find(u => level[u.id] > 0 && u.id !== 'heal') || null; }
  reset();
  return { LIST, level, reset, offer, take, active };
})();
