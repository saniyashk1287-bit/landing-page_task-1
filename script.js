const nav = document.getElementById('main-nav');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
const links = document.querySelectorAll('.nav-links a[data-section]');
const sections = document.querySelectorAll('section[id]');

// Scroll behaviour — toggle class + update progress bar
function onScroll() {
  const scrollY = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const pct = maxScroll > 0 ? (scrollY / maxScroll * 100).toFixed(2) : 0;

  nav.style.setProperty('--scroll-pct', pct + '%');
  nav.classList.toggle('scrolled', scrollY > 60);
  updateActiveLink();
}

// Highlight nav link matching current section
function updateActiveLink() {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  links.forEach(a => {
    a.classList.toggle(
      'active',
      a.dataset.section === current && !a.classList.contains('nav-cta')
    );
  });
}

// Hamburger toggle (mobile)
hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

window.addEventListener('scroll', onScroll, { passive: true });
onScroll();