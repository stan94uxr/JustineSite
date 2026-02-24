(() => {
  'use strict';

  // Scroll-triggered reveal animations
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el) => {
    revealObserver.observe(el);
  });

  // Stagger siblings that share a parent
  const staggerGroups = ['.work__grid', '.process__steps', '.about__stats'];
  staggerGroups.forEach((selector) => {
    const container = document.querySelector(selector);
    if (!container) return;
    Array.from(container.children).forEach((child, i) => {
      child.style.transitionDelay = `${i * 0.1}s`;
    });
  });

  // Mobile menu toggle
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('is-active');
      mobileMenu.classList.toggle('is-open');
      document.body.style.overflow = mobileMenu.classList.contains('is-open') ? 'hidden' : '';
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('is-active');
        mobileMenu.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    });
  }

  // Counter animation for stats
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const el = entry.target;
        counterObserver.unobserve(el);

        const target = parseInt(el.dataset.count, 10);
        if (isNaN(target)) return;

        let current = 0;
        const duration = 1200;
        const stepTime = Math.max(Math.floor(duration / target), 30);

        const timer = setInterval(() => {
          current++;
          el.textContent = current;
          if (current >= target) clearInterval(timer);
        }, stepTime);
      });
    },
    { threshold: 0.5 }
  );

  document.querySelectorAll('[data-count]').forEach((el) => {
    counterObserver.observe(el);
  });

  // Smooth parallax on hero
  let ticking = false;
  const hero = document.querySelector('.hero__content');

  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const scrollY = window.scrollY;
      if (hero && scrollY < window.innerHeight) {
        hero.style.transform = `translateY(${scrollY * 0.15}px)`;
        hero.style.opacity = 1 - scrollY / (window.innerHeight * 0.8);
      }
      ticking = false;
    });
  });

  // Cursor follower on work items (desktop only)
  if (window.matchMedia('(pointer: fine)').matches) {
    const cursor = document.createElement('div');
    Object.assign(cursor.style, {
      position: 'fixed',
      width: '80px',
      height: '80px',
      borderRadius: '50%',
      border: '1px solid rgba(196, 62, 42, 0.6)',
      pointerEvents: 'none',
      zIndex: '1000',
      transition: 'transform 0.15s ease, opacity 0.3s ease',
      opacity: '0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '0.6rem',
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
      color: 'rgba(26, 26, 26, 0.8)',
      mixBlendMode: 'normal',
    });
    cursor.textContent = 'View';
    document.body.appendChild(cursor);

    document.querySelectorAll('.work__item').forEach((item) => {
      item.addEventListener('mouseenter', () => {
        cursor.style.opacity = '1';
        cursor.style.transform = 'scale(1)';
      });
      item.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
        cursor.style.transform = 'scale(0.5)';
      });
      item.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX - 40 + 'px';
        cursor.style.top = e.clientY - 40 + 'px';
      });
    });
  }
})();
