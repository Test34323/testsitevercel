/* ============================================================
   script.js  –  Social Welfare Organisation Website (Static)
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- LANGUAGE TOGGLE ---------------------------- */
  const langToggle = document.getElementById('langToggle');
  const langBadge  = document.getElementById('langBadge');
  let currentLang  = localStorage.getItem('lang') || 'en';

  function applyLang(lang) {
    currentLang = lang;
    localStorage.setItem('lang', lang);
    document.querySelectorAll('[data-en]').forEach(el => {
      el.textContent = lang === 'kn' ? el.dataset.kn : el.dataset.en;
    });
    if (langBadge) langBadge.textContent = lang === 'kn' ? 'ಕನ್ನಡ' : 'EN';
    document.documentElement.lang = lang === 'kn' ? 'kn' : 'en';
    document.dispatchEvent(new CustomEvent('langChanged', { detail: lang }));
  }

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLang(currentLang === 'en' ? 'kn' : 'en');
    });
  }
  applyLang(currentLang);

  /* ---------- MOBILE HAMBURGER --------------------------- */
  const hamburger = document.querySelector('.hamburger');
  const navMenu   = document.querySelector('.nav-menu');
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', navMenu.classList.contains('open'));
    });
  }

  /* ---------- MOBILE DROPDOWN TOGGLE --------------------- */
  document.querySelectorAll('.nav-menu > li > a').forEach(link => {
    if (link.querySelector('.arrow')) {
      link.addEventListener('click', e => {
        if (window.innerWidth <= 768) {
          e.preventDefault();
          const li = link.parentElement;
          li.classList.toggle('open');
          const dd = li.querySelector('.dropdown-menu');
          if (dd) dd.style.display = li.classList.contains('open') ? 'block' : 'none';
        }
      });
    }
  });

  /* ---------- SEARCH FUNCTIONALITY ----------------------- */
  const searchForm  = document.getElementById('searchForm');
  const searchInput = document.getElementById('searchInput');
  if (searchForm) {
    searchForm.addEventListener('submit', e => {
      e.preventDefault();
      const q = searchInput.value.trim();
      if (q) showToast('Searching for: "' + q + '" …');
    });
  }

  /* ---------- BACK TO TOP -------------------------------- */
  const backTop = document.getElementById('backToTop');
  if (backTop) {
    window.addEventListener('scroll', () => {
      backTop.classList.toggle('visible', window.scrollY > 400);
    });
    backTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- LIGHTBOX ----------------------------------- */
  const lightbox = document.getElementById('lightbox');
  const lbImg    = document.getElementById('lbImg');
  const lbClose  = document.getElementById('lbClose');

  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (lightbox && lbImg && img) {
        lbImg.src = img.src;
        lbImg.alt = img.alt || 'Gallery image';
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    });
  });
  function closeLb() {
    if (lightbox) { lightbox.classList.remove('open'); document.body.style.overflow = ''; }
  }
  if (lbClose)  lbClose.addEventListener('click', closeLb);
  if (lightbox) lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLb(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });

  /* ---------- DONATE BUTTON ------------------------------ */
  document.querySelectorAll('.btn-donate').forEach(btn => {
    btn.addEventListener('click', () => {
      const url = btn.dataset.url || '#';
      if (url && url !== '#') window.open(url, '_blank');
      else showToast('Donation portal coming soon!');
    });
  });

  /* ---------- TOAST UTILITY ------------------------------ */
  function showToast(msg, duration) {
    duration = duration || 3500;
    var toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(function() { toast.classList.remove('show'); }, duration);
  }
  window.showToast = showToast;

  /* ---------- SCROLL REVEAL ANIMATION -------------------- */
  const revealEls = document.querySelectorAll(
    '.feature-card, .blog-card, .member-card, .gallery-item, .stat-item'
  );
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity   = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  revealEls.forEach(el => {
    el.style.opacity   = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });

  /* ---------- COUNTER ANIMATION (stats) ------------------ */
  const counterEls = document.querySelectorAll('.stat-value[data-count]');
  const cObserver  = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { animateCounter(entry.target); cObserver.unobserve(entry.target); }
    });
  }, { threshold: 0.5 });
  counterEls.forEach(el => cObserver.observe(el));

  function animateCounter(el) {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1500;
    const step = Math.ceil(target / (duration / 16));
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current.toLocaleString() + suffix;
      if (current >= target) clearInterval(timer);
    }, 16);
  }

  /* ---------- ACTIVE NAV LINK ---------------------------- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-menu > li > a').forEach(a => {
    const href = a.getAttribute('href');
    if (href && (href === currentPage || href === './' + currentPage)) {
      a.classList.add('active');
    }
  });

});
