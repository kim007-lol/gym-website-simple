// ——— HAMBURGER MENU ———
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ——— CACHED ELEMENTS ———
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');
const revealElements = document.querySelectorAll('.reveal');
const counters = document.querySelectorAll('.stat-number');
const statsSection = document.getElementById('stats');
let countersStarted = false;
let scrollTicking = false;

// ——— SINGLE SCROLL HANDLER (throttled with rAF) ———
function onScroll() {
  if (scrollTicking) return;
  scrollTicking = true;

  requestAnimationFrame(() => {
    const scrollY = window.scrollY;
    const windowHeight = window.innerHeight;

    // Sticky navbar
    navbar.classList.toggle('scrolled', scrollY > 60);

    // Back to top visibility
    backToTop.classList.toggle('visible', scrollY > 500);

    // Scroll reveal
    revealElements.forEach(el => {
      if (!el.classList.contains('active') && el.getBoundingClientRect().top < windowHeight - 80) {
        el.classList.add('active');
      }
    });

    // Counter animation
    if (!countersStarted && statsSection) {
      const rect = statsSection.getBoundingClientRect();
      if (rect.top < windowHeight && rect.bottom > 0) {
        countersStarted = true;
        counters.forEach(counter => {
          const target = parseInt(counter.getAttribute('data-target'));
          const prefix = counter.getAttribute('data-prefix') || '';
          const suffix = counter.getAttribute('data-suffix') || '';
          let current = 0;
          const increment = target / 60;
          const update = () => {
            current += increment;
            if (current < target) {
              counter.textContent = prefix + Math.ceil(current) + suffix;
              requestAnimationFrame(update);
            } else {
              counter.textContent = prefix + target + suffix;
            }
          };
          update();
        });
      }
    }

    scrollTicking = false;
  });
}

window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('load', onScroll);

// ——— BACK TO TOP CLICK ———
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ——— SMOOTH SCROLL FOR ANCHORS ———
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
