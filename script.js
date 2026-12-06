document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menu-toggle');
  const navbar = document.getElementById('navbar');
  const submenuToggles = document.querySelectorAll('.submenu-toggle');
  const submenuParents = document.querySelectorAll('.has-submenu');

  // Función auxiliar para cerrar todos los submenús abiertos
  function closeAllSubmenus(exceptItem = null) {
    submenuParents.forEach((item) => {
      if (item !== exceptItem) {
        item.classList.remove('is-open');
        const btn = item.querySelector('.submenu-toggle');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 1. Abrir / cerrar el menú principal (hamburguesa en móvil)
  menuToggle.addEventListener('click', (e) => {
    e.stopPropagation(); // Evita que el evento llegue al document y lo cierre de inmediato
    const isOpen = navbar.classList.toggle('is-open');
    menuToggle.classList.toggle('is-active', isOpen);
    menuToggle.setAttribute('aria-expanded', isOpen);

    // Si cerramos el menú móvil, también cerramos sus submenús internos
    if (!isOpen) {
      closeAllSubmenus();
    }
  });

  // 2. Abrir / cerrar cada submenú al hacer clic en su flecha
  submenuToggles.forEach((toggle) => {
    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();

      const parentItem = toggle.closest('.has-submenu');
      const isCurrentlyOpen = parentItem.classList.contains('is-open');

      // Cierra otros submenús abiertos (comportamiento de acordeón)
      closeAllSubmenus(parentItem);

      // Alterna el submenú actual
      parentItem.classList.toggle('is-open', !isCurrentlyOpen);
      toggle.setAttribute('aria-expanded', !isCurrentlyOpen);
    });
  });

  // 3. Cerrar menús si el usuario hace clic fuera del header
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && !menuToggle.contains(e.target)) {
      closeAllSubmenus();
      navbar.classList.remove('is-open');
      menuToggle.classList.remove('is-active');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });

  // 4. Cerrar menús al presionar la tecla Escape (Accesibilidad)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllSubmenus();
      navbar.classList.remove('is-open');
      menuToggle.classList.remove('is-active');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });
});