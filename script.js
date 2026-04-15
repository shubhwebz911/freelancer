/**
 * PERSONAL BRAND TEMPLATE — script.js
 * ─────────────────────────────────────
 * Sections:
 *   1. Navbar scroll behaviour
 *   2. Mobile overlay menu
 *   3. Smooth-scroll for anchor links
 *   4. Intersection Observer – reveal animations
 *   5. Contact form validation & submission
 */

(function () {
  'use strict';

  /* ══════════════════════════════════════════════
     1. NAVBAR — shrinks + gains background on scroll
  ══════════════════════════════════════════════ */
  const navbar = document.getElementById('navbar');

  function handleNavScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll(); // run once on load


  /* ══════════════════════════════════════════════
     2. MOBILE OVERLAY MENU
  ══════════════════════════════════════════════ */
  const hamburger      = document.getElementById('hamburger');
  const mobileOverlay  = document.getElementById('mobile-overlay');
  const overlayClose   = document.getElementById('overlay-close');
  const overlayLinks   = mobileOverlay.querySelectorAll('a');

  function openMenu() {
    mobileOverlay.classList.add('open');
    document.body.classList.add('locked');
    hamburger.setAttribute('aria-expanded', 'true');
  }

  function closeMenu() {
    mobileOverlay.classList.remove('open');
    document.body.classList.remove('locked');
    hamburger.setAttribute('aria-expanded', 'false');
  }

  hamburger.addEventListener('click', openMenu);
  overlayClose.addEventListener('click', closeMenu);

  // Close when any nav link is clicked
  overlayLinks.forEach(link => link.addEventListener('click', closeMenu));

  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMenu();
  });


  /* ══════════════════════════════════════════════
     3. SMOOTH SCROLL — native with JS fallback
        (handles clicks on all anchor hrefs)
  ══════════════════════════════════════════════ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navH = navbar.offsetHeight;
      const top  = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });


  /* ══════════════════════════════════════════════
     4. INTERSECTION OBSERVER — fade-in on scroll
  ══════════════════════════════════════════════ */
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target); // animate once
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  revealEls.forEach(el => revealObserver.observe(el));


  /* ══════════════════════════════════════════════
     5. CONTACT FORM — validation & mock submit
  ══════════════════════════════════════════════ */
  const form        = document.getElementById('contact-form');
  const submitBtn   = form.querySelector('[type="submit"]');
  const successMsg  = document.getElementById('form-success');

  // Field references
  const fields = {
    name:    { el: document.getElementById('name'),    error: document.getElementById('name-error') },
    email:   { el: document.getElementById('email'),   error: document.getElementById('email-error') },
    message: { el: document.getElementById('message'), error: document.getElementById('message-error') },
  };

  // ─── Validators ────────────────────────────────
  const validators = {
    name:    val => val.trim().length >= 2
                   ? '' : 'Please enter your full name.',
    email:   val => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())
                   ? '' : 'Please enter a valid email address.',
    message: val => val.trim().length >= 10
                   ? '' : 'Your message should be at least 10 characters.',
  };

  // ─── Live validation on blur ────────────────────
  Object.keys(fields).forEach(key => {
    const { el, error } = fields[key];

    el.addEventListener('blur', () => {
      const msg = validators[key](el.value);
      error.textContent = msg;
      el.classList.toggle('error', !!msg);
    });

    el.addEventListener('input', () => {
      if (el.classList.contains('error')) {
        const msg = validators[key](el.value);
        error.textContent = msg;
        el.classList.toggle('error', !!msg);
      }
    });
  });

  // ─── Submit handler ─────────────────────────────
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Validate all fields
    let hasErrors = false;
    Object.keys(fields).forEach(key => {
      const { el, error } = fields[key];
      const msg = validators[key](el.value);
      error.textContent = msg;
      el.classList.toggle('error', !!msg);
      if (msg) hasErrors = true;
    });

    if (hasErrors) {
      // Focus first error
      const firstError = form.querySelector('.error');
      if (firstError) firstError.focus();
      return;
    }

    // ── Mock async submission ──
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    successMsg.classList.remove('visible');

    setTimeout(() => {
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;
      successMsg.classList.add('visible');
      form.reset();
      Object.keys(fields).forEach(key => fields[key].el.classList.remove('error'));

      // Auto-hide success message after 6s
      setTimeout(() => successMsg.classList.remove('visible'), 6000);
    }, 1800);
  });

})();
