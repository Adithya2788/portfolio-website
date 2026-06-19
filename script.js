/* =====================================================
   ADITHYA A — PERSONAL PORTFOLIO
   script.js
   ===================================================== */

'use strict';

// ===== LOADER =====
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (!loader) return;
  // Ensure min display time for the animation to look good
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
    // Trigger hero reveal animations after loader hides
    triggerHeroAnimations();
  }, 1500);
});

// Block scroll while loading
document.body.style.overflow = 'hidden';

// ===== HERO ANIMATIONS =====
function triggerHeroAnimations() {
  const heroElements = document.querySelectorAll('#hero .reveal-up, #hero .reveal-right');
  heroElements.forEach((el, i) => {
    const delay = parseFloat(el.style.getPropertyValue('--delay') || '0');
    setTimeout(() => {
      el.classList.add('visible');
    }, delay * 1000 + 100);
  });
}

// ===== NAVIGATION =====
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

// Scroll-based navbar styling
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const currentScroll = window.scrollY;
  if (currentScroll > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  lastScroll = currentScroll;
}, { passive: true });

// Hamburger menu toggle
hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', isOpen);
  mobileMenu.classList.toggle('open', isOpen);
  mobileMenu.setAttribute('aria-hidden', !isOpen);
});

// Close mobile menu on link click
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', true);
  });
});

// Close mobile menu on outside click
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', true);
  }
});

// ===== ACTIVE NAV LINK HIGHLIGHT =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}, {
  rootMargin: '-30% 0px -60% 0px',
  threshold: 0
});

sections.forEach(s => sectionObserver.observe(s));

// ===== SCROLL REVEAL ANIMATIONS =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Animate skill bars when skills section is visible
      const fills = entry.target.querySelectorAll('.skill-fill');
      fills.forEach(fill => {
        setTimeout(() => fill.classList.add('animated'), 200);
      });
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -60px 0px'
});

document.querySelectorAll('.reveal-up, .reveal-right').forEach(el => {
  // Skip hero elements — handled separately
  if (!el.closest('#hero')) {
    revealObserver.observe(el);
  }
});

// Also animate skill bars when they enter viewport
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach((fill, i) => {
        setTimeout(() => fill.classList.add('animated'), i * 150);
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skills-category').forEach(cat => {
  skillObserver.observe(cat);
});

// ===== BACK TO TOP BUTTON =====
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
}, { passive: true });

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Keyboard accessible
backToTop.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
});

// ===== SMOOTH SCROLL FOR ALL ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const navHeight = navbar.offsetHeight;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    }
  });
});

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const btn = this.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;

    // Simple client-side validation
    const name = this.querySelector('#name').value.trim();
    const email = this.querySelector('#email').value.trim();
    const message = this.querySelector('#message').value.trim();

    if (!name || !email || !message) {
      showFormFeedback(btn, '⚠ Please fill in all required fields.', 'error');
      return;
    }

    if (!isValidEmail(email)) {
      showFormFeedback(btn, '⚠ Please enter a valid email address.', 'error');
      return;
    }

    // Simulate form submission
    btn.disabled = true;
    btn.innerHTML = `<span>Sending...</span>`;

    setTimeout(() => {
      btn.innerHTML = `<span>✓ Message Sent!</span>`;
      btn.style.background = '#4ade80';
      btn.style.color = '#061e14';
      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.disabled = false;
        btn.style.background = '';
        btn.style.color = '';
        contactForm.reset();
      }, 3000);
    }, 1500);
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showFormFeedback(btn, message, type) {
  const existing = document.querySelector('.form-feedback');
  if (existing) existing.remove();

  const feedback = document.createElement('p');
  feedback.className = 'form-feedback';
  feedback.textContent = message;
  feedback.style.cssText = `
    font-size: 0.8rem;
    padding: 0.6rem 1rem;
    border-radius: 6px;
    background: ${type === 'error' ? 'rgba(255,80,80,0.1)' : 'rgba(131,153,88,0.1)'};
    color: ${type === 'error' ? '#ff8080' : 'var(--c-accent)'};
    border: 1px solid ${type === 'error' ? 'rgba(255,80,80,0.3)' : 'var(--border)'};
    text-align: center;
  `;

  btn.parentNode.insertBefore(feedback, btn);
  setTimeout(() => feedback.remove(), 4000);
}

// ===== SUBTLE CURSOR TRAIL EFFECT (desktop only) =====
if (window.matchMedia('(hover: hover)').matches && window.innerWidth > 768) {
  const trail = document.createElement('div');
  trail.style.cssText = `
    position: fixed;
    width: 6px; height: 6px;
    background: rgba(131, 153, 88, 0.4);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9998;
    transition: transform 0.15s ease;
    mix-blend-mode: screen;
  `;
  document.body.appendChild(trail);

  let mouseX = 0, mouseY = 0;
  let trailX = 0, trailY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateTrail() {
    trailX += (mouseX - trailX) * 0.12;
    trailY += (mouseY - trailY) * 0.12;
    trail.style.left = `${trailX - 3}px`;
    trail.style.top = `${trailY - 3}px`;
    requestAnimationFrame(animateTrail);
  }
  animateTrail();
}

// ===== STAT COUNTER ANIMATION =====
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat-number').forEach(stat => {
        const target = stat.textContent;
        const numMatch = target.match(/[\d.]+/);
        if (!numMatch) return;

        const num = parseFloat(numMatch[0]);
        const suffix = target.replace(numMatch[0], '');
        const isDecimal = target.includes('.');
        const duration = 1200;
        const steps = 50;
        const increment = num / steps;
        let current = 0;
        let step = 0;

        const timer = setInterval(() => {
          current += increment;
          step++;
          const display = isDecimal ? current.toFixed(2) : Math.floor(current);
          stat.textContent = (step >= steps ? num : display) + suffix;
          if (step >= steps) {
            clearInterval(timer);
            stat.textContent = target;
          }
        }, duration / steps);
      });
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const aboutStats = document.querySelector('.about-stats');
if (aboutStats) statObserver.observe(aboutStats);

// ===== KEYBOARD NAVIGATION SUPPORT =====
document.addEventListener('keydown', (e) => {
  // ESC closes mobile menu
  if (e.key === 'Escape') {
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', true);
  }
});

// ===== PREVENT LAYOUT SHIFT ON FONT LOAD =====
document.documentElement.classList.add('fonts-loading');
if ('fonts' in document) {
  document.fonts.ready.then(() => {
    document.documentElement.classList.remove('fonts-loading');
    document.documentElement.classList.add('fonts-loaded');
  });
}

// ===== LOG =====
console.log('%c Adithya A — Portfolio', 'color: #839958; font-size: 1.2em; font-weight: bold;');
console.log('%c Built with curiosity & care.', 'color: #9faa84;');
