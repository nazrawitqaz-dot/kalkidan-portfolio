/* ============================================================
   KALKIDAN ABINET — PORTFOLIO  |  script.js
   ============================================================ */

'use strict';

/* ===== PRELOADER ===== */
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  setTimeout(() => {
    preloader.classList.add('hide');
    // Remove from DOM after transition
    preloader.addEventListener('transitionend', () => preloader.remove(), { once: true });
    // Trigger AOS after load
    triggerAOS();
  }, 800);
});

/* ===== CUSTOM CURSOR ===== */
const cursorDot = document.getElementById('cursorDot');
const cursorOutline = document.getElementById('cursorOutline');

let mouseX = 0, mouseY = 0;
let outlineX = 0, outlineY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top = mouseY + 'px';
});

// Smooth cursor outline
function animateCursor() {
  outlineX += (mouseX - outlineX) * 0.12;
  outlineY += (mouseY - outlineY) * 0.12;
  cursorOutline.style.left = outlineX + 'px';
  cursorOutline.style.top = outlineY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

// Cursor effects on interactive elements
document.querySelectorAll('a, button, .project-card, .service-card, .skill-icon-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursorOutline.style.width = '60px';
    cursorOutline.style.height = '60px';
    cursorOutline.style.borderColor = 'var(--accent)';
    cursorOutline.style.opacity = '0.8';
  });
  el.addEventListener('mouseleave', () => {
    cursorOutline.style.width = '36px';
    cursorOutline.style.height = '36px';
    cursorOutline.style.borderColor = 'var(--accent)';
    cursorOutline.style.opacity = '0.5';
  });
});

/* ===== THEME TOGGLE ===== */
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const htmlEl = document.documentElement;

// Load saved theme
const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
htmlEl.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = htmlEl.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  htmlEl.setAttribute('data-theme', next);
  localStorage.setItem('portfolio-theme', next);
  updateThemeIcon(next);
});

function updateThemeIcon(theme) {
  themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

/* ===== NAVBAR ===== */
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const navLinkItems = document.querySelectorAll('.nav-link');

// Sticky navbar
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveNavLink();
  handleBackToTop();
  handleScrollAnimations();
});

// Mobile menu
navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close mobile menu on link click
navLinkItems.forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// Active nav link on scroll
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const scrollPos = window.scrollY + 100;

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');
    const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

    if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
      navLinkItems.forEach(l => l.classList.remove('active'));
      if (navLink) navLink.classList.add('active');
    }
  });
}

/* ===== TYPING ANIMATION ===== */
const typedEl = document.getElementById('typedText');
const phrases = [
  'Software Developer',
  'CS Student',
  'Web Developer',
  'Problem Solver',
  'Technology Enthusiast',
  'Database Developer',
];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingTimeout;

function type() {
  const currentPhrase = phrases[phraseIndex];

  if (isDeleting) {
    typedEl.textContent = currentPhrase.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedEl.textContent = currentPhrase.substring(0, charIndex + 1);
    charIndex++;
  }

  let delay = isDeleting ? 60 : 110;

  if (!isDeleting && charIndex === currentPhrase.length) {
    delay = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    delay = 400;
  }

  typingTimeout = setTimeout(type, delay);
}

// Start typing after preloader
setTimeout(type, 1200);

/* ===== PARTICLES ===== */
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const particleCount = 30;
  const colors = ['#4f8ef7', '#7c3aed', '#a78bfa', '#60a5fa'];

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';

    const size = Math.random() * 6 + 2;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const left = Math.random() * 100;
    const duration = Math.random() * 15 + 10;
    const delay = Math.random() * -20;

    particle.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      left: ${left}%;
      bottom: -10px;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
    `;

    container.appendChild(particle);
  }
}
createParticles();

/* ===== PROFILE IMAGE FALLBACK ===== */
function handleImageFallbacks() {
  const profileImg = document.getElementById('profileImg');
  const photoFallback = document.getElementById('photoFallback');
  const aboutImg = document.getElementById('aboutImg');
  const aboutFallback = document.getElementById('aboutFallback');

  if (profileImg) {
    profileImg.addEventListener('error', () => {
      profileImg.style.display = 'none';
      photoFallback.style.display = 'flex';
    });
    // Check if image already failed
    if (!profileImg.complete || profileImg.naturalWidth === 0) {
      profileImg.style.display = 'none';
      photoFallback.style.display = 'flex';
    }
  }

  if (aboutImg) {
    aboutImg.addEventListener('error', () => {
      aboutImg.style.display = 'none';
      aboutFallback.style.display = 'flex';
    });
    if (!aboutImg.complete || aboutImg.naturalWidth === 0) {
      aboutImg.style.display = 'none';
      aboutFallback.style.display = 'flex';
    }
  }
}
handleImageFallbacks();

/* ===== SKILL BARS ANIMATION ===== */
function animateSkillBars() {
  const bars = document.querySelectorAll('.bar-fill');
  bars.forEach(bar => {
    bar.classList.add('animated');
  });
}

/* ===== COUNTER ANIMATION ===== */
function animateCounters() {
  const counters = document.querySelectorAll('.counter');
  counters.forEach(counter => {
    if (counter.dataset.animated) return;
    counter.dataset.animated = true;

    const target = parseInt(counter.getAttribute('data-target'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const update = () => {
      current += step;
      if (current < target) {
        counter.textContent = Math.floor(current);
        requestAnimationFrame(update);
      } else {
        counter.textContent = target;
      }
    };
    requestAnimationFrame(update);
  });
}

/* ===== INTERSECTION OBSERVER (scroll animations) ===== */
function triggerAOS() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Add animation delay from data attribute
        const delay = entry.target.getAttribute('data-aos-delay') || 0;
        setTimeout(() => {
          entry.target.classList.add('aos-animate');
        }, parseInt(delay));

        // Trigger skill bars when skills section enters view
        if (entry.target.closest('#skills')) {
          animateSkillBars();
        }
        // Trigger counters when achievements section enters view
        if (entry.target.closest('#achievements')) {
          animateCounters();
        }
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -50px 0px'
  });

  document.querySelectorAll('[data-aos]').forEach(el => observer.observe(el));
}

// Also handle scroll-triggered animations separately for skill bars / counters
function handleScrollAnimations() {
  const skillsSection = document.getElementById('skills');
  const achievementsSection = document.getElementById('achievements');

  if (skillsSection) {
    const rect = skillsSection.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.8) {
      animateSkillBars();
    }
  }
  if (achievementsSection) {
    const rect = achievementsSection.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.8) {
      animateCounters();
    }
  }
}

/* ===== BACK TO TOP ===== */
const backToTopBtn = document.getElementById('backToTop');

function handleBackToTop() {
  if (window.scrollY > 400) {
    backToTopBtn.classList.add('show');
  } else {
    backToTopBtn.classList.remove('show');
  }
}

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ===== SMOOTH SCROLL ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ===== CONTACT FORM ===== */
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const submitBtn = document.getElementById('submitBtn');
const btnText = document.getElementById('btnText');
const btnLoading = document.getElementById('btnLoading');

function validateForm() {
  let valid = true;
  const fields = [
    { id: 'name', errorId: 'nameError', label: 'Name', minLen: 2 },
    { id: 'email', errorId: 'emailError', label: 'Email', isEmail: true },
    { id: 'subject', errorId: 'subjectError', label: 'Subject', minLen: 3 },
    { id: 'message', errorId: 'messageError', label: 'Message', minLen: 10 },
  ];

  fields.forEach(field => {
    const input = document.getElementById(field.id);
    const error = document.getElementById(field.errorId);
    const value = input.value.trim();

    input.classList.remove('error');
    error.textContent = '';

    if (!value) {
      input.classList.add('error');
      error.textContent = `${field.label} is required.`;
      valid = false;
    } else if (field.minLen && value.length < field.minLen) {
      input.classList.add('error');
      error.textContent = `${field.label} must be at least ${field.minLen} characters.`;
      valid = false;
    } else if (field.isEmail) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        input.classList.add('error');
        error.textContent = 'Please enter a valid email address.';
        valid = false;
      }
    }
  });

  return valid;
}

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    // Show loading state
    btnText.style.display = 'none';
    btnLoading.style.display = 'inline-flex';
    submitBtn.disabled = true;

    // Simulate form submission (replace with real backend/EmailJS integration)
    setTimeout(() => {
      btnText.style.display = 'inline-flex';
      btnLoading.style.display = 'none';
      submitBtn.disabled = false;
      formSuccess.classList.add('show');
      contactForm.reset();

      setTimeout(() => {
        formSuccess.classList.remove('show');
      }, 5000);
    }, 1800);
  });

  // Live validation clear on input
  contactForm.querySelectorAll('input, textarea').forEach(input => {
    input.addEventListener('input', () => {
      input.classList.remove('error');
      const errorEl = document.getElementById(input.id + 'Error');
      if (errorEl) errorEl.textContent = '';
    });
  });
}

/* ===== FOOTER YEAR ===== */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ===== TOOLTIP FOR SKILL ICONS ===== */
document.querySelectorAll('[data-tooltip]').forEach(el => {
  el.setAttribute('title', el.getAttribute('data-tooltip'));
});

/* ===== NAVBAR CLOSE ON OUTSIDE CLICK ===== */
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    navToggle.classList.remove('open');
    navLinks.classList.remove('open');
  }
});

/* ===== INITIAL CALL ===== */
handleBackToTop();
updateActiveNavLink();
