// Smooth scroll para anclas internas
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Ocultar/mostrar FAB según posición de scroll
const fab = document.querySelector('.fab');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const current = window.scrollY;
  // Ocultar al bajar rápido, mostrar al subir
  if (current > lastScroll + 60) {
    fab.style.opacity = '0';
    fab.style.pointerEvents = 'none';
    fab.style.transform = 'translateX(-50%) translateY(12px)';
  } else if (current < lastScroll - 20) {
    fab.style.opacity = '1';
    fab.style.pointerEvents = '';
    fab.style.transform = 'translateX(-50%) translateY(0)';
  }
  lastScroll = current;
}, { passive: true });

// Añadir clase al nav cuando hay scroll
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });