// ── Hamburger Menu ──
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('header nav ul');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('open');
});

// Cerrar menú al hacer click en un link
document.querySelectorAll('header nav ul li a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('open');
  });
});