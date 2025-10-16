// ===== Canvas blobs background =====
(function () {
  const cv = document.getElementById('bg');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  let W, H, t = 0;
  const blobs = Array.from({ length: 12 }, () => ({
    r: 60 + Math.random() * 120,
    s: 0.4 + 0.8 * Math.random()
  }));

  function resize() {
    W = cv.width = window.innerWidth;
    H = cv.height = window.innerHeight;
  }
  window.addEventListener('resize', resize); resize();

  function loop() {
    t += 0.006;
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';
    blobs.forEach((b, i) => {
      const x = (Math.sin(t * b.s + i) * 0.4 + 0.5) * W;
      const y = (Math.cos(t * b.s * 1.3 + i) * 0.4 + 0.5) * H;
      const g = ctx.createRadialGradient(x, y, 0, x, y, b.r);
      const hue = (i * 30 + t * 120) % 360;
      g.addColorStop(0, `hsla(${hue},80%,60%,.08)`);
      g.addColorStop(1, 'hsla(0,0%,0%,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, b.r, 0, Math.PI * 2); ctx.fill();
    });
    ctx.globalCompositeOperation = 'source-over';
    requestAnimationFrame(loop);
  }
  loop();
})();

// ===== Menu burger (mobile) =====
(function () {
  const burger = document.getElementById('burger');
  const menu = document.getElementById('menu');
  if (burger && menu) {
    menu.classList.remove('open');
    burger.addEventListener('click', () => menu.classList.toggle('open'));
  }
})();

// ===== Reveal on scroll =====
(function () {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.14 });
  document.querySelectorAll('[data-reveal]').forEach(el => obs.observe(el));
})();

// ===== Lightbox (galería) =====
(function () {
  const grid = document.getElementById('galleryGrid');
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbClose = document.getElementById('lbClose');

  if (grid && lb && lbImg) {
    grid.addEventListener('click', (e) => {
      const img = e.target.closest && e.target.closest('img.zoom');
      if (!img) return;
      lbImg.src = img.src;
      lb.classList.add('open');
      lb.setAttribute('aria-hidden', 'false');
    });
  }
  if (lb) {
    lb.addEventListener('click', (e) => {
      if (e.target === lb) { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); }
    });
  }
  if (lbClose && lb) {
    lbClose.addEventListener('click', () => {
      lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true');
    });
  }
})();

// ===== Smooth scroll =====
(function () {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id && id.length > 1) {
        e.preventDefault();
        const el = document.querySelector(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
})();

// ===== Magnetic buttons (cursor reactive) =====
(function () {
  document.querySelectorAll('.magnet').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const r = btn.getBoundingClientRect();
      const mx = e.clientX - r.left; const my = e.clientY - r.top;
      btn.style.setProperty('--mx', mx + 'px');
      btn.style.setProperty('--my', my + 'px');
    });
  });
})();

// ===== Tilt cards (3D hover) =====
(function () {
  function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }
  document.querySelectorAll('.tilt').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const ry = clamp((px - .5) * 10, -10, 10);
      const rx = clamp(-(py - .5) * 10, -10, 10);
      card.style.setProperty('--ry', ry + 'deg');
      card.style.setProperty('--rx', rx + 'deg');
    });
    card.addEventListener('mouseleave', () => {
      card.style.setProperty('--ry', '0deg');
      card.style.setProperty('--rx', '0deg');
    });
  });
})();

// ===== Scramble text (logo) =====
(function () {
  const abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  function scramble(el) {
    const target = el.textContent; let i = 0;
    const iv = setInterval(() => {
      el.textContent = target.split('').map((ch, idx) =>
        idx < i ? ch : abc[Math.floor(Math.random() * abc.length)]
      ).join('');
      i++; if (i > target.length) { clearInterval(iv); el.textContent = target; }
    }, 40);
  }
  document.querySelectorAll('[data-scramble]').forEach(el => {
    setTimeout(() => scramble(el), 300);
  });
})();

// ===== Barras de habilidad y contadores =====
(function () {
  const toFill = document.querySelectorAll('.bar > div');
  const nums = document.querySelectorAll('.num');

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;

      // Progreso
      if (e.target.matches('.bar > div')) {
        const el = e.target;
        el.style.width = getComputedStyle(el).getPropertyValue('--val') || '0%';
      }

      // Contador
      if (e.target.matches('.num')) {
        const el = e.target;
        const target = parseInt(el.getAttribute('data-target'), 10) || 0;
        let cur = 0;
        const step = Math.max(1, Math.floor(target / 60));
        const iv = setInterval(() => {
          cur += step;
          if (cur >= target) { cur = target; clearInterval(iv); }
          el.textContent = cur;
        }, 16);
      }

      obs.unobserve(e.target);
    });
  }, { threshold: 0.6 });

  toFill.forEach(el => obs.observe(el));
  nums.forEach(el => obs.observe(el));
})();

// ===== Parallax image (hero) =====
(function () {
  const pImg = document.querySelector('.parallax');
  if (!pImg) return;
  window.addEventListener('scroll', () => {
    const y = window.scrollY || window.pageYOffset || 0;
    pImg.style.transform = 'translateY(' + (y * 0.12) + 'px)';
  });
})();

// ===== Form local =====
(function () {
  const form = document.getElementById('contactForm');
  const formMsg = document.getElementById('formMsg');
  if (!form || !formMsg) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    if (!data.name || !data.email || !data.message) { formMsg.textContent = 'Completa todos los campos.'; return; }
    formMsg.textContent = '¡Gracias! Te responderé pronto.';
    form.reset();
  });
})();
