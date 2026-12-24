// ═══════════════════════════════════════════
//   OMKAR LOKHANDE PORTFOLIO — main.js
// ═══════════════════════════════════════════

// 1. Sticky navbar surface on scroll
const navbar = document.getElementById('navbar');
const onScroll = () => {
  navbar?.classList.toggle('scrolled', window.scrollY > 40);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// 2. Mobile navigation drawer
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

const setMenuOpen = (open) => {
  navLinks?.classList.toggle('open', open);
  hamburger?.setAttribute('aria-expanded', String(open));
};

hamburger?.addEventListener('click', () => {
  setMenuOpen(!navLinks?.classList.contains('open'));
});

navLinks?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenuOpen(false));
});

// 3. Scroll reveal
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// 4. Active navigation link indicator
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav__links a');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navAnchors.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  },
  { rootMargin: '-35% 0px -55% 0px' }
);

sections.forEach((sec) => sectionObserver.observe(sec));
