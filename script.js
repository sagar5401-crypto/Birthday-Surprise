/* ═══════════════════════════════════════════════════════
   BIRTHDAY BEE — Complete Script
   All animations, interactions, music, effects
═══════════════════════════════════════════════════════ */

'use strict';

/* ──────────────────────────────────────────────────────
   CUSTOMISATION — Edit these values to personalise
────────────────────────────────────────────────────── */
const CONFIG = {
  // Special message revealed in the gift box
  giftMessage: `You are one of the rarest souls I have ever known.<br><br>
    Your laughter lights up every room.<br>
    Your kindness makes the world kinder.<br>
    Your presence is the greatest gift of all.<br><br>
    On this beautiful day — I just want you to know:<br>
    <strong>You are deeply, endlessly loved.</strong><br><br>
    Happy Birthday. 🐝`,

  // Short wishes (Section 3 — rotating display)
  wishes: [
    "You matter.",
    "You are loved.",
    "You inspire.",
    "You shine.",
    "Stay amazing.",
    "Be happy.",
    "You are magic.",
    "Keep glowing.",
    "Dream big.",
    "You are enough."
  ],

  // Wish cards below the rotator
  wishCards: [
    { emoji: "🌟", text: "You shine brighter than gold." },
    { emoji: "🐝", text: "Sweet as honey." },
    { emoji: "💛", text: "Your heart is pure." },
    { emoji: "🌸", text: "You bloom beautifully." },
    { emoji: "✨", text: "You are rare." },
    { emoji: "🦋", text: "Always growing." },
    { emoji: "🌙", text: "Magical soul." },
    { emoji: "💫", text: "Born to soar." }
  ],

  // Gallery image data — replace src with real image paths
  galleryItems: [
    { src: null, caption: "A beautiful moment." },
    { src: null, caption: "A smile to remember." },
    { src: null, caption: "Pure joy." },
    { src: null, caption: "Forever golden." },
    { src: null, caption: "So much love." },
    { src: null, caption: "The best of times." },
    { src: null, caption: "A memory to keep." },
    { src: null, caption: "Your beautiful story." }
  ],

  // Timeline entries
  timeline: [
    { year: "Chapter 1", icon: "🌅", title: "A Star Was Born", desc: "The day the world got brighter." },
    { year: "Chapter 2", icon: "🐝", title: "Finding Your Wings", desc: "Learning to fly on your own terms." },
    { year: "Chapter 3", icon: "💛", title: "Heart of Gold", desc: "A kindness that touched everyone." },
    { year: "Chapter 4", icon: "🌟", title: "Rising Higher", desc: "Reaching for the stars every day." },
    { year: "Chapter 5", icon: "✨", title: "Shining Brighter", desc: "The best is always yet to come." },
    { year: "Today", icon: "🎂", title: "Your Special Day", desc: "Celebrate every bit of who you are." }
  ]
};

/* ──────────────────────────────────────────────────────
   UTILITY HELPERS
────────────────────────────────────────────────────── */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);
const rand = (min, max) => Math.random() * (max - min) + min;
const randInt = (min, max) => Math.floor(rand(min, max));

function svgBeeHTML(size = 60, opacity = 1) {
  const w = size, h = size * 0.65;
  return `<svg width="${w}" height="${h}" viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg" style="opacity:${opacity}">
    <ellipse class="wing-l" cx="30" cy="22" rx="28" ry="14" fill="rgba(255,215,0,0.3)" stroke="rgba(255,215,0,0.7)" stroke-width="1"/>
    <ellipse class="wing-r" cx="90" cy="22" rx="28" ry="14" fill="rgba(255,215,0,0.3)" stroke="rgba(255,215,0,0.7)" stroke-width="1"/>
    <ellipse cx="60" cy="50" rx="20" ry="27" fill="#1a1a1a" stroke="#f5c518" stroke-width="1.5"/>
    <ellipse cx="60" cy="36" rx="13" ry="10" fill="#f5c518"/>
    <rect x="41" y="49" width="38" height="7" rx="3.5" fill="#f5c518" opacity="0.9"/>
    <rect x="43" y="60" width="34" height="5" rx="2.5" fill="#f5c518" opacity="0.7"/>
    <circle cx="55" cy="33" r="2.8" fill="#111"/><circle cx="65" cy="33" r="2.8" fill="#111"/>
    <circle cx="55.8" cy="32.2" r="1" fill="#fff"/><circle cx="65.8" cy="32.2" r="1" fill="#fff"/>
    <line x1="52" y1="26" x2="43" y2="12" stroke="#f5c518" stroke-width="1.5" stroke-linecap="round"/>
    <line x1="68" y1="26" x2="77" y2="12" stroke="#f5c518" stroke-width="1.5" stroke-linecap="round"/>
    <circle cx="43" cy="11" r="2.5" fill="#f5c518"/><circle cx="77" cy="11" r="2.5" fill="#f5c518"/>
  </svg>`;
}

/* ──────────────────────────────────────────────────────
   LOADER
────────────────────────────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => {
    $('#loader').classList.add('done');
    initStars();
    initParticles();
  }, 2400);
});

/* ──────────────────────────────────────────────────────
   BEE CURSOR
────────────────────────────────────────────────────── */
const beeCursor = $('#bee-cursor');
let cursorX = 0, cursorY = 0, rafCursor;

document.addEventListener('mousemove', (e) => {
  cursorX = e.clientX;
  cursorY = e.clientY;
  cancelAnimationFrame(rafCursor);
  rafCursor = requestAnimationFrame(() => {
    beeCursor.style.left = cursorX + 'px';
    beeCursor.style.top  = cursorY + 'px';
  });
});

/* ──────────────────────────────────────────────────────
   STAR FIELD
────────────────────────────────────────────────────── */
function initStars() {
  const field = $('#star-field');
  if (!field) return;
  for (let i = 0; i < 160; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    const size = rand(0.8, 2.8);
    s.style.cssText = `
      width:${size}px; height:${size}px;
      left:${rand(0,100)}%; top:${rand(0,100)}%;
      --dur:${rand(2,6)}s; --delay:${rand(0,5)}s;
      --min-op:${rand(0.05,0.25)}; --max-op:${rand(0.5,1)};
    `;
    field.appendChild(s);
  }
}

/* ──────────────────────────────────────────────────────
   FLOATING PARTICLES
────────────────────────────────────────────────────── */
function initParticles() {
  $$('.floating-particles').forEach(container => {
    for (let i = 0; i < 22; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      const size = rand(3, 9);
      p.style.cssText = `
        width:${size}px; height:${size}px;
        left:${rand(0,100)}%; top:${rand(20,90)}%;
        --dur:${rand(7,14)}s; --delay:${rand(0,8)}s;
        --tx:${rand(-60,60)}px; --ty:${rand(-120,-40)}px;
        --op:${rand(0.3,0.7)};
      `;
      container.appendChild(p);
    }
  });
}

/* ──────────────────────────────────────────────────────
   SECTION SCROLL REVEAL
────────────────────────────────────────────────────── */
const hiddenSections = $$('.hidden-section');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      onSectionReveal(entry.target.id);
    }
  });
}, { threshold: 0.1 });

hiddenSections.forEach(s => sectionObserver.observe(s));

function onSectionReveal(id) {
  switch(id) {
    case 'reveal':      initBeeParade();     break;
    case 'wishes':      initWishes();        break;
    case 'gallery':     initGallery();       break;
    case 'gift':        break;
    case 'timeline':    initTimeline();      break;
    case 'celebration': initCelebration();   break;
    case 'finale':      initFinale();        break;
  }
}

/* ──────────────────────────────────────────────────────
   SECTION 1 — OPEN BUTTON
────────────────────────────────────────────────────── */
$('#open-btn').addEventListener('click', () => {
  const reveal = $('#reveal');
  reveal.scrollIntoView({ behavior: 'smooth' });
  burstParticles($('#open-btn'));
});

function burstParticles(origin) {
  const rect = origin.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top  + rect.height / 2;
  for (let i = 0; i < 20; i++) {
    const el = document.createElement('div');
    el.style.cssText = `
      position:fixed; left:${cx}px; top:${cy}px;
      width:${rand(4,10)}px; height:${rand(4,10)}px;
      border-radius:50%; background:#f5c518;
      pointer-events:none; z-index:9999;
      transform:translate(-50%,-50%);
    `;
    document.body.appendChild(el);
    const angle = rand(0, Math.PI * 2);
    const dist  = rand(40, 120);
    el.animate([
      { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },
      { transform: `translate(calc(-50% + ${Math.cos(angle)*dist}px), calc(-50% + ${Math.sin(angle)*dist}px)) scale(0)`, opacity: 0 }
    ], { duration: rand(500,900), easing: 'cubic-bezier(0,0.9,1,1)' }).onfinish = () => el.remove();
  }
}

/* ──────────────────────────────────────────────────────
   SECTION 2 — BEE PARADE
────────────────────────────────────────────────────── */
function initBeeParade() {
  const container = $('#bee-parade');
  if (!container || container._done) return;
  container._done = true;

  for (let i = 0; i < 12; i++) {
    const bee = document.createElement('div');
    bee.className = 'parade-bee';
    const size = randInt(28, 52);
    bee.innerHTML = svgBeeHTML(size, rand(0.5, 0.9));
    bee.style.cssText = `
      --top:${rand(5, 85)}%;
      --dur:${rand(7, 14)}s;
      --delay:${-rand(0, 12)}s;
      transform: ${Math.random()>0.5 ? 'scaleX(-1)' : ''};
    `;
    container.appendChild(bee);
  }

  // Cinematic title
  typeText($('#reveal-title'), 'Happy Birthday', 80);
}

/* ──────────────────────────────────────────────────────
   TYPING ANIMATION
────────────────────────────────────────────────────── */
function typeText(el, text, speed = 60) {
  if (!el) return;
  el.textContent = '';
  el.classList.add('typing-cursor');
  let i = 0;
  const interval = setInterval(() => {
    el.textContent += text[i++];
    if (i >= text.length) {
      clearInterval(interval);
      setTimeout(() => el.classList.remove('typing-cursor'), 800);
    }
  }, speed);
}

/* ──────────────────────────────────────────────────────
   SECTION 3 — WISHES
────────────────────────────────────────────────────── */
let wishIndex = 0;
let wishTimer = null;

function initWishes() {
  const display = $('#wish-text');
  const dotsEl  = $('#wish-dots');
  const grid    = $('#wishes-grid');
  if (!display || display._done) return;
  display._done = true;

  // Dots
  CONFIG.wishes.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'wish-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => showWish(i));
    dotsEl.appendChild(dot);
  });

  // Grid cards
  CONFIG.wishCards.forEach((card, i) => {
    const el = document.createElement('div');
    el.className = 'wish-card';
    el.style.setProperty('--card-delay', `${i * 0.1}s`);
    el.innerHTML = `<span class="wish-card-emoji">${card.emoji}</span><p class="wish-card-text">${card.text}</p>`;
    grid.appendChild(el);
  });

  showWish(0);
  wishTimer = setInterval(() => {
    wishIndex = (wishIndex + 1) % CONFIG.wishes.length;
    showWish(wishIndex);
  }, 2800);
}

function showWish(index) {
  const display = $('#wish-text');
  const dots = $$('.wish-dot');
  if (!display) return;

  display.classList.add('fade-out');
  setTimeout(() => {
    display.textContent = CONFIG.wishes[index];
    display.classList.remove('fade-out');
    display.classList.add('fade-in');
    setTimeout(() => display.classList.remove('fade-in'), 600);
  }, 400);

  dots.forEach((d, i) => d.classList.toggle('active', i === index));
  wishIndex = index;
}

/* ──────────────────────────────────────────────────────
   SECTION 4 — GALLERY
────────────────────────────────────────────────────── */
let lbIndex = 0;

function initGallery() {
  const grid = $('#gallery-grid');
  if (!grid || grid._done) return;
  grid._done = true;

  CONFIG.galleryItems.forEach((item, i) => {
    const el = document.createElement('div');
    el.className = 'gallery-item';
    el.style.setProperty('--item-delay', `${i * 0.08}s`);

    if (item.src) {
      el.innerHTML = `
        <img class="gallery-item-img" src="${item.src}" alt="${item.caption}" loading="lazy"/>
        <div class="gallery-item-overlay"><span class="gallery-item-caption">${item.caption}</span></div>`;
    } else {
      el.innerHTML = `
        <div class="gallery-placeholder">🐝<span>${item.caption}</span></div>
        <div class="gallery-item-overlay"><span class="gallery-item-caption">${item.caption}</span></div>`;
    }

    el.addEventListener('click', () => openLightbox(i));
    grid.appendChild(el);
  });
}

function openLightbox(i) {
  lbIndex = i;
  renderLightbox();
  $('#lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  $('#lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

function renderLightbox() {
  const item = CONFIG.galleryItems[lbIndex];
  const wrap = $('#lightbox-img-wrap');
  const cap  = $('#lightbox-caption');
  if (item.src) {
    wrap.innerHTML = `<img src="${item.src}" alt="${item.caption}"/>`;
  } else {
    wrap.innerHTML = `<div class="gallery-placeholder" style="width:320px;height:240px;font-size:4rem">🐝<span>${item.caption}</span></div>`;
  }
  cap.textContent = item.caption;
}

$('#lightbox-close').addEventListener('click', closeLightbox);
$('#lightbox').addEventListener('click', (e) => { if (e.target === $('#lightbox')) closeLightbox(); });

$('#lb-prev').addEventListener('click', () => {
  lbIndex = (lbIndex - 1 + CONFIG.galleryItems.length) % CONFIG.galleryItems.length;
  renderLightbox();
});

$('#lb-next').addEventListener('click', () => {
  lbIndex = (lbIndex + 1) % CONFIG.galleryItems.length;
  renderLightbox();
});

document.addEventListener('keydown', (e) => {
  if (!$('#lightbox').classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft')  { lbIndex = (lbIndex - 1 + CONFIG.galleryItems.length) % CONFIG.galleryItems.length; renderLightbox(); }
  if (e.key === 'ArrowRight') { lbIndex = (lbIndex + 1) % CONFIG.galleryItems.length; renderLightbox(); }
});

/* ──────────────────────────────────────────────────────
   SECTION 5 — GIFT BOX
────────────────────────────────────────────────────── */
$('#gift-box').addEventListener('click', revealGift);

function revealGift() {
  const box = $('#gift-box');
  if (box._opened) return;
  box._opened = true;

  // Shake animation
  box.animate([
    { transform: 'rotate(-5deg) scale(1.05)' },
    { transform: 'rotate(5deg) scale(1.05)' },
    { transform: 'rotate(-5deg) scale(1.08)' },
    { transform: 'rotate(5deg) scale(1.1)' },
    { transform: 'rotate(0deg) scale(0)' }
  ], { duration: 700, easing: 'ease-in-out' }).onfinish = () => {
    box.style.display = 'none';
    const msg = $('#gift-message');
    msg.classList.add('visible');
    const txt = $('#special-message-text');
    txt.innerHTML = CONFIG.giftMessage;
    burstConfettiAt(window.innerWidth / 2, window.innerHeight / 2, 60);

    // Spawn a swarm of bees around the message
    for (let i = 0; i < 8; i++) {
      spawnFloatingBee(document.body, rand(5, 95), rand(20, 80), randInt(30, 50));
    }
  };
}

function spawnFloatingBee(container, leftPct, topPct, size) {
  const el = document.createElement('div');
  el.style.cssText = `
    position:fixed; left:${leftPct}%; top:${topPct}%;
    pointer-events:none; z-index:100;
    animation: swarm-move ${rand(6,12)}s ease-in-out infinite;
    filter: drop-shadow(0 0 6px rgba(245,197,24,0.6));
    --tx:${rand(-100,100)}px; --ty:${rand(-80,80)}px;
    --tx2:${rand(-60,60)}px; --ty2:${rand(-60,60)}px;
    --rot:${rand(-30,30)}deg; --rot2:${rand(-20,20)}deg;
    --dur:${rand(6,12)}s; --delay:-${rand(0,8)}s;
  `;
  el.innerHTML = svgBeeHTML(size, rand(0.4, 0.8));
  container.appendChild(el);
  setTimeout(() => el.remove(), 12000);
}

/* ──────────────────────────────────────────────────────
   SECTION 6 — TIMELINE
────────────────────────────────────────────────────── */
function initTimeline() {
  const list = $('#timeline-list');
  if (!list || list._done) return;
  list._done = true;

  CONFIG.timeline.forEach((item, i) => {
    const div = document.createElement('div');
    const side = i % 2 === 0 ? 'tl-left' : 'tl-right';
    div.className = `timeline-item ${side}`;
    div.innerHTML = `
      <div class="tl-content">
        <p class="tl-year">${item.year}</p>
        <h4 class="tl-title">${item.title}</h4>
        <p class="tl-desc">${item.desc}</p>
      </div>
      <div class="tl-icon">${item.icon}</div>`;
    list.appendChild(div);
  });

  // Animate on scroll
  const tlObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('tl-visible'); });
  }, { threshold: 0.3 });

  $$('.timeline-item').forEach(el => tlObserver.observe(el));
}

/* ──────────────────────────────────────────────────────
   SECTION 7 — CELEBRATION (Fireworks + Confetti)
────────────────────────────────────────────────────── */
let fireworksActive = false;
let animFrame;

function initCelebration() {
  if (fireworksActive) return;
  fireworksActive = true;
  spawnConfetti(120);
  launchFireworks();

  // Celebration bees
  const container = $('#bee-swarm-cel');
  if (container && !container._done) {
    container._done = true;
    for (let i = 0; i < 10; i++) {
      const bee = document.createElement('div');
      bee.className = 'swarm-bee';
      const size = randInt(25, 45);
      bee.innerHTML = svgBeeHTML(size, rand(0.3, 0.7));
      bee.style.cssText = `
        left:${rand(5,90)}%; top:${rand(10,85)}%;
        --dur:${rand(8,16)}s; --delay:-${rand(0,8)}s;
        --tx:${rand(-150,150)}px; --ty:${rand(-100,100)}px;
        --tx2:${rand(-80,80)}px; --ty2:${rand(-80,80)}px;
        --rot:${rand(-30,30)}deg; --rot2:${rand(-25,25)}deg;
      `;
      container.appendChild(bee);
    }
  }
}

$('#celebrate-btn').addEventListener('click', () => {
  spawnConfetti(80);
  launchFireworks();
  burstParticles($('#celebrate-btn'));
});

/* — Confetti ——————————————————————————————————————— */
const CONFETTI_COLORS = ['#f5c518','#ffd966','#fff8e7','#b8860b','#ffe8a0','#ffffff','#f0c040','#ffa500'];

function spawnConfetti(count = 80) {
  const container = $('#confetti-container');
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    const size = rand(6, 14);
    const isCircle = Math.random() > 0.5;
    el.style.cssText = `
      --c:${CONFETTI_COLORS[randInt(0, CONFETTI_COLORS.length)]};
      --w:${size}px; --h:${isCircle ? size : size * rand(0.4,0.8)}px;
      --r:${isCircle ? '50%' : rand(1,4)+'px'};
      --dur:${rand(3,6)}s; --delay:${rand(0,3)}s;
      --rot:${rand(0,360)}deg;
      --drift:${rand(-100,100)}px;
      left:${rand(0,100)}%;
    `;
    container.appendChild(el);
    setTimeout(() => el.remove(), 8000);
  }
}

function burstConfettiAt(x, y, count = 40) {
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    const angle = rand(0, Math.PI * 2);
    const dist  = rand(60, 180);
    el.style.cssText = `
      position:fixed; left:${x}px; top:${y}px;
      width:${rand(5,11)}px; height:${rand(5,11)}px;
      border-radius:${Math.random()>0.5?'50%':'2px'};
      background:${CONFETTI_COLORS[randInt(0,CONFETTI_COLORS.length)]};
      pointer-events:none; z-index:9999;
    `;
    document.body.appendChild(el);
    el.animate([
      { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },
      { transform: `translate(calc(-50% + ${Math.cos(angle)*dist}px), calc(-50% + ${Math.sin(angle)*dist}px)) scale(0)`, opacity: 0 }
    ], { duration: rand(700,1400), easing: 'cubic-bezier(0,0.9,1,1)' }).onfinish = () => el.remove();
  }
}

/* — Fireworks Canvas ——————————————————————————————— */
const canvas = $('#fireworks-canvas');
const ctx = canvas ? canvas.getContext('2d') : null;
let fireworkParticles = [];
let lastFirework = 0;
let fireworksRunning = false;

function resizeCanvas() {
  if (!canvas) return;
  canvas.width  = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
}

if (canvas) {
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
}

class FireworkParticle {
  constructor(x, y) {
    this.x = x; this.y = y;
    const angle = rand(0, Math.PI * 2);
    const speed = rand(2, 7);
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.alpha = 1;
    this.decay = rand(0.012, 0.025);
    this.radius = rand(1.5, 3.5);
    this.color = CONFETTI_COLORS[randInt(0, CONFETTI_COLORS.length)];
    this.gravity = 0.07;
    this.trail = [];
  }

  update() {
    this.trail.push({ x: this.x, y: this.y });
    if (this.trail.length > 5) this.trail.shift();
    this.vy += this.gravity;
    this.x += this.vx;
    this.y += this.vy;
    this.vx *= 0.98;
    this.vy *= 0.98;
    this.alpha -= this.decay;
  }

  draw(ctx) {
    ctx.save();
    // Trail
    this.trail.forEach((t, i) => {
      ctx.beginPath();
      ctx.arc(t.x, t.y, this.radius * (i / this.trail.length) * 0.6, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = this.alpha * (i / this.trail.length) * 0.4;
      ctx.fill();
    });
    // Particle
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.globalAlpha = this.alpha;
    ctx.shadowBlur = 8;
    ctx.shadowColor = this.color;
    ctx.fill();
    ctx.restore();
  }
}

function explodeFirework(x, y) {
  const count = randInt(60, 100);
  for (let i = 0; i < count; i++) {
    fireworkParticles.push(new FireworkParticle(x, y));
  }
}

function animateFireworks(ts) {
  if (!fireworksRunning || !ctx || !canvas) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (ts - lastFirework > rand(400, 900)) {
    explodeFirework(rand(canvas.width * 0.1, canvas.width * 0.9), rand(canvas.height * 0.1, canvas.height * 0.6));
    lastFirework = ts;
  }

  fireworkParticles = fireworkParticles.filter(p => p.alpha > 0.01);
  fireworkParticles.forEach(p => { p.update(); p.draw(ctx); });
  animFrame = requestAnimationFrame(animateFireworks);
}

function launchFireworks() {
  fireworksRunning = true;
  cancelAnimationFrame(animFrame);
  animFrame = requestAnimationFrame(animateFireworks);
  setTimeout(() => {
    fireworksRunning = false;
    cancelAnimationFrame(animFrame);
    if (ctx && canvas) ctx.clearRect(0, 0, canvas.width, canvas.height);
    fireworkParticles = [];
  }, 7000);
}

/* ──────────────────────────────────────────────────────
   SECTION 8 — FINALE
────────────────────────────────────────────────────── */
function initFinale() {
  initFloatingLights();
  initFinaleBees();
  spawnConfetti(40);
}

function initFloatingLights() {
  const container = $('#floating-lights');
  if (!container || container._done) return;
  container._done = true;

  for (let i = 0; i < 20; i++) {
    const el = document.createElement('div');
    el.className = 'floating-light';
    const size = rand(40, 160);
    el.style.cssText = `
      width:${size}px; height:${size}px;
      left:${rand(0,95)}%; top:${rand(0,90)}%;
      --dur:${rand(8,18)}s; --delay:-${rand(0,10)}s;
      --tx1:${rand(-80,80)}px; --ty1:${rand(-80,80)}px;
      --tx2:${rand(-60,60)}px; --ty2:${rand(-100,100)}px;
    `;
    container.appendChild(el);
  }
}

function initFinaleBees() {
  const container = $('#bee-swarm-finale');
  if (!container || container._done) return;
  container._done = true;

  for (let i = 0; i < 16; i++) {
    const bee = document.createElement('div');
    bee.className = 'swarm-bee';
    const size = randInt(20, 55);
    bee.innerHTML = svgBeeHTML(size, rand(0.2, 0.7));
    bee.style.cssText = `
      left:${rand(0,95)}%; top:${rand(0,90)}%;
      --dur:${rand(10,20)}s; --delay:-${rand(0,15)}s;
      --tx:${rand(-200,200)}px; --ty:${rand(-150,150)}px;
      --tx2:${rand(-100,100)}px; --ty2:${rand(-100,100)}px;
      --rot:${rand(-45,45)}deg; --rot2:${rand(-30,30)}deg;
    `;
    container.appendChild(bee);
  }
}

/* ──────────────────────────────────────────────────────
   BACKGROUND MUSIC (Web Audio API synthesizer)
   Generates a soft ambient melody — no file needed
────────────────────────────────────────────────────── */
let audioCtx = null;
let musicPlaying = false;
let musicNodes = [];
let musicScheduled = false;

const MELODY_NOTES = [
  261.63, 293.66, 329.63, 349.23, 392.00, 440.00, // C4 D4 E4 F4 G4 A4
  493.88, 523.25, 392.00, 349.23, 329.63, 293.66   // B4 C5 G4 F4 E4 D4
];

function startMusic() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  musicPlaying = true;
  scheduleAmbient();
}

function stopMusic() {
  musicPlaying = false;
  musicNodes.forEach(n => {
    try { n.stop(); } catch(e) {}
  });
  musicNodes = [];
}

function scheduleAmbient() {
  if (!musicPlaying || !audioCtx) return;

  // Drone pad
  function playPad(freq, startTime, duration, gain = 0.04) {
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.value = freq;
    filter.type = 'lowpass';
    filter.frequency.value = 600;

    gainNode.gain.setValueAtTime(0, startTime);
    gainNode.gain.linearRampToValueAtTime(gain, startTime + 0.4);
    gainNode.gain.setValueAtTime(gain, startTime + duration - 0.4);
    gainNode.gain.linearRampToValueAtTime(0, startTime + duration);

    osc.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration);
    musicNodes.push(osc);
  }

  const now = audioCtx.currentTime;
  const noteLen = 1.8;

  // Pad chords (C major feel)
  [130.81, 164.81, 196.00].forEach(f => playPad(f, now, 8, 0.035));
  [261.63, 329.63, 392.00].forEach(f => playPad(f, now + 4, 8, 0.025));

  // Gentle melody
  MELODY_NOTES.forEach((freq, i) => {
    const t = now + i * noteLen;
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    const reverb = audioCtx.createConvolver();

    osc.type = 'triangle';
    osc.frequency.value = freq;

    gainNode.gain.setValueAtTime(0, t);
    gainNode.gain.linearRampToValueAtTime(0.06, t + 0.1);
    gainNode.gain.setValueAtTime(0.06, t + noteLen * 0.6);
    gainNode.gain.linearRampToValueAtTime(0, t + noteLen);

    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + noteLen);
    musicNodes.push(osc);
  });

  // Schedule next loop
  const totalLen = MELODY_NOTES.length * noteLen;
  setTimeout(() => {
    if (musicPlaying) scheduleAmbient();
  }, (totalLen - 0.5) * 1000);
}

$('#music-btn').addEventListener('click', () => {
  const btn = $('#music-btn');
  if (musicPlaying) {
    stopMusic();
    btn.querySelector('.music-label').textContent = 'Music';
    btn.style.borderColor = 'rgba(245,197,24,0.4)';
  } else {
    startMusic();
    btn.querySelector('.music-label').textContent = 'On';
    btn.style.borderColor = 'rgba(245,197,24,0.8)';
    btn.style.boxShadow = '0 0 20px rgba(245,197,24,0.3)';
  }
});

/* ──────────────────────────────────────────────────────
   PARALLAX on scroll
────────────────────────────────────────────────────── */
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const heroContent = $('.welcome-content');
  if (heroContent) {
    heroContent.style.transform = `translateY(${scrollY * 0.18}px)`;
    heroContent.style.opacity = Math.max(0, 1 - scrollY / 600);
  }
}, { passive: true });

/* ──────────────────────────────────────────────────────
   HOVER SPARKLES on interactive elements
────────────────────────────────────────────────────── */
document.addEventListener('mousemove', (e) => {
  const target = e.target.closest('.wish-card, .gallery-item, .tl-content, .open-btn, .celebrate-btn');
  if (!target || Math.random() > 0.15) return;
  const rect = target.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  spawnSparkle(target, x, y);
});

function spawnSparkle(parent, x, y) {
  const el = document.createElement('div');
  el.textContent = ['✦','★','·','✧'][randInt(0,4)];
  el.style.cssText = `
    position:absolute; left:${x}px; top:${y}px;
    color:${rand(0,1)>0.5 ? '#f5c518' : '#fff8e7'};
    font-size:${rand(8,16)}px;
    pointer-events:none; z-index:999;
    transform:translate(-50%,-50%);
    animation: sparkle-pop 0.7s ease-out forwards;
  `;
  if (!$('#sparkle-style')) {
    const style = document.createElement('style');
    style.id = 'sparkle-style';
    style.textContent = `@keyframes sparkle-pop {
      0% { transform:translate(-50%,-50%) scale(0) rotate(0deg); opacity:1; }
      100% { transform:translate(calc(-50% + ${rand(-30,30)}px),calc(-50% + ${rand(-40,-10)}px)) scale(1) rotate(${rand(-90,90)}deg); opacity:0; }
    }`;
    document.head.appendChild(style);
  }
  // Parent must have position relative
  const pos = getComputedStyle(parent).position;
  if (pos === 'static') parent.style.position = 'relative';
  parent.appendChild(el);
  setTimeout(() => el.remove(), 700);
}

/* ──────────────────────────────────────────────────────
   INIT
────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  console.log('🐝 Birthday Bee — Happy Birthday! 🎉');
});
