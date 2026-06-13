/**
 * ============================================
 * LINUX MINT - JavaScript Principal
 * Funcionalidades interactivas de la página
 * ============================================
 */

(function () {
  'use strict';

  /* --- Referencias a elementos del DOM --- */
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.navbar__link');
  const backToTop = document.getElementById('backToTop');
  const fadeElements = document.querySelectorAll('.fade-in');

  /* ============================================
     NAVEGACIÓN: Scroll y estado activo
     ============================================ */

  /**
   * Añade sombra a la navbar al hacer scroll
   */
  function handleNavbarScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('navbar--scrolled');
    } else {
      navbar.classList.remove('navbar--scrolled');
    }
  }

  /**
   * Resalta el enlace de navegación correspondiente a la sección visible
   */
  function highlightActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + navbar.offsetHeight + 100;

    sections.forEach(function (section) {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + sectionId) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  /* ============================================
     MENÚ MÓVIL: Toggle
     ============================================ */

  /**
   * Abre/cierra el menú de navegación en dispositivos móviles
   */
  function toggleMobileMenu() {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
  }

  /**
   * Cierra el menú móvil al seleccionar un enlace
   */
  function closeMobileMenu() {
    navToggle.classList.remove('active');
    navMenu.classList.remove('active');
    document.body.style.overflow = '';
  }

  /* ============================================
     BOTÓN VOLVER ARRIBA
     ============================================ */

  /**
   * Muestra u oculta el botón flotante según la posición del scroll
   */
  function handleBackToTop() {
    if (window.scrollY > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }

  /**
   * Desplaza suavemente al inicio de la página
   */
  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  /* ============================================
     ANIMACIONES AL SCROLL (Intersection Observer)
     ============================================ */

  /**
   * Observa elementos con clase .fade-in y los anima al entrar en viewport
   */
  function initScrollAnimations() {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -60px 0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    fadeElements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ============================================
     BARRAS DE RECURSOS: Animación al scroll
     ============================================ */

  /**
   * Anima las barras de consumo de recursos en la sección de escritorios
   */
  function initResourceBars() {
    const resourceBars = document.querySelectorAll('.resource-bar__fill');

    const barObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const targetWidth = bar.style.width;
          bar.style.width = '0%';
          requestAnimationFrame(function () {
            setTimeout(function () {
              bar.style.width = targetWidth;
            }, 200);
          });
          barObserver.unobserve(bar);
        }
      });
    }, { threshold: 0.5 });

    resourceBars.forEach(function (bar) {
      barObserver.observe(bar);
    });
  }

  /* ============================================
     SCROLL SUAVE para enlaces internos
     ============================================ */

  /**
   * Implementa scroll suave para todos los anclas internas
   */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          const offsetTop = targetElement.offsetTop - navbar.offsetHeight;

          window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
          });

          closeMobileMenu();
        }
      });
    });
  }

  /* ============================================
     GALERÍA: Efecto hover con escala
     ============================================ */

  /**
   * Añade efecto de elevación a los items de la galería
   */
  function initGalleryEffects() {
    const galleryItems = document.querySelectorAll('.gallery__item');

    galleryItems.forEach(function (item) {
      item.addEventListener('mouseenter', function () {
        this.style.zIndex = '10';
      });

      item.addEventListener('mouseleave', function () {
        this.style.zIndex = '';
      });
    });
  }

  /* ============================================
     CONTADOR DE SCROLL (rendimiento optimizado)
     ============================================ */

  let ticking = false;

  /**
   * Agrupa las funciones de scroll en un requestAnimationFrame
   * para evitar cálculos excesivos
   */
  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(function () {
        handleNavbarScroll();
        highlightActiveSection();
        handleBackToTop();
        ticking = false;
      });
      ticking = true;
    }
  }

  /* ============================================
     INICIALIZACIÓN
     ============================================ */

  function init() {
    initSmoothScroll();
    initScrollAnimations();
    initResourceBars();
    initGalleryEffects();

    window.addEventListener('scroll', onScroll, { passive: true });

    if (navToggle) {
      navToggle.addEventListener('click', toggleMobileMenu);
    }

    navLinks.forEach(function (link) {
      link.addEventListener('click', closeMobileMenu);
    });

    if (backToTop) {
      backToTop.addEventListener('click', scrollToTop);
    }

    document.addEventListener('click', function (e) {
      if (
        navMenu.classList.contains('active') &&
        !navMenu.contains(e.target) &&
        !navToggle.contains(e.target)
      ) {
        closeMobileMenu();
      }
    });

    handleNavbarScroll();
    handleBackToTop();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
