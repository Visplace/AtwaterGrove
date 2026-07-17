// Atwater Grove -- mobile navigation toggle

document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconMenu = document.getElementById('icon-menu');
  const iconClose = document.getElementById('icon-close');

  if (!menuToggle || !mobileMenu || !iconMenu || !iconClose) return;

  const closeMenu = () => {
    mobileMenu.classList.remove('is-open');
    iconMenu.classList.remove('icon--hidden');
    iconClose.classList.add('icon--hidden');
    menuToggle.setAttribute('aria-expanded', 'false');
  };

  const openMenu = () => {
    mobileMenu.classList.add('is-open');
    iconMenu.classList.add('icon--hidden');
    iconClose.classList.remove('icon--hidden');
    menuToggle.setAttribute('aria-expanded', 'true');
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    isOpen ? closeMenu() : openMenu();
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });
});
