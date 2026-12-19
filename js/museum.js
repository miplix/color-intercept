/* Музей на стартовом экране: три зала, в каждом пять картин. Открытую картину можно собрать ещё раз. */
window.CI = window.CI || {};
CI.museum = (() => {
  'use strict';
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const t = CI.words.t;
  const starRow = n => '★'.repeat(n) + '☆'.repeat(3 - n);

  function picture(hall, no, start) {
    const p = CI.halls.rules(hall).pictures[no - 1], got = CI.halls.stars(p), open = CI.halls.isPictureOpen(hall, no);
    const b = el('button', 'pic' + (got ? ' done' : open ? ' open' : '')); b.type = 'button'; b.disabled = !open;
    const im = new Image(); im.src = p.thumb; im.alt = ''; b.appendChild(im);
    b.appendChild(el('small', '', got ? starRow(got) : open ? '▶' : '🔒'));
    b.title = got ? t('{0} · paint it again', t(p.title) + ', ' + t(p.artist)) : t(open ? 'Paint this picture' : 'Finish the previous picture first');
    b.setAttribute('aria-label', t(got || open ? p.title : 'Locked picture'));
    b.addEventListener('click', () => start(hall, no));
    return b;
  }
  /* start(зал, номер картины) — начать игру */
  function show(box, start) {
    box.textContent = '';
    for (let n = 0; n < CI.halls.count; n++) {
      const h = CI.halls.rules(n), open = CI.halls.isOpen(n), card = el('div', 'hall' + (open ? '' : ' locked'));
      card.appendChild(el('b', '', t('HALL {0} · {1}', n + 1, t(h.name))));
      card.appendChild(el('p', '', open ? t(h.text) : t('🔒 Finish hall {0} to open', n)));
      const row = el('div', 'pics');
      for (let no = 1; no <= CI.halls.SIZE; no++) row.appendChild(picture(n, no, start));
      card.appendChild(row);
      const best = CI.halls.best(n);
      card.appendChild(el('i', '', open ? t('★ {0} of {1}', CI.halls.hallStars(n), CI.halls.SIZE * 3) + (best ? '  ·  ' + t('Best score {0}', best) : '') : ' '));
      box.appendChild(card);
    }
  }
  return { show };
})();
