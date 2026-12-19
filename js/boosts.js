/* Силы цветов: смешанный цвет заряжает силу. Её включают кликом или пробелом,
   а неиспользованная срабатывает сама, когда готов следующий цвет.
   Тройные цвета дают редкие силы: они мощнее и делают раму картины богаче. */
window.CI = window.CI || {};
CI.boosts = (() => {
  'use strict';
  const KINDS = {
    burn:     { icon: '🔥', name: 'BURN',     text: 'wrong paints are gone' },
    shine:    { icon: '☀️', name: 'SHINE',    text: 'a much wider brush', time: 6 },
    freeze:   { icon: '❄️', name: 'FREEZE',   text: 'everything slows down', time: 5 },
    juice:    { icon: '🍊', name: 'JUICE',    text: 'double points', time: 8 },
    grow:     { icon: '🌿', name: 'GROW',     text: 'health is back' },
    magic:    { icon: '🔮', name: 'MAGIC',    text: 'wrong paints become stars' },
    inferno:  { icon: '🌋', name: 'INFERNO',  text: 'no wrong paints for a while', time: 6, rare: true },
    gild:     { icon: '👑', name: 'GILD',     text: 'triple points', time: 10, rare: true },
    bloom:    { icon: '🌸', name: 'BLOOM',    text: 'lots of health and one mistake forgiven', rare: true },
    tide:     { icon: '🌊', name: 'TIDE',     text: 'right paints flow to your brush', time: 7, rare: true },
    stardust: { icon: '💫', name: 'STARDUST', text: 'time stands still', time: 6, rare: true },
    muse:     { icon: '🦋', name: 'MUSE',     text: 'the next color mixes itself', rare: true }
  };
  const BY_COLOR = Object.keys(KINDS);               // порядок тот же, что у CI.palette.TARGETS
  const left = {};                                   // сколько секунд ещё действует каждая сила
  BY_COLOR.forEach(id => { if (KINDS[id].time) left[id] = 0; });
  let slot = null;

  function reset() { slot = null; for (const k in left) left[k] = 0; }
  function charge(target, kind) {                    // возвращает прежнюю силу, если её не успели включить
    const old = slot, n = kind ? BY_COLOR.indexOf(kind) : target;   // kind — в уроках сила не зависит от цвета
    slot = { kind: BY_COLOR[n], hex: CI.palette.TARGETS[n].hex };
    return old;
  }
  function take() { const s = slot; slot = null; return s; }
  function start(s, longer) { const k = KINDS[s.kind]; if (k.time) left[s.kind] = Math.max(left[s.kind], k.time * longer); }
  function tick(dt) { for (const k in left) if (left[k] > 0) left[k] = Math.max(0, left[k] - dt); }
  return { KINDS, left, reset, charge, take, start, tick, get slot() { return slot; } };
})();
