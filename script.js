// ==================== NAVBAR SCROLL EFFECT ====================
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.backgroundColor = 'rgba(10, 10, 10, 0.98)';
    navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.55)';
  } else {
    navbar.style.backgroundColor = 'rgba(10, 10, 10, 0.95)';
    navbar.style.boxShadow = 'none';
  }
});

// ==================== HAMBURGER MENU TOGGLE ====================
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
const navButtons = document.querySelector('.nav-buttons');

let menuOpen = false;

function openMenu() {
  navLinks.style.cssText = `
    display: flex;
    flex-direction: column;
    position: absolute;
    top: 52px;
    left: 0;
    width: 100%;
    background: rgba(10,10,10,0.98);
    padding: 20px 24px 10px;
    gap: 18px;
    z-index: 999;
    border-bottom: 1px solid rgba(255,255,255,0.07);
    backdrop-filter: blur(10px);
  `;
  navButtons.style.cssText = `
    display: flex;
    flex-direction: column;
    position: absolute;
    top: ${52 + navLinks.childElementCount * 42}px;
    left: 0;
    width: 100%;
    background: rgba(10,10,10,0.98);
    padding: 10px 24px 22px;
    gap: 10px;
    z-index: 998;
    border-bottom: 1px solid rgba(255,255,255,0.07);
    backdrop-filter: blur(10px);
  `;
  navButtons.querySelectorAll('button').forEach(btn => {
    btn.style.width = '100%';
    btn.style.padding = '12px 20px';
  });
  menuOpen = true;
}

function closeMenu() {
  navLinks.removeAttribute('style');
  navButtons.removeAttribute('style');
  navButtons.querySelectorAll('button').forEach(btn => btn.removeAttribute('style'));
  menuOpen = false;
}

if (hamburger) {
  hamburger.addEventListener('click', () => {
    menuOpen ? closeMenu() : openMenu();
  });
}

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  if (menuOpen && !navbar.contains(e.target)) {
    closeMenu();
  }
});

// Close menu when a nav link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    if (menuOpen) closeMenu();
  });
});

// Close menu on resize to desktop
window.addEventListener('resize', () => {
  if (window.innerWidth > 768 && menuOpen) {
    closeMenu();
  }
});

// ==================== SMOOTH SCROLL ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ==================== SCROLL REVEAL ANIMATION ====================
const revealElements = document.querySelectorAll(
  '.stat-item, .service-card, .why-card, .about-content, .about-image'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(28px)';
  el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
  revealObserver.observe(el);
});

// ==================== COUNTER ANIMATION ====================
function animateCounters() {
  const counters = document.querySelectorAll('.stat-item h2');
  counters.forEach(counter => {
    const text = counter.textContent;
    const numMatch = text.match(/\d+/);
    if (!numMatch) return;
    const target = parseInt(numMatch[0]);
    const suffix = text.replace(/[\d]/g, '');
    let current = 0;
    const step = Math.ceil(target / 40);
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      counter.textContent = current + suffix;
      if (current >= target) clearInterval(timer);
    }, 30);
  });
}

const statsSection = document.querySelector('.stats');
let countersStarted = false;

const statsObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !countersStarted) {
    countersStarted = true;
    animateCounters();
    statsObserver.disconnect();
  }
}, { threshold: 0.4 });

if (statsSection) statsObserver.observe(statsSection);
