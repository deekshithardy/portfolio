(() => {
  'use strict';

  /* ---------------------------------------------------------
     NAV: scrolled state + mobile toggle
  --------------------------------------------------------- */
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 24);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------------------------------------------------------
     ACTIVE SECTION HIGHLIGHT
  --------------------------------------------------------- */
  const sections = document.querySelectorAll('main section[id], main#home');
  const navAnchors = document.querySelectorAll('[data-nav]');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navAnchors.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

  document.querySelectorAll('#hero, #about, #skills, #projects, #experience, #education, #achievements, #contact')
    .forEach(sec => sectionObserver.observe(sec));

  /* ---------------------------------------------------------
     TYPING ANIMATION
  --------------------------------------------------------- */
  const roles = [
    'Aspiring Data Analyst',
    'Data Science Student',
    'Machine Learning Enthusiast',
    'Business Intelligence Enthusiast'
  ];
  const typedEl = document.getElementById('typedRole');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (typedEl && !reducedMotion) {
    let roleIndex = 0, charIndex = 0, deleting = false;

    const TYPE_SPEED = 55;
    const DELETE_SPEED = 30;
    const HOLD_TIME = 1500;

    const tick = () => {
      const current = roles[roleIndex];

      if (!deleting) {
        charIndex++;
        typedEl.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          setTimeout(tick, HOLD_TIME);
          return;
        }
        setTimeout(tick, TYPE_SPEED);
      } else {
        charIndex--;
        typedEl.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(tick, 300);
          return;
        }
        setTimeout(tick, DELETE_SPEED);
      }
    };

    setTimeout(tick, 900);
  }

  /* ---------------------------------------------------------
     SCROLL REVEAL
  --------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');

  if (reducedMotion) {
    revealEls.forEach(el => el.classList.add('in-view'));
  } else {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('in-view'), i * 40);
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(el => revealObserver.observe(el));
  }

  /* ---------------------------------------------------------
     AMBIENT CURSOR GLOW (desktop only, respects reduced motion)
  --------------------------------------------------------- */
  const glow = document.getElementById('cursorGlow');
  if (glow && !reducedMotion && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('mousemove', (e) => {
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;
    }, { passive: true });
  } else if (glow) {
    glow.style.display = 'none';
  }

  /* ---------------------------------------------------------
     RESUME DOWNLOAD LINKS
     Point both resume buttons at the same file. Replace
     assets/resume.pdf with the real file when it's ready.
  --------------------------------------------------------- */
  const resumeHref = 'assets/resume.pdf';
  ['resumeBtn', 'resumeCard'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.setAttribute('href', resumeHref);
      el.setAttribute('download', 'Palakala_Deekshitha_Resume.pdf');
    }
  });

})();
