(() => {
  'use strict';

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el) => {
    revealObserver.observe(el);
  });

  const staggerGroups = ['.products', '.savoir-faire__steps', '.atelier__stats'];
  staggerGroups.forEach((selector) => {
    const container = document.querySelector(selector);
    if (!container) return;
    Array.from(container.children).forEach((child, i) => {
      child.style.transitionDelay = `${i * 0.12}s`;
    });
  });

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

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const el = entry.target;
        counterObserver.unobserve(el);

        const target = parseInt(el.dataset.count, 10);
        if (isNaN(target)) return;

        let current = 0;
        const duration = 1600;
        const steps = Math.min(target, 60);
        const stepTime = Math.max(Math.floor(duration / steps), 25);
        const increment = Math.max(Math.floor(target / steps), 1);

        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          el.textContent = current.toLocaleString();
        }, stepTime);
      });
    },
    { threshold: 0.5 }
  );

  document.querySelectorAll('[data-count]').forEach((el) => {
    counterObserver.observe(el);
  });

  let ticking = false;
  const heroContent = document.querySelector('.hero__content');

  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const scrollY = window.scrollY;
      if (heroContent && scrollY < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrollY * 0.1}px)`;
        heroContent.style.opacity = 1 - scrollY / (window.innerHeight * 0.7);
      }
      ticking = false;
    });
  });

  if (window.matchMedia('(pointer: fine)').matches) {
    const cursor = document.createElement('div');
    Object.assign(cursor.style, {
      position: 'fixed',
      width: '72px',
      height: '72px',
      borderRadius: '50%',
      border: '1px solid rgba(184, 149, 106, 0.5)',
      pointerEvents: 'none',
      zIndex: '1000',
      transition: 'transform 0.2s ease, opacity 0.3s ease',
      opacity: '0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '0.6rem',
      textTransform: 'uppercase',
      letterSpacing: '0.14em',
      color: 'rgba(44, 40, 36, 0.7)',
      fontFamily: "'Cormorant Garamond', Georgia, serif",
      fontWeight: '600',
    });
    cursor.textContent = 'Discover';
    document.body.appendChild(cursor);

    document.querySelectorAll('.product').forEach((item) => {
      item.addEventListener('mouseenter', () => {
        cursor.style.opacity = '1';
        cursor.style.transform = 'scale(1)';
      });
      item.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
        cursor.style.transform = 'scale(0.5)';
      });
      item.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX - 36 + 'px';
        cursor.style.top = e.clientY - 36 + 'px';
      });
    });
  }
})();
