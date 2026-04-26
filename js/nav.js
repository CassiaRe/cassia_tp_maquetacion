document.addEventListener("DOMContentLoaded", function () {
  const navToggle = document.getElementById("navToggle"); /* botón hamburguesa */
  const siteNav = document.getElementById("siteNav"); /* panel del menú */
  const navLinks = document.querySelectorAll(".nav-link"); /* links del nav */

  if (!navToggle || !siteNav) return; /* corta si falta algo */

  function closeMenu() {
    siteNav.classList.remove("is-open"); /* cierra panel */
    navToggle.classList.remove("is-active"); /* resetea icono */
    navToggle.setAttribute("aria-expanded", "false"); /* actualiza accesibilidad */
  }

  function openMenu() {
    siteNav.classList.add("is-open"); /* abre panel */
    navToggle.classList.add("is-active"); /* activa icono */
    navToggle.setAttribute("aria-expanded", "true"); /* actualiza accesibilidad */
  }

  navToggle.addEventListener("click", function () {
    if (siteNav.classList.contains("is-open")) { /* revisa estado actual */
      closeMenu(); /* cierra si estaba abierto */
    } else {
      openMenu(); /* abre si estaba cerrado */
    }
  });

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      closeMenu(); /* cierra al navegar */
    });
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 1024) {
      closeMenu(); /* resetea al volver a desktop */
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeMenu(); /* cierra con tecla escape */
    }
  });
});