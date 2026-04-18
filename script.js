(function() {
  const loader = document.getElementById('loader');
  function hideLoader() {
    if (loader) {
      loader.classList.add('hidden');
      setTimeout(() => {
        if (loader) loader.style.display = 'none';
      }, 600);
    }
  }
  document.addEventListener('DOMContentLoaded', () => setTimeout(hideLoader, 400));
  window.addEventListener('load', () => setTimeout(hideLoader, 250));
  setTimeout(hideLoader, 1400);

  AOS.init({ duration: 700, once: true, offset: 40 });

  const cursor = document.getElementById('cursor');
  if (cursor && window.innerWidth > 768) {
    let mx = 0, my = 0, cx = 0, cy = 0;
    document.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
    });
    function animateCursor() {
      cx += (mx - cx) * 0.18;
      cy += (my - cy) * 0.18;
      cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%,-50%)`;
      requestAnimationFrame(animateCursor);
    }
    animateCursor();
    const hoverTargets = document.querySelectorAll('a, button, .social-btn, .project-card, .stat-card, .btn-glass, .contact-btn');
    hoverTargets.forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
  }

  const canvas = document.getElementById('particle-canvas');
  let ctx = canvas.getContext('2d');
  let w, h, particles = [], animId;
  const isMobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
  const pCount = isMobile ? 35 : 60;

  function resizeCanvas() {
    w = innerWidth;
    h = innerHeight;
    canvas.width = w;
    canvas.height = h;
    initParticles();
  }

  class Particle {
    constructor() {
      this.x = Math.random() * w;
      this.y = Math.random() * h;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = (Math.random() - 0.5) * 0.25;
      this.r = Math.random() * 1.6 + 1;
      this.c = `rgba(150, 110, 255, ${Math.random() * 0.5 + 0.2})`;
    }
    update() {
      this.x += this.vx;
      if (this.x < 0) this.x = w;
      if (this.x > w) this.x = 0;
      this.y += this.vy;
      if (this.y < 0) this.y = h;
      if (this.y > h) this.y = 0;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.c;
      ctx.fill();
    }
  }

  function initParticles() {
    particles = [];
    for (let i = 0; i < pCount; i++) particles.push(new Particle());
  }

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        let dx = particles[i].x - particles[j].x;
        let dy = particles[i].y - particles[j].y;
        let distSq = dx * dx + dy * dy;
        if (distSq < 15000) {
          let op = (1 - Math.sqrt(distSq) / 140) * 0.2;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(168, 85, 247, ${op})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }
    }
  }

  function animateParticles() {
    if (!ctx) return;
    ctx.clearRect(0, 0, w, h);
    for (let p of particles) {
      p.update();
      p.draw();
    }
    drawConnections();
    animId = requestAnimationFrame(animateParticles);
  }

  window.addEventListener('resize', () => { resizeCanvas(); });
  resizeCanvas();
  animateParticles();

  const modal = document.getElementById('modalOverlay');
  const lihatBtn = document.getElementById('lihatDetailBtn');
  const closeModal = document.getElementById('closeModalBtn');
  if (lihatBtn) lihatBtn.onclick = () => modal.classList.add('active');
  if (closeModal) closeModal.onclick = () => modal.classList.remove('active');
  if (modal) modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
  });

  const downloadBtn = document.getElementById('downloadQrBtn');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      const a = document.createElement('a');
      a.href = 'qris.jpg';
      a.download = 'qris.jpg';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    });
  }

  const copyBtn = document.getElementById('copyDanaBtn');
  const toast = document.getElementById('toastMessage');
  function showToast(msg) {
    toast.textContent = msg || "✅ Nomor disalin!";
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2000);
  }
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('085198674436');
        showToast("Nomor berhasil disalin ✅");
      } catch (e) {
        showToast("Salin manual: 085198674436");
      }
    });
  }

  const navLinks = document.querySelectorAll('.nav-links a');
  navLinks.forEach(a => {
    a.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href && href !== '#' && href.startsWith('#')) {
        e.preventDefault();
        const targetId = href.slice(1);
        const targetEl = document.getElementById(targetId);
        if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
      } else if (href === '#') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });
})();