/* =====================================================================
   script.js — small bits of interactivity. NO database, NO server.
   ===================================================================== */

// --- Mobile nav toggle ---
const nav = document.querySelector('.nav');
const navToggle = document.getElementById('navToggle');

if (navToggle) {
  navToggle.addEventListener('click', () => nav.classList.toggle('is-open'));
}

document.querySelectorAll('.nav__links a').forEach(a => {
  a.addEventListener('click', () => nav.classList.remove('is-open'));
});

// --- Contact form: Web3Forms ---
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');

if (form) {
  form.addEventListener('submit', () => {
    status.classList.remove('error');
    status.textContent = 'Sending message...';
  });
}

// --- Reveal-on-scroll animation ---
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.card, .skill-card, .project, .step, .contact-form').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(16px)';
  el.style.transition = 'opacity .6s ease, transform .6s ease';
  observer.observe(el);
});