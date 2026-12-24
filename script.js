const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

// Progreso de lectura: una línea fina que acompaña el recorrido por la página.
const progress = document.querySelector('.scroll-progress');
let scrollTicking = false;
function updateScrollEffects() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = max > 0 ? window.scrollY / max : 0;
  progress?.style.setProperty('--scroll-scale', ratio);
  document.body.classList.toggle('has-scrolled', window.scrollY > 24);
  scrollTicking = false;
}
window.addEventListener('scroll', () => {
  if (!scrollTicking) {
    window.requestAnimationFrame(updateScrollEffects);
    scrollTicking = true;
  }
}, { passive: true });
updateScrollEffects();

// Apariciones por bloques, con pequeños desfases para crear ritmo editorial.
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.13, rootMargin: '0px 0px -35px 0px' });

document.querySelectorAll('.reveal, .image-reveal').forEach((el, index) => {
  if (el.classList.contains('service-card')) el.style.setProperty('--reveal-delay', `${(index % 3) * 110}ms`);
  revealObserver.observe(el);
});

// Parallax muy sutil en fotografías grandes; se desactiva en móvil y reduced motion.
const motionOK = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const desktop = window.matchMedia('(min-width: 900px)');
const heroImage = document.querySelector('.hero-visual img');
let parallaxTicking = false;
function updateParallax() {
  if (motionOK && desktop.matches && heroImage) {
    const rect = heroImage.parentElement.getBoundingClientRect();
    const progressInView = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
    const offset = (progressInView - 0.5) * 22;
    heroImage.style.setProperty('--parallax-y', `${offset}px`);
  } else if (heroImage) {
    heroImage.style.setProperty('--parallax-y', '0px');
  }
  parallaxTicking = false;
}
window.addEventListener('scroll', () => {
  if (!parallaxTicking) {
    window.requestAnimationFrame(updateParallax);
    parallaxTicking = true;
  }
}, { passive: true });
updateParallax();

// Formulario de muestra: no transmite ni almacena datos.
document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('.form-success').textContent = '¡Gracias! Esta es una demostración; el formulario todavía no envía solicitudes.';
  event.target.reset();
});
