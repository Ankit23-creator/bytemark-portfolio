/* ===== EDIT YOUR DETAILS HERE =====
   Leave a value empty ('') until you have it. */
const SITE = {
  email: 'byte.mark.technologies1991@gmail.com',      // e.g. 'hello@yourdomain.com'
  whatsapp: '917984158475',   // country code + number, digits only
  instagram: '',  // full profile URL
  linkedin: '',
  github: ''
};

/* ===== Links: fill from SITE, mark missing ones ===== */
document.querySelectorAll('[data-link]').forEach((link) => {
  const key = link.dataset.link;
  const value = SITE[key];
  if (!value) {
    link.setAttribute('aria-disabled', 'true');
    link.title = 'Link coming soon';
    return;
  }
  if (key === 'email') link.href = `mailto:${value}`;
  else {
    link.href = key === 'whatsapp' ? `https://wa.me/${value}` : value;
    link.target = '_blank';
    link.rel = 'noopener';
  }
});

/* ===== Screenshots: hide any image that is not there yet ===== */
document.querySelectorAll('.shot img').forEach((img) => {
  const hide = () => { img.hidden = true; };
  img.addEventListener('error', hide);
  if (img.complete && !img.naturalWidth) hide();
});

/* ===== Mobile menu ===== */
const button = document.querySelector('.menu-btn');
const menu = document.querySelector('#menu');
const setMenu = (open) => {
  menu.classList.toggle('open', open);
  button.setAttribute('aria-expanded', open);
};
button.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

/* ===== Highlight the current section and reveal content ===== */
const spy = new IntersectionObserver((entries) => {
  entries.filter((e) => e.isIntersecting).forEach((e) => {
    menu.querySelectorAll('a').forEach((a) =>
      a.classList.toggle('active', a.hash === `#${e.target.id}`));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section').forEach((s) => spy.observe(s));

const reveal = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('visible');
    reveal.unobserve(e.target);
  });
}, { threshold: 0.1 });
document.querySelectorAll('.section h2, .contact, .project').forEach((el) => {
  el.classList.add('reveal');
  reveal.observe(el);
});

document.querySelector('#year').textContent = new Date().getFullYear();

/* ===== Hero background: a field of "bytes" that light up ===== */
const canvas = document.querySelector('#bytes');
const ctx = canvas.getContext('2d');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const GAP = 34;
let width, height, pointer = { x: -999, y: -999 };

function resize() {
  const ratio = window.devicePixelRatio || 1;
  width = canvas.clientWidth;
  height = canvas.clientHeight;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  if (still) draw(0);
}

function draw(time) {
  ctx.clearRect(0, 0, width, height);
  for (let x = 0; x < width; x += GAP) {
    for (let y = 0; y < height; y += GAP) {
      const wave = Math.max(0, Math.sin(x * .012 + y * .018 - time * .0011)) ** 6;
      const near = Math.max(0, 1 - Math.hypot(x - pointer.x, y - pointer.y) / 140);
      const glow = Math.max(wave, near);
      ctx.fillStyle = glow > .6 ? `rgba(46,230,240,${glow})` : `rgba(37,99,255,${.22 + glow})`;
      const size = 4 + glow * 10;
      ctx.fillRect(x - size / 2, y - size / 2, size, size);
    }
  }
}

let frame;
const loop = (time) => { draw(time); frame = requestAnimationFrame(loop); };
addEventListener('resize', resize);
resize();

if (!still) {
  canvas.parentElement.addEventListener('pointermove', (e) => {
    const box = canvas.getBoundingClientRect();
    pointer = { x: e.clientX - box.left, y: e.clientY - box.top };
  });
  // Animate only while the hero is on screen
  new IntersectionObserver(([e]) => {
    cancelAnimationFrame(frame);
    if (e.isIntersecting) frame = requestAnimationFrame(loop);
  }).observe(canvas);
}

/* ===== Customer reviews =====
   Add only real reviews that the customer agreed to publish, e.g.
   { name: 'Customer name', rating: 5, text: 'Their words' } */
const REVIEWS = [];

if (REVIEWS.length) {
  document.querySelector('#review-list').replaceChildren(...REVIEWS.map((r) => {
    const item = document.createElement('blockquote');
    item.className = 'card';
    [['stars', '★'.repeat(r.rating)], ['', r.text], ['by', r.name]].forEach(([name, text]) => {
      const line = document.createElement('p');
      line.className = name;
      line.textContent = text;
      item.append(line);
    });
    return item;
  }));
}

/* The form opens WhatsApp with the review filled in; the customer presses send */
document.querySelector('#review-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  const message = `Review for ByteMark Technologies\nName: ${data.get('name')}\nRating: ${data.get('rating')}/5\n${data.get('review')}`;
  window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
});

/* ===== "Work with us" page: shown on its own when the address ends in #work-with-us ===== */
function route() {
  const onWork = location.hash === '#work-with-us';
  const leaving = document.body.classList.contains('work-page') && !onWork;
  document.body.classList.toggle('work-page', onWork);
  if (onWork) window.scrollTo({ top: 0, behavior: 'instant' });
  else if (leaving) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
addEventListener('hashchange', route);
route();

document.querySelector('#work-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const lines = [...new FormData(e.target)].filter(([, v]) => v.trim()).map(([k, v]) => `${k}: ${v}`);
  const text = encodeURIComponent(`New project enquiry\n${lines.join('\n')}`);
  if (e.submitter?.value === 'email') location.href = `mailto:${SITE.email}?subject=Project%20enquiry&body=${text}`;
  else window.open(`https://wa.me/${SITE.whatsapp}?text=${text}`, '_blank', 'noopener');
});
