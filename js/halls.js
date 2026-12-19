/* Прохождение музея: какие залы открыты, звёзды картин и место, с которого можно продолжить.
   Хранится в браузере игрока, ключ не меняется от версии к версии. */
window.CI = window.CI || {};
CI.halls = (() => {
  'use strict';
  const HALLS = window.CI_HALLS, KEY = 'colorIntercept.museum', SIZE = HALLS[0].pictures.length;
  const save = { v: 1, stars: {}, best: [], point: [], last: 0 };
  try {
    const old = JSON.parse(window.localStorage.getItem(KEY));
    if (old && old.v === 1) Object.keys(save).forEach(k => { if (old[k] !== undefined && old[k] !== null) save[k] = old[k]; });
  } catch (e) { /* без сохранения */ }
  function write() { try { window.localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) { /* без сохранения */ } }

  const stars = p => save.stars[p.file] || 0;
  const done = n => HALLS[n].pictures.every(stars);
  const isOpen = n => n === 0 || done(n - 1) || HALLS[n].pictures.some(stars);
  const isPictureOpen = (n, no) => isOpen(n) && (no === 1 || stars(HALLS[n].pictures[no - 2]) > 0);
  const hallStars = n => HALLS[n].pictures.reduce((s, p) => s + stars(p), 0);
  /* Первая ещё не собранная картина зала; всё собрано — снова первая */
  function nextPicture(n) { const i = HALLS[n].pictures.findIndex(p => !stars(p)); return i < 0 ? 1 : i + 1; }

  function finish(n, no, got) {                       // хранится лучшая попытка каждой картины
    const p = HALLS[n].pictures[no - 1]; save.stars[p.file] = Math.max(stars(p), got); write();
  }
  /* Точка продолжения: счёт, улучшения и сложность на начало картины */
  function setPoint(n, no, data) { (save.point[n] = save.point[n] || [])[no] = data; save.last = n; write(); }
  function point(n, no) { return save.point[n] && save.point[n][no] || null; }
  function record(n, score) { const r = score > (save.best[n] || 0); if (r) { save.best[n] = score; write(); } return r; }
  function current() { let n = Math.min(save.last, HALLS.length - 1); if (done(n) && n + 1 < HALLS.length) n++; return isOpen(n) ? n : 0; }

  /* Из скольких капель будет цвет: доля тройных задана для каждой картины зала и распределена ровно */
  function drops(n, no, i) {
    const share = HALLS[n].triple[no - 1];
    return Math.floor((i + 1) * share) > Math.floor(i * share) ? 3 : 2;
  }
  return {
    SIZE, count: HALLS.length, rules: n => HALLS[n], stars, done, isOpen, isPictureOpen, hallStars, nextPicture, finish, setPoint, point, record,
    best: n => save.best[n] || 0, current, drops, started: () => Object.keys(save.stars).length > 0 || save.point.length > 0
  };
})();
