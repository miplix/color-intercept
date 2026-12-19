/* Картина на мольберте: настоящая картина проступает мазками.
   Смешанный цвет открывает те места, где такой цвет есть на самой картине. */
window.CI = window.CI || {};
CI.painting = (() => {
  'use strict';
  const TAU = Math.PI * 2, CW = 1200, GX = 36, PAD = 54;
  const MUD = ['#6A5B43', '#5A5348', '#70603F'];
  const R = (a, b) => a + Math.random() * (b - a);
  const rgbOf = hex => { const n = parseInt(hex.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const chroma = (r, g, b) => [(r - g) / 255, ((r + g) / 2 - b) / 255, (r + g + b) / 765];
  const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

  function create(pic, total) {
    const cv = canvas(CW, 800), frameCv = canvas(10, 10);
    let c = null, ref = null, soft = null, bare = null, cells = [], open = [], mud = [], gw = 1, gh = 1, phase = R(0, TAU);
    const pending = [], queue = [];
    let index = 0, details = 0, chosen = [], settle = 0, focus = 0.5;

    function setup() {                               // картинка загрузилась — готовим холст
      const im = pic.img, h = Math.round(CW * im.naturalHeight / im.naturalWidth);
      cv.height = h; c = cv.getContext('2d'); c.lineCap = 'round';
      const full = canvas(CW, h); full.getContext('2d').drawImage(im, 0, 0, CW, h);
      const tiny = canvas(40, Math.max(1, Math.round(40 * h / CW))); tiny.getContext('2d').drawImage(full, 0, 0, tiny.width, tiny.height);
      const blur = canvas(CW, h), bx = blur.getContext('2d'); bx.imageSmoothingQuality = 'high'; bx.drawImage(tiny, 0, 0, CW, h);
      ref = c.createPattern(full, 'no-repeat'); soft = c.createPattern(blur, 'no-repeat'); cv.__full = full;
      c.fillStyle = '#1E263B'; c.fillRect(0, 0, CW, h);              // тёмный холст: краска на нём зажигается
      c.globalAlpha = 0.09; c.drawImage(full, 0, 0); c.globalAlpha = 1;   // едва заметный набросок
      const blank = canvas(CW, h); blank.getContext('2d').drawImage(cv, 0, 0); bare = c.createPattern(blank, 'no-repeat');
      const GY = Math.max(8, Math.round(GX * h / CW)), g = canvas(GX, GY), gc = g.getContext('2d', { willReadFrequently: true });
      gc.drawImage(full, 0, 0, GX, GY);
      const d = gc.getImageData(0, 0, GX, GY).data; gw = CW / GX; gh = h / GY;
      for (let y = 0; y < GY; y++) for (let x = 0; x < GX; x++) { const i = (y * GX + x) * 4; cells.push({ x: (x + 0.5) * gw, y: (y + 0.5) * gh, k: chroma(d[i], d[i + 1], d[i + 2]) }); }
      drawFrame(); pending.splice(0).forEach(f => f());
    }
    const when = f => { if (c) f(); else pending.push(f); };
    if (pic.img.complete && pic.img.naturalWidth) setup(); else pic.img.addEventListener('load', setup, { once: true });

    function drawFrame() {
      frameCv.width = CW + PAD * 2; frameCv.height = cv.height + PAD * 2;
      CI.frame.draw(frameCv.getContext('2d'), CW, cv.height, PAD, details);
    }
    function stroke(s, style, alpha) {
      c.strokeStyle = style; c.globalAlpha = alpha; c.lineWidth = s.w;
      const dx = Math.cos(s.a) * s.l / 2, dy = Math.sin(s.a) * s.l / 2;
      c.beginPath(); c.moveTo(s.x - dx, s.y - dy); c.quadraticCurveTo(s.x - dy * s.b, s.y + dx * s.b, s.x + dx, s.y + dy); c.stroke();
    }
    function strokesFor(list, per, size) {           // мазки ложатся по плавному течению, как у живописца
      const out = [];
      list.forEach(q => { for (let i = 0; i < per; i++) {
        const x = q.x + R(-0.4, 0.4) * gw, y = q.y + R(-0.4, 0.4) * gh;
        out.push({ x, y, a: Math.sin(x * 0.0042 + phase) * 0.8 + Math.cos(y * 0.0061 - phase) * 0.7, l: gw * size * R(1.1, 1.9), w: gh * size * R(0.75, 1.15), b: R(-0.25, 0.25) });
      } });
      return out;
    }
    return {
      cv, frameCv, pic, total, pad: PAD,
      get index() { return index; }, get complete() { return index >= total; }, get details() { return details; },
      get focus() { return focus; },
      get ratio() { return (CW + PAD * 2) / (cv.height + PAD * 2); },
      /* новый заказ: выбираем ещё не открытые места, самые близкие к этому цвету; сложный цвет открывает больше */
      plan(hex, parts) {
        when(() => {
          const t = chroma(...rgbOf(hex)), left = total - index;
          const n = left <= 1 ? cells.length : Math.round(cells.length * parts / (parts + (left - 1) * 2.1));
          const far = q => Math.hypot(q.k[0] - t[0], q.k[1] - t[1]) + Math.abs(q.k[2] - t[2]) * 0.25;
          let seed = cells[0], bs = 1e9; cells.forEach(q => { const f = far(q) + Math.random() * 0.12; if (f < bs) { bs = f; seed = q; } });
          chosen = cells.map(q => ({ q, f: far(q) + Math.hypot(q.x - seed.x, q.y - seed.y) / CW * 0.35 })).sort((a, b) => a.f - b.f).slice(0, n).map(o => o.q);
        });
      },
      /* поймали часть рецепта: размытый подмалёвок */
      underpaint(hex, share) { when(() => { queue.push({ list: strokesFor(chosen.filter(() => Math.random() < share), 1, 1.1), i: 0, tint: hex, style: soft }); }); },
      /* краска готова: эти места картины написаны начисто */
      finishPart() {
        when(() => {
          queue.push({ list: strokesFor(chosen, 1, 1.1).concat(strokesFor(chosen, 3, 0.75)), i: 0, style: ref });
          if (mud.length) { mud.forEach(m => queue.push(m)); mud = []; }            // верный цвет смывает всю муть
          open = open.concat(chosen); const gone = new Set(chosen); cells = cells.filter(q => !gone.has(q)); chosen = [];
        });
        index++;
      },
      prefill(list) { when(() => { list.forEach(hex => { this.plan(hex, 2); this.finishPart(); }); while (queue.length) this.tick(1); }); },   // для меню: картина уже начата
      decorate() { details++; if (c) drawFrame(); return CI.frame.name(details); },
      /* ошибка: кусок картины мутнеет, пока не смешан следующий верный цвет */
      blot(fx) {
        when(() => {
          const painted = open.length > 0, from = painted ? open : cells;
          if (!from.length) return;
          const at = painted ? from[Math.floor(Math.random() * from.length)] : { x: fx * CW, y: R(0.3, 0.7) * cv.height };
          const near = from.map(q => ({ q, d: Math.hypot(q.x - at.x, q.y - at.y) })).sort((a, b) => a.d - b.d).slice(0, Math.round(GX * GX * 0.07)).map(o => o.q);
          const strokes = strokesFor(near, 1, 1.15);
          queue.push({ list: strokes, i: 0, style: MUD[Math.floor(Math.random() * MUD.length)], alpha: 0.55 });
          mud.push({ list: strokes.map(k => Object.assign({}, k, { w: k.w * 1.6, l: k.l * 1.35 })), i: 0, style: painted ? ref : bare });   // те же мазки, но шире: следов не остаётся
        });
      },
      tick(dt) {
        if (!c) return;
        const q = queue[0];
        if (q) {
          if (!q.i && q.list.length) focus = q.list.reduce((n, k) => n + k.x, 0) / q.list.length / CW;   // фон на телефоне едет туда, где ложится краска
          const end = Math.min(q.list.length, q.i + Math.max(2, Math.ceil(dt * (queue.length > 1 ? 900 : Math.max(260, q.list.length * 1.1)))));
          for (; q.i < end; q.i++) { stroke(q.list[q.i], q.style, q.alpha || 0.95); if (q.tint) stroke(q.list[q.i], q.tint, 0.28); }
          c.globalAlpha = 1; if (q.i >= q.list.length) queue.shift();
        } else if (index >= total && settle < 40) { settle++; c.globalAlpha = 0.14; c.drawImage(cv.__full, 0, 0); c.globalAlpha = 1; }   // последние просветы затягиваются
      },
      flush() { if (!c) return; while (queue.length) this.tick(1); if (index >= total) { settle = 40; c.drawImage(cv.__full, 0, 0); } },
      framed(w) {                                    // картина вместе с рамой — для экрана конца и сохранения
        this.flush();
        const o = canvas(w, Math.round(w / this.ratio)), x = o.getContext('2d'), k = w / (CW + PAD * 2);
        x.drawImage(frameCv, 0, 0, o.width, o.height); x.drawImage(cv, PAD * k, PAD * k, CW * k, cv.height * k);
        return o;
      },
      save() {
        this.framed(CW + PAD * 2).toBlob(blob => {
          if (!blob) return;
          const a = document.createElement('a'), u = URL.createObjectURL(blob);
          a.href = u; a.download = 'color-intercept-' + pic.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.png';
          document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000);
        }, 'image/png');
      },
      /* На игровых сайтах скачивание из рамки запрещено — там картина копируется в буфер обмена */
      copy() {
        const png = new Promise((ok, no) => this.framed(CW + PAD * 2).toBlob(b => b ? ok(b) : no(new Error('no image')), 'image/png'));
        return navigator.clipboard.write([new ClipboardItem({ 'image/png': png })]);
      }
    };
  }
  return { create };
})();
