/* ==========================================================================
   Sussex County Child & Family Counseling — Main JavaScript
   ========================================================================== */

(function () {
  'use strict';

  // ---------- DOM References ----------
  const header = document.getElementById('header');
  const navToggle = document.querySelector('.nav__toggle');
  const navMenu = document.querySelector('.nav__menu');
  const navLinks = document.querySelectorAll('.nav__link');
  const contactForm = document.getElementById('contactForm');
  const yearSpan = document.getElementById('currentYear');

  // ---------- Mobile Navigation ----------
  let overlay = null;

  function createOverlay() {
    overlay = document.createElement('div');
    overlay.classList.add('nav__overlay');
    document.body.appendChild(overlay);
    overlay.addEventListener('click', closeMenu);
  }

  function openMenu() {
    navMenu.classList.add('nav__menu--open');
    navToggle.classList.add('nav__toggle--active');
    navToggle.setAttribute('aria-expanded', 'true');
    if (overlay) overlay.classList.add('nav__overlay--visible');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    navMenu.classList.remove('nav__menu--open');
    navToggle.classList.remove('nav__toggle--active');
    navToggle.setAttribute('aria-expanded', 'false');
    if (overlay) overlay.classList.remove('nav__overlay--visible');
    document.body.style.overflow = '';
  }

  function toggleMenu() {
    const isOpen = navMenu.classList.contains('nav__menu--open');
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  createOverlay();
  navToggle.addEventListener('click', toggleMenu);

  // Close menu when a nav link is clicked
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (navMenu.classList.contains('nav__menu--open')) {
        closeMenu();
      }
    });
  });

  // ---------- Header Scroll Effect ----------
  let lastScroll = 0;

  function handleScroll() {
    const scrollY = window.scrollY;

    if (scrollY > 10) {
      header.classList.add('site-header--scrolled');
    } else {
      header.classList.remove('site-header--scrolled');
    }

    lastScroll = scrollY;
  }

  window.addEventListener('scroll', handleScroll, { passive: true });

  // ---------- Scroll Animations ----------
  function setupScrollAnimations() {
    const animatedElements = document.querySelectorAll(
      '.section__label, .section__title, .section__intro, ' +
      '.about__image-wrapper, .about__content, ' +
      '.pillar, .service-card, .format, ' +
      '.fees__rate, .fees__insurance, ' +
      '.contact__card, .contact__map, .contact__form-wrapper'
    );

    animatedElements.forEach(function (el) {
      el.classList.add('fade-in');
    });

    if (!('IntersectionObserver' in window)) {
      // Fallback: just show everything
      animatedElements.forEach(function (el) {
        el.classList.remove('fade-in');
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in--visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    animatedElements.forEach(function (el) {
      observer.observe(el);
    });
  }

  setupScrollAnimations();

  // ---------- Contact Form ----------
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const formData = new FormData(contactForm);
      const name = formData.get('name');
      const email = formData.get('email');
      const phone = formData.get('phone') || 'Not provided';
      const message = formData.get('message');

      // Basic validation
      if (!name || !email || !message) {
        alert('Please fill in all required fields.');
        return;
      }

      // For now, show a success message.
      // In production, this would POST to a backend or service like Formspree.
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;

      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;

      // Simulate submission delay
      setTimeout(function () {
        contactForm.innerHTML =
          '<div class="form__success">' +
          '<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:48px;height:48px;margin:0 auto var(--space-md);display:block;color:var(--color-primary);">' +
          '<circle cx="24" cy="24" r="20" stroke="currentColor" stroke-width="2"/>' +
          '<path d="M16 24l5 5 11-11" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
          '</svg>' +
          '<h3 style="font-family:var(--font-heading);font-size:1.25rem;margin-bottom:var(--space-sm);">Message Sent</h3>' +
          '<p style="color:var(--color-text-light);">Thank you, ' + escapeHtml(name) + '. I\'ll get back to you as soon as possible.</p>' +
          '<p style="color:var(--color-text-muted);font-size:0.875rem;margin-top:var(--space-md);">If this is urgent, please call <a href="tel:8622639076" style="color:var(--color-primary);font-weight:500;">(862) 263-9076</a>.</p>' +
          '</div>';
      }, 800);
    });
  }

  // ---------- Current Year ----------
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // ---------- Active Nav Highlighting ----------
  function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 120;

    sections.forEach(function (section) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(function (link) {
          link.classList.remove('nav__link--active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('nav__link--active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  // ---------- Utility ----------
  function escapeHtml(str) {
    var div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
  }
})();
