/* Телефон: отступы под вырез экрана и короткая вибрация. Интернет не нужен. */
window.CI = window.CI || {};
CI.telegram = (() => {
  'use strict';
  function safe() {
    const p = getComputedStyle(document.getElementById('probe'));
    return { top: parseFloat(p.paddingTop) || 0, bottom: parseFloat(p.paddingBottom) || 0 };
  }
  const PATTERN = { light: 10, error: 45, success: [15, 40, 15] };
  function buzz(kind) { try { if (navigator.vibrate) navigator.vibrate(PATTERN[kind] || 10); } catch (e) { /* без вибрации */ } }
  return { safe, buzz, onSafe: f => { window.addEventListener('resize', f); } };
})();
