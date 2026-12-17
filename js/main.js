'use strict';
document.documentElement.classList.add('js');
const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'ปิดเมนู' : 'เปิดเมนู');
}
menu.hidden = false;
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); } });
const carousel = document.querySelector('.carousel');
const track = carousel.querySelector('.slides');
const slides = [...track.querySelectorAll('.slide')];
const thumbs = [...carousel.querySelectorAll('.thumb')];
const dots = [...carousel.querySelectorAll('.dots i')];
const counter = carousel.querySelector('.counter b');
const pause = carousel.querySelector('.pause');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let index = 0, paused = motion.matches, timer;
function show(next) {
  index = (next + slides.length) % slides.length;
  slides.forEach((s,i) => { s.hidden = i !== index; });
  thumbs.forEach((t,i) => t.setAttribute('aria-pressed', String(i === index)));
  dots.forEach((d,i) => d.classList.toggle('active', i === index));
  counter.textContent = String(index + 1).padStart(2,'0');
}
function schedule() {
  clearInterval(timer);
  if (!paused && !document.hidden) timer = setInterval(() => show(index + 1), 5000);
}
function updatePlayback() {
  pause.textContent = paused ? '▶' : 'Ⅱ';
  pause.setAttribute('aria-label', paused ? 'เล่นสไลด์อัตโนมัติ' : 'หยุดเลื่อนอัตโนมัติ');
  track.setAttribute('aria-live', paused ? 'polite' : 'off');
  schedule();
}
function select(next) { show(next); schedule(); }
carousel.querySelector('.prev').addEventListener('click', () => select(index - 1));
carousel.querySelector('.next').addEventListener('click', () => select(index + 1));
thumbs.forEach(t => t.addEventListener('click', () => select(Number(t.dataset.slide))));
pause.addEventListener('click', () => { paused = !paused; updatePlayback(); });
motion.addEventListener('change', e => { if (e.matches) { paused = true; updatePlayback(); } });
document.addEventListener('visibilitychange', schedule);
show(0); updatePlayback();
document.addEventListener('click', e => {
  const link = e.target.closest('a[data-contact]');
  if (link && typeof window.gtag === 'function') window.gtag('event','contact_click',{method:link.dataset.contact});
});
