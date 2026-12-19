/* Краски и рецепты: что падает, что просят смешать, какой значок у какого цвета. */
window.CI = window.CI || {};
CI.palette = (() => {
  'use strict';
  const TAU = Math.PI * 2;
  const RED = 0, YELLOW = 1, BLUE = 2, WILD = 3;
  const PRIMARY = ['#FF5A5F', '#FFE14D', '#3F8CFF'];
  const PRIMARY_NAMES = ['red', 'yellow', 'blue'];
  // need: сколько порций красного, жёлтого и синего входит в цвет
  const TARGETS = [
    { name: 'RED',       hex: '#FF5A5F', need: [1, 0, 0] },
    { name: 'YELLOW',    hex: '#FFE14D', need: [0, 1, 0] },
    { name: 'BLUE',      hex: '#3F8CFF', need: [0, 0, 1] },
    { name: 'ORANGE',    hex: '#FF9B3D', need: [1, 1, 0] },
    { name: 'GREEN',     hex: '#46D07A', need: [0, 1, 1] },
    { name: 'PURPLE',    hex: '#A066FF', need: [1, 0, 1] },
    { name: 'VERMILION', hex: '#FF7746', need: [2, 1, 0] },
    { name: 'AMBER',     hex: '#FFC043', need: [1, 2, 0] },
    { name: 'LIME',      hex: '#B4E04C', need: [0, 2, 1] },
    { name: 'TEAL',      hex: '#2BC0C4', need: [0, 1, 2] },
    { name: 'INDIGO',    hex: '#6A6CFF', need: [1, 0, 2] },
    { name: 'MAGENTA',   hex: '#F0529C', need: [2, 0, 1] }
  ];
  TARGETS.forEach(t => { t.parts = t.need[0] + t.need[1] + t.need[2]; });

  /* drops — из скольких капель цвет; недавние цвета не повторяются */
  const BY_DROPS = { 1: [0, 1, 2], 2: [3, 4, 5], 3: [6, 7, 8, 9, 10, 11] };
  function pick(drops, recent, only) {                // only — выбирать лишь из этих цветов
    const pool = only || BY_DROPS[drops], same = recent.filter(t => pool.indexOf(t) >= 0);
    const avoid = same.slice(-Math.min(same.length, pool.length - 1, 4));
    const free = pool.filter(t => avoid.indexOf(t) < 0);
    return free[(Math.random() * free.length) | 0];
  }

  /* Значки для тех, кто плохо различает цвета: круг, треугольник, квадрат, звезда */
  function symbol(c, kind, x, y, r) {
    c.beginPath();
    if (kind === RED) c.arc(x, y, r * 0.82, 0, TAU);
    else if (kind === YELLOW) {
      c.moveTo(x, y - r); c.lineTo(x + r * 0.95, y + r * 0.72); c.lineTo(x - r * 0.95, y + r * 0.72); c.closePath();
    } else if (kind === BLUE) c.rect(x - r * 0.75, y - r * 0.75, r * 1.5, r * 1.5);
    else {
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.45 : r * 1.05;
        if (i) c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); else c.moveTo(x + Math.cos(a) * q, y + Math.sin(a) * q);
      }
      c.closePath();
    }
    c.fill();
  }
  return { RED, YELLOW, BLUE, WILD, PRIMARY, PRIMARY_NAMES, TARGETS, pick, symbol };
})();
