/* Рама картины: чем больше редких сил пустил в ход игрок, тем она богаче. */
window.CI = window.CI || {};
CI.frame = (() => {
  'use strict';
  const TAU = Math.PI * 2;
  const STYLES = [
    { name: 'wooden frame', tones: ['#3A2A1E', '#6B4B33', '#8A6546', '#2A1D14'] },
    { name: 'walnut frame', tones: ['#2B1710', '#5A2F1E', '#7E4A30', '#1C0E09'], line: '#D9A94A' },
    { name: 'silver frame', tones: ['#6E7682', '#C9D1DB', '#F3F6FA', '#59616C'], line: '#FFFFFF' },
    { name: 'golden frame', tones: ['#7A5314', '#D9A441', '#FFE9A8', '#5E3E0C'], line: '#FFF3C9' },
    { name: 'royal frame',  tones: ['#7A5314', '#E0AC45', '#FFF0B8', '#5E3E0C'], line: '#FFF3C9', royal: true }
  ];
  const style = level => STYLES[Math.min(level, STYLES.length - 1)];
  /* рисует раму толщиной pad вокруг поля w×h; начало координат — внешний угол рамы */
  function draw(c, w, h, pad, level) {
    const s = style(level), W = w + pad * 2, H = h + pad * 2;
    const side = (x0, y0, x1, y1, pts) => {
      const g = c.createLinearGradient(x0, y0, x1, y1);
      g.addColorStop(0, s.tones[0]); g.addColorStop(0.28, s.tones[1]); g.addColorStop(0.46, s.tones[2]); g.addColorStop(0.62, s.tones[1]); g.addColorStop(1, s.tones[3]);
      c.fillStyle = g; c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); c.fill();
    };
    side(0, 0, 0, pad, [[0, 0], [W, 0], [W - pad, pad], [pad, pad]]);
    side(0, H, 0, H - pad, [[0, H], [W, H], [W - pad, H - pad], [pad, H - pad]]);
    side(0, 0, pad, 0, [[0, 0], [pad, pad], [pad, H - pad], [0, H]]);
    side(W, 0, W - pad, 0, [[W, 0], [W - pad, pad], [W - pad, H - pad], [W, H]]);
    if (s.line) { c.strokeStyle = s.line; c.lineWidth = pad * 0.07; c.strokeRect(pad * 0.88, pad * 0.88, W - pad * 1.76, H - pad * 1.76); c.globalAlpha = 0.5; c.strokeRect(pad * 0.2, pad * 0.2, W - pad * 0.4, H - pad * 0.4); c.globalAlpha = 1; }
    if (level >= 3) {                                // резные бусины по всей раме
      const step = pad * 0.62, bead = (x, y) => { c.fillStyle = '#6A470F'; c.beginPath(); c.arc(x, y + pad * 0.03, pad * 0.17, 0, TAU); c.fill(); c.fillStyle = '#FFE08A'; c.beginPath(); c.arc(x, y, pad * 0.14, 0, TAU); c.fill(); c.fillStyle = '#FFFBE8'; c.beginPath(); c.arc(x - pad * 0.04, y - pad * 0.05, pad * 0.045, 0, TAU); c.fill(); };
      const nx = Math.round((W - pad * 2) / step), ny = Math.round((H - pad * 2) / step);
      for (let i = 1; i < nx; i++) { const x = pad + (W - pad * 2) * i / nx; bead(x, pad / 2); bead(x, H - pad / 2); }
      for (let i = 1; i < ny; i++) { const y = pad + (H - pad * 2) * i / ny; bead(pad / 2, y); bead(W - pad / 2, y); }
    }
    if (s.royal) [[0, 0, '#D8314F'], [1, 0, '#2E7BE6'], [0, 1, '#27A566'], [1, 1, '#8A4FE0']].forEach(q => {   // камни по углам
      const x = q[0] ? W - pad / 2 : pad / 2, y = q[1] ? H - pad / 2 : pad / 2, r = pad * 0.36;
      c.fillStyle = '#FFE08A'; c.beginPath(); c.arc(x, y, r * 1.3, 0, TAU); c.fill();
      const g = c.createRadialGradient(x - r * 0.3, y - r * 0.35, r * 0.1, x, y, r); g.addColorStop(0, '#FFFFFF'); g.addColorStop(0.25, q[2]); g.addColorStop(1, '#14101E');
      c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
    });
  }
  return { draw, name: level => style(level).name };
})();
