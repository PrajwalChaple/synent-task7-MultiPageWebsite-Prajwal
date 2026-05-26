/* ============================================================
   SYNENT NEXUS — GLOBAL JAVASCRIPT
   main.js: Navigation, Theme Controls, Scroll reveals
   ============================================================ */

(function () {
  'use strict';

  /* 1. ACTIVE LINK HIGHLIGHTER */
  function initActiveNavLinks() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    const links = document.querySelectorAll('.nav-link, .mobile-nav-link');
    links.forEach(link => {
      const href = link.getAttribute('href');
      if (href === path || (path === '' && href === 'index.html')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  /* 2. STICKY HEADER MORPH */
  function initHeaderMorph() {
    const header = document.getElementById('main-header');
    if (!header) return;
    const checkScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 20);
    };
    window.addEventListener('scroll', checkScroll, { passive: true });
    checkScroll(); // initial state
  }

  /* 3. MOBILE MENU DRAWER CONTROLLER */
  function initMobileMenu() {
    const hamburger = document.getElementById('hamburger-btn');
    const closeBtn = document.getElementById('mobile-close');
    const menu = document.getElementById('mobile-menu');

    if (!hamburger || !menu) return;

    const toggleOpen = () => {
      const isOpen = menu.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
      hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    };

    const closeMenu = () => {
      menu.classList.remove('open');
      hamburger.classList.remove('open');
      document.body.style.overflow = '';
      hamburger.setAttribute('aria-expanded', 'false');
    };

    hamburger.addEventListener('click', toggleOpen);
    if (closeBtn) closeBtn.addEventListener('click', closeMenu);

    // Close mobile links on click
    menu.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    // Close on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });

    // Close on outside click
    menu.addEventListener('click', (e) => {
      if (e.target === menu) closeMenu();
    });
  }

  /* 4. HIGH CONTRAST THEME SYSTEM */
  function initThemeToggle() {
    const toggles = document.querySelectorAll('.theme-toggle');
    if (!toggles.length) return;

    const currentTheme = localStorage.getItem('sn-editorial-theme') || 'light';
    applyTheme(currentTheme);

    toggles.forEach(toggle => {
      toggle.addEventListener('click', () => {
        const activeTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const nextTheme = activeTheme === 'light' ? 'dark' : 'light';
        applyTheme(nextTheme);
        localStorage.setItem('sn-editorial-theme', nextTheme);
      });
    });

    function applyTheme(theme) {
      document.documentElement.setAttribute('data-theme', theme);
      toggles.forEach(toggle => {
        toggle.innerHTML = theme === 'light' ? '🌙' : '☀️';
        toggle.setAttribute('aria-label', theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode');
        toggle.title = theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode';
      });
    }
  }

  /* 5. INTERSECTION OBSERVER SCROLL REVEALS */
  function initScrollReveals() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // trigger once
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

    elements.forEach(el => observer.observe(el));
  }

  /* 6. LOGARITHMIC METRIC COUNTERS */
  function initCounters() {
    const counters = document.querySelectorAll('.counter');
    if (!counters.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.getAttribute('data-target')) || 0;
        const suffix = el.getAttribute('data-suffix') || '';
        const decimals = parseInt(el.getAttribute('data-decimals')) || 0;
        const duration = 1600;
        const start = performance.now();

        const run = (now) => {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 4); // easeOutQuart
          const val = target * eased;
          el.textContent = val.toFixed(decimals) + suffix;

          if (progress < 1) requestAnimationFrame(run);
        };

        requestAnimationFrame(run);
        observer.unobserve(el);
      });
    }, { threshold: 0.4 });

    counters.forEach(el => observer.observe(el));
  }

  /* 7. FAQ & METHODOLOGY ACCORDIONS */
  function initAccordions() {
    document.querySelectorAll('.accordion-header').forEach(header => {
      header.addEventListener('click', () => {
        const isCurrentOpen = header.classList.contains('open');
        const container = header.closest('.accordion-wrapper') || document.body;

        // Close sibling panels
        container.querySelectorAll('.accordion-header.open').forEach(openHeader => {
          openHeader.classList.remove('open');
          openHeader.nextElementSibling.classList.remove('open');
          openHeader.setAttribute('aria-expanded', 'false');
        });

        if (!isCurrentOpen) {
          header.classList.add('open');
          header.nextElementSibling.classList.add('open');
          header.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* 8. MINIMALIST TOAST SYSTEM */
  window.showToast = function (title, bodyText, alertType = 'info', delay = 3500) {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const typeIcons = { success: '⚡', error: '✕', info: '✦', warning: '⚡' };
    const alertBox = document.createElement('div');
    alertBox.className = `toast ${alertType}`;
    alertBox.innerHTML = `
      <div class="toast-icon">${typeIcons[alertType] || typeIcons.info}</div>
      <div class="toast-text">
        <div class="toast-title">${title}</div>
        ${bodyText ? `<div class="toast-body">${bodyText}</div>` : ''}
      </div>
    `;

    container.appendChild(alertBox);

    // Double frame buffer trigger to register animation
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        alertBox.classList.add('show');
      });
    });

    setTimeout(() => {
      alertBox.classList.remove('show');
      alertBox.addEventListener('transitionend', () => alertBox.remove(), { once: true });
    }, delay);
  };

  /* 9. ANCHOR SMOOTH SCROLLS */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(btn => {
      btn.addEventListener('click', function (e) {
        const hash = this.getAttribute('href');
        if (hash === '#') return;
        const target = document.querySelector(hash);
        if (target) {
          e.preventDefault();
          const top = target.getBoundingClientRect().top + window.scrollY - 84;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      });
    });
  }

  /* 10. BACK TO TOP TOGGLES */
  function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;
    window.addEventListener('scroll', () => {
      const isScrolled = window.scrollY > 350;
      btn.style.opacity = isScrolled ? '1' : '0';
      btn.style.pointerEvents = isScrolled ? 'all' : 'none';
    }, { passive: true });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* DOM CONTENT LOADER INITIALIZER */
  document.addEventListener('DOMContentLoaded', () => {
    initActiveNavLinks();
    initHeaderMorph();
    initMobileMenu();
    initThemeToggle();
    initScrollReveals();
    initCounters();
    initAccordions();
    initSmoothScroll();
    initBackToTop();
  });

})();

// chore(main): clean console telemetry, reset timers, and polish disclosures
