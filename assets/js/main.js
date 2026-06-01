/* ============================================================
   main.js — Portfolio JavaScript
   Handles: Navigation, Lightbox, Scroll Reveal, Custom Cursor,
            Skill Bars, Touch Swipe, Keyboard Navigation
   ============================================================ */

'use strict';

/* ══════════════════════════════════════════
   CUSTOM CURSOR
══════════════════════════════════════════ */
(function initCursor() {
  if (!window.matchMedia('(pointer: fine)').matches) return;

  const cursor = document.createElement('div');
  cursor.className = 'cursor';
  document.body.appendChild(cursor);

  let mouseX = 0, mouseY = 0;
  let curX = 0, curY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  const hoverTargets = 'a, button, .masonry-item, .featured-grid__item, .category-card, .filter-btn';

  document.addEventListener('mouseover', e => {
    if (e.target.closest(hoverTargets)) cursor.classList.add('hovering');
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest(hoverTargets)) cursor.classList.remove('hovering');
  });

  function animateCursor() {
    curX += (mouseX - curX) * 0.30;
    curY += (mouseY - curY) * 0.30;
    cursor.style.left = curX + 'px';
    cursor.style.top  = curY + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();
})();

/* ══════════════════════════════════════════
   NAVIGATION
══════════════════════════════════════════ */
(function initNav() {
  const nav    = document.querySelector('.nav');
  const burger = document.querySelector('.nav__burger');
  const mobile = document.querySelector('.nav__mobile');

  if (!nav) return;

  // Scrolled state
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  // Active link
  const links = document.querySelectorAll('.nav__links a, .nav__mobile a');
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // Hamburger
  if (burger && mobile) {
    burger.addEventListener('click', () => {
      const isOpen = burger.classList.toggle('open');
      mobile.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobile.addEventListener('click', e => {
      if (e.target.tagName === 'A') {
        burger.classList.remove('open');
        mobile.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }
})();

/* ══════════════════════════════════════════
   SCROLL REVEAL
══════════════════════════════════════════ */
(function initScrollReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  items.forEach(el => observer.observe(el));
})();

/* ══════════════════════════════════════════
   SKILL BARS ANIMATION
══════════════════════════════════════════ */
(function initSkillBars() {
  const bars = document.querySelectorAll('.skill-item__fill');
  if (!bars.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  bars.forEach(bar => observer.observe(bar));
})();

/* ══════════════════════════════════════════
   GALLERY FILTER (masonry pages)
══════════════════════════════════════════ */
(function initFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('.masonry-item');
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      items.forEach(item => {
        const cat = item.dataset.category;
        const show = filter === 'all' || cat === filter;
        item.style.transition = 'opacity 0.4s, transform 0.4s';
        if (show) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
})();

/* ══════════════════════════════════════════
   LIGHTBOX
══════════════════════════════════════════ */
(function initLightbox() {
  /* Gather all gallery items on this page */
  const galleryItems = Array.from(document.querySelectorAll('.masonry-item[data-src], .featured-grid__item[data-src]'));
  if (!galleryItems.length) return;

  /* Build lightbox DOM */
  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', 'Image viewer');
  lb.innerHTML = `
    <div class="lightbox__bg"></div>
    <button class="lightbox__close" aria-label="Close">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
    </button>
    <button class="lightbox__arrow lightbox__arrow--prev" aria-label="Previous image">
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
    </button>
    <button class="lightbox__arrow lightbox__arrow--next" aria-label="Next image">
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
    </button>
    <div class="lightbox__container">
      <div class="lightbox__img-wrap">
        <img class="lightbox__img" src="" alt="" loading="lazy">
      </div>
      <div class="lightbox__info">
        <p class="lightbox__title"></p>
        <p class="lightbox__category"></p>
        <p class="lightbox__counter"></p>
      </div>
    </div>
  `;
  document.body.appendChild(lb);

  const lbImg      = lb.querySelector('.lightbox__img');
  const lbTitle    = lb.querySelector('.lightbox__title');
  const lbCat      = lb.querySelector('.lightbox__category');
  const lbCounter  = lb.querySelector('.lightbox__counter');
  const lbInfo     = lb.querySelector('.lightbox__info');

  let currentIndex = 0;

  /* Filter to only visible items */
  function getVisible() {
    return galleryItems.filter(el => el.style.opacity !== '0.15');
  }

  function open(index) {
    const visible = getVisible();
    currentIndex = index;
    const item = visible[currentIndex];
    if (!item) return;

    lbImg.src      = item.dataset.src;
    lbImg.alt      = item.dataset.title || '';
    lbTitle.textContent   = item.dataset.title || '';
    lbCat.textContent     = item.dataset.category || '';
    lbCounter.textContent = `${currentIndex + 1} / ${visible.length}`;

    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
    lb.focus();

    // Preload adjacent
    const prev = visible[currentIndex - 1];
    const next = visible[currentIndex + 1];
    if (prev) new Image().src = prev.dataset.src;
    if (next) new Image().src = next.dataset.src;
  }

  function navigate(dir) {
    const visible = getVisible();
    const newIndex = (currentIndex + dir + visible.length) % visible.length;
    lbImg.classList.add('fade-out');
    lbInfo.classList.add('fade-out');
    setTimeout(() => {
      lbImg.classList.remove('fade-out');
      lbInfo.classList.remove('fade-out');
      open(newIndex);
    }, 220);
  }

  function close() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => { lbImg.src = ''; }, 350);
  }

  // Open on click
  galleryItems.forEach((item, i) => {
    item.addEventListener('click', () => {
      const visible = getVisible();
      const visIdx = visible.indexOf(item);
      if (visIdx !== -1) open(visIdx);
    });
  });

  // Controls
  lb.querySelector('.lightbox__bg').addEventListener('click', close);
  lb.querySelector('.lightbox__close').addEventListener('click', close);
  lb.querySelector('.lightbox__arrow--prev').addEventListener('click', () => navigate(-1));
  lb.querySelector('.lightbox__arrow--next').addEventListener('click', () => navigate(1));

  // Keyboard
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape')     close();
    if (e.key === 'ArrowLeft')  navigate(-1);
    if (e.key === 'ArrowRight') navigate(1);
  });

  // Touch swipe
  let touchStartX = 0;
  lb.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) navigate(dx < 0 ? 1 : -1);
  });
})();

/* ══════════════════════════════════════════
   SMOOTH ANCHOR SCROLL
══════════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});