/* Загрузка картин: снимки лежат в папке art/, уменьшенные для меню в art/small/, список по залам задаёт js/catalog.js.
   Большая картина качается, только когда до неё дошла очередь, вместе со следующей: игра открывается быстро. */
window.CI = window.CI || {};
CI.pictures = (() => {
  'use strict';
  const HALLS = window.CI_HALLS;
  HALLS.forEach(h => h.pictures.forEach(p => { p.img = new Image(); p.thumb = p.src || window.CI_ART['small/' + p.file]; }));
  function load(p) { if (!p.img.src) p.img.src = p.src || window.CI_ART[p.file]; return p; }
  function get(hall, no) {                                             // no — номер картины в зале, с единицы
    const p = load(HALLS[hall].pictures[no - 1]), next = HALLS[hall].pictures[no];
    if (next) { if (p.img.complete) load(next); else p.img.addEventListener('load', () => load(next), { once: true }); }
    return p;
  }
  /* Для меню: картины открытых залов по кругу */
  function forMenu(i) {
    const open = HALLS.filter((h, n) => CI.halls.isOpen(n)).reduce((a, h) => a.concat(h.pictures), []);
    return load(open[i % open.length]);
  }
  return { get, forMenu };
})();
