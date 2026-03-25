// ============================================================
// DENTALAND – PREMIUM INTERACTIONS
// ============================================================

// ── PRELOADER ──
window.addEventListener('load', () => {
  setTimeout(() => {
    const pre = document.getElementById('preloader');
    pre.classList.add('hidden');
    document.body.style.cursor = 'none';
  }, 1900);
});

// ── CUSTOM CURSOR ──
const cursor = document.getElementById('cursor');
const cursorDot = document.getElementById('cursorDot');
let mouseX = 0, mouseY = 0, dotX = 0, dotY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top = mouseY + 'px';
});

function animateCursor() {
  dotX += (mouseX - dotX) * 0.14;
  dotY += (mouseY - dotY) * 0.14;
  cursor.style.left = dotX + 'px';
  cursor.style.top = dotY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

document.querySelectorAll('a, button, .srv-card, .rev-card, .doc-card, .gal-item, .ba-card, .why-card').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
});

// ── NAV SCROLL ──
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
  updateActiveNav();
});

// ── HAMBURGER ──
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
let navOpen = false;
hamburger.addEventListener('click', () => {
  navOpen = !navOpen;
  mobileNav.style.display = navOpen ? 'flex' : 'none';
  const bars = hamburger.querySelectorAll('.h-bar');
  if (navOpen) {
    bars[0].style.transform = 'rotate(45deg) translate(5px,5px)';
    bars[1].style.opacity = '0';
    bars[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
  } else {
    bars.forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
  }
});
mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navOpen = false; mobileNav.style.display = 'none';
  hamburger.querySelectorAll('.h-bar').forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
}));

// ── ACTIVE NAV ──
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  sections.forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    if (top <= 100 && top > -sec.offsetHeight + 100) {
      navLinks.forEach(l => {
        l.style.color = l.getAttribute('href') === '#' + sec.id ? '#0B6E6E' : '';
        l.style.opacity = l.getAttribute('href') === '#' + sec.id ? '1' : '';
      });
    }
  });
}

// ── SMOOTH SCROLL ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); window.scrollTo({ top: target.offsetTop - 72, behavior: 'smooth' }); }
  });
});

// ── FADE-IN OBSERVER ──
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = parseInt(entry.target.dataset.delay || 0);
      setTimeout(() => entry.target.classList.add('visible'), delay);
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));

// ── STATS COUNT-UP ──
function easeOutQuad(t) { return t * (2 - t); }

const statObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.querySelectorAll('.stat-num').forEach(el => {
      const target = parseInt(el.dataset.target);
      const base = el.textContent;
      const isDecimal = el.dataset.target === '48'; // 4.8
      const duration = 1600;
      let start = null;
      function step(ts) {
        if (!start) start = ts;
        const progress = Math.min((ts - start) / duration, 1);
        const eased = easeOutQuad(progress);
        if (isDecimal) {
          el.textContent = (4 + eased * 0.8).toFixed(1);
        } else {
          el.textContent = Math.floor(eased * target);
        }
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = isDecimal ? '4.8' : target.toLocaleString();
      }
      requestAnimationFrame(step);
    });
    statObserver.unobserve(entry.target);
  });
}, { threshold: 0.5 });

const statsStrip = document.querySelector('.stats-strip');
if (statsStrip) statObserver.observe(statsStrip);

// ── VIDEO MODAL ──
const videoModal = document.getElementById('videoModal');
const videoFrame = document.getElementById('videoFrame');
const DENTAL_VIDEO_URL = 'https://www.youtube.com/embed/rHD_YL4rVgs?autoplay=1&rel=0';
// Using a publicly available dental/oral care explainer video from YouTube

function openVideo() {
  videoFrame.src = DENTAL_VIDEO_URL;
  videoModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeVideo() {
  videoModal.classList.remove('open');
  videoFrame.src = '';
  document.body.style.overflow = '';
}

document.getElementById('playVideoBtn')?.addEventListener('click', openVideo);
document.getElementById('playVideo2')?.addEventListener('click', openVideo);
document.getElementById('vsPlayBtn')?.addEventListener('click', openVideo);
document.getElementById('tsPlay')?.addEventListener('click', openVideo);
document.getElementById('modalClose')?.addEventListener('click', closeVideo);
document.getElementById('modalBackdrop')?.addEventListener('click', closeVideo);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeVideo(); });

// ── REVIEWS SLIDER ──
const track = document.getElementById('reviewsTrack');
const dotsWrap = document.getElementById('revDots');
if (track) {
  const cards = track.querySelectorAll('.rev-card');
  let visibleCount = window.innerWidth > 900 ? 3 : window.innerWidth > 600 ? 2 : 1;
  let current = 0;
  const total = Math.ceil(cards.length / visibleCount);

  // Create dots
  function buildDots() {
    dotsWrap.innerHTML = '';
    for (let i = 0; i < total; i++) {
      const d = document.createElement('div');
      d.className = 'rnav-dot' + (i === current ? ' active' : '');
      d.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(d);
    }
  }

  function goTo(idx) {
    current = Math.max(0, Math.min(idx, total - 1));
    const cardWidth = cards[0].offsetWidth + 28; // gap
    track.style.transform = `translateX(-${current * visibleCount * cardWidth}px)`;
    buildDots();
  }

  document.getElementById('revNext')?.addEventListener('click', () => goTo(current + 1 >= total ? 0 : current + 1));
  document.getElementById('revPrev')?.addEventListener('click', () => goTo(current - 1 < 0 ? total - 1 : current - 1));

  buildDots();

  // Auto-slide
  let autoSlide = setInterval(() => goTo(current + 1 >= total ? 0 : current + 1), 5000);
  track.addEventListener('mouseenter', () => clearInterval(autoSlide));
  track.addEventListener('mouseleave', () => { autoSlide = setInterval(() => goTo(current + 1 >= total ? 0 : current + 1), 5000); });

  // Touch swipe
  let startX = 0;
  track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; });
  track.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) goTo(diff > 0 ? (current + 1 >= total ? 0 : current + 1) : (current - 1 < 0 ? total - 1 : current - 1));
  });

  window.addEventListener('resize', () => {
    visibleCount = window.innerWidth > 900 ? 3 : window.innerWidth > 600 ? 2 : 1;
    goTo(0);
  });
}

// ── FORM SUBMIT ──
document.getElementById('apptForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const toast = document.getElementById('toast');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
  e.target.reset();
});

// ── PARALLAX HERO ──
window.addEventListener('scroll', () => {
  const heroImg = document.querySelector('.hero-bg-img');
  if (heroImg) {
    const scrolled = window.scrollY;
    heroImg.style.transform = `scale(1.05) translateY(${scrolled * 0.25}px)`;
  }
});

// ── GALLERY LIGHTBOX (simple zoom) ──
document.querySelectorAll('.gal-item img').forEach(img => {
  img.addEventListener('click', () => {
    const overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;inset:0;z-index:9000;background:rgba(0,0,0,0.95);display:flex;align-items:center;justify-content:center;cursor:none;';
    const image = document.createElement('img');
    image.src = img.src.replace('w=600', 'w=1200').replace('w=800', 'w=1600');
    image.style.cssText = 'max-width:92vw;max-height:92vh;border-radius:12px;box-shadow:0 24px 80px rgba(0,0,0,0.5);animation:zoomIn 0.3s ease;';
    const closeBtn = document.createElement('button');
    closeBtn.textContent = '✕';
    closeBtn.style.cssText = 'position:absolute;top:24px;right:28px;background:rgba(255,255,255,0.1);border:2px solid rgba(255,255,255,0.3);color:#fff;width:48px;height:48px;border-radius:50%;font-size:1.2rem;cursor:none;transition:background 0.2s;';
    closeBtn.onmouseenter = () => closeBtn.style.background = 'rgba(255,255,255,0.2)';
    closeBtn.onmouseleave = () => closeBtn.style.background = 'rgba(255,255,255,0.1)';

    const styleEl = document.createElement('style');
    styleEl.textContent = '@keyframes zoomIn{from{opacity:0;transform:scale(0.9)}to{opacity:1;transform:scale(1)}}';
    document.head.appendChild(styleEl);

    overlay.appendChild(image);
    overlay.appendChild(closeBtn);
    document.body.appendChild(overlay);

    const remove = () => { overlay.remove(); styleEl.remove(); };
    closeBtn.addEventListener('click', remove);
    overlay.addEventListener('click', e => { if (e.target === overlay) remove(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') remove(); }, { once: true });
  });
});

// ── SERVICE CARDS STAGGER ──
const srvCards = document.querySelectorAll('.srv-card');
const srvObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const cards = entry.target.querySelectorAll('.srv-card');
      cards.forEach((c, i) => {
        setTimeout(() => c.classList.add('visible'), i * 80);
      });
      srvObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
const srvGrid = document.querySelector('.services-grid');
if (srvGrid) srvObserver.observe(srvGrid);
