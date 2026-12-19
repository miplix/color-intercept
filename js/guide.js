/* Инструкция: три вкладки — правила, силы, помощь. Открывается из меню, с паузы и перед выбором помощи. */
window.CI = window.CI || {};
CI.guide = (() => {
  'use strict';
  const t = CI.words.t, { TARGETS, PRIMARY } = CI.palette, box = document.getElementById('guide');
  const SHAPE = ['●', '▲', '■'], TABS = [['rules', 'RULES'], ['powers', 'POWERS'], ['help', 'HELP']];
  /* Что делает сила — подробнее, чем в короткой надписи во время игры */
  const HOW = {
    burn: 'Burns all the wrong paints on the screen', shine: 'Makes your brush much wider', freeze: 'Paints fall slower',
    juice: 'Every catch scores double', grow: 'Gives back 8 health', magic: 'Turns wrong paints into stars that fit any color',
    inferno: 'Only the right paints fall', gild: 'Every catch scores triple', bloom: 'Gives back 18 health and forgives one mistake',
    tide: 'The right paints flow to your brush by themselves', stardust: 'The timer stops and paints fall slowly', muse: 'The color mixes itself at once'
  };
  const chip = c => '<i class="chip" style="background:' + PRIMARY[c] + '">' + SHAPE[c] + '</i>';
  const star = '<i class="chip" style="background:linear-gradient(135deg,' + PRIMARY.join(',') + ')">★</i>';
  const recipe = i => { const g = TARGETS[i], list = []; g.need.forEach((n, c) => { while (n--) list.push(chip(c)); });
    return '<span class="mixrow">' + list.join('') + '<b>=</b><i class="chip mix" style="background:' + g.hex + '"></i></span>'; };
  const seconds = k => k.time ? ' <u>' + t('{0} sec', k.time) + '</u>' : '';
  const how = kind => t(HOW[kind]);
  const block = (hex, title, art, ...texts) => '<section style="--hex:' + hex + '"><h3>' + t(title) + '</h3>' + art + texts.map(x => '<p>' + t(x) + '</p>').join('') + '</section>';
  const line = (hex, icon, name, text) => '<div class="line" style="--hex:' + hex + '"><em>' + icon + '</em><div><b>' + name + '</b><small>' + text + '</small></div></div>';
  const powers = ids => ids.map(id => { const k = CI.boosts.KINDS[id], g = TARGETS[Object.keys(CI.boosts.KINDS).indexOf(id)], own = g.parts > 1;
    return line(g.hex, k.icon, t(k.name) + seconds(k), how(id) + (own ? '<span class="from"><i style="background:' + g.hex + '"></i>' + t('Color: {0}', t(g.name).toLowerCase()) + '</span>' : '')); }).join('');

  const PAGES = {
    rules: () =>
      block('#4ECDC4', 'Catch the paints', '<div class="scene"><span class="fall">' + chip(1) + '</span><span class="brush"></span></div>', 'Slide your finger: the brush follows it. Catch the paints needed for the color at the top.') +
      block('#FF9B3D', 'Mix colors', '<div class="mixes">' + [3, 4, 5].map(recipe).join('') + '</div>', 'The recipe is next to the color circle. If it shows a question mark, recall the recipe yourself.') +
      block('#B4E04C', 'Rich colors: three drops', '<div class="mixes">' + [6, 7, 8, 9, 10, 11].map(recipe).join('') + '</div>', 'They appear later and bring rare powers.') +
      block('#FFE14D', 'Star drop', '<div class="mixes">' + star + '</div>', 'It fits any color. Catch it!') +
      block('#A066FF', 'Paint the picture', '<div class="parts"><i></i><i></i><i></i><i class="no"></i><i class="no"></i></div>', 'Every finished color paints a part of the picture behind the game. The strip under the recipe shows how much is done.') +
      block('#FF5A5F', 'Take care of your health', '<div class="mixes heart">♥</div>', 'A wrong paint or a late color takes health away. Finished colors and pictures give some back.', 'Letting a paint fall past the brush is fine, it is not a mistake.') +
      block('#FF9F43', 'Catch without mistakes', '<div class="mixes mult"><span>5 → <b>×2</b></span><span>10 → <b>×3</b></span><span>15 → <b>×4</b></span></div>', 'Catch 5, 10 and 15 paints in a row without a mistake and score more points.') +
      block('#D9A441', 'Stars for a picture', '<div class="rate"><span><b>★★★</b>' + t('no mistakes') + '</span><span><b>★★</b>' + t('1 or 2 mistakes') + '</span><span><b>★</b>' + t('3 mistakes or more') + '</span></div>'),
    powers: () =>
      block('#FFE14D', 'The round button at the bottom', '<div class="demo"><em>☀️</em></div>', 'You mix a color and the button lights up. Tap it to use the power.', 'If you do not tap it, the power works by itself when the next color is ready.') +
      '<h4>' + t('First powers') + '</h4><p class="note">' + t('You learn them in hall 1.') + '</p>' + powers(['shine', 'freeze', 'burn']) +
      '<h4>' + t('Powers of mixed colors') + '</h4><p class="note">' + t('Each color charges its own power.') + '</p>' + powers(['juice', 'grow', 'magic']) +
      '<h4>' + t('Rare powers') + '</h4><p class="note">' + t('They come from three-drop colors, add 15 points and make the picture frame richer.') + '</p>' + powers(['inferno', 'gild', 'bloom', 'tide', 'stardust', 'muse']),
    help: () =>
      block('#4ECDC4', 'Cards before a picture', '', 'Choose one card. It helps only on the next picture, and its icon stays at the bottom left.', 'Want it harder? Play without help and get 100 points.') +
      CI.upgrades.LIST.map(u => line('#4ECDC4', u.icon, t(u.name), t(u.text) + (u.id === 'heal' ? '. ' + t('Offered when health is low') : ''))).join('')
  };

  function open(tab) {
    box.innerHTML = '<div class="bar"><h2>' + t('HOW TO PLAY') + '</h2><button type="button" class="x" aria-label="' + t('Close') + '">✕</button><div class="tabs">' +
      TABS.map(x => '<button type="button" data-tab="' + x[0] + '" aria-pressed="' + (x[0] === tab) + '">' + t(x[1]) + '</button>').join('') + '</div></div><div class="page">' + PAGES[tab]() +
      '<button type="button" class="btn got">' + t('GOT IT') + '</button></div>';
    box.scrollTop = 0; box.classList.add('show');
  }
  function close() { box.classList.remove('show'); }
  box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.tab) open(b.dataset.tab); else close(); });
  return { open, close, how, get isOpen() { return box.classList.contains('show'); } };
})();
