/* ==========================================================================
   NAVIGATION.JS — Accessible Dropdowns & Mobile Drawer
   ========================================================================== */

(function () {
  'use strict';

  /* Desktop Practice Areas Dropdown */
  const dropdownItems = document.querySelectorAll('.nav-item--has-dropdown');

  function closeAllDropdowns(except) {
    dropdownItems.forEach(function (item) {
      if (item !== except) {
        item.classList.remove('is-open');
        const btn = item.querySelector('.nav-dropdown-btn');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  dropdownItems.forEach(function (item) {
    const btn = item.querySelector('.nav-dropdown-btn');
    if (!btn) return;

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      const willOpen = !item.classList.contains('is-open');
      closeAllDropdowns(item);
      item.classList.toggle('is-open', willOpen);
      btn.setAttribute('aria-expanded', String(willOpen));
    });
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.nav-item--has-dropdown')) {
      closeAllDropdowns(null);
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeAllDropdowns(null);
      if (drawer && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    }
  });

  /* Mobile Drawer */
  const openBtn = document.querySelector('.mobile-menu-toggle');
  const closeBtn = document.querySelector('.mobile-drawer__close');
  const drawer = document.getElementById('mobile-drawer');

  function openDrawer() {
    if (!drawer) return;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    if (openBtn) {
      openBtn.setAttribute('aria-expanded', 'false');
      openBtn.focus();
    }
    document.body.style.overflow = '';
  }

  if (openBtn && drawer) {
    openBtn.addEventListener('click', openDrawer);
  }

  if (closeBtn && drawer) {
    closeBtn.addEventListener('click', closeDrawer);
  }

  if (drawer) {
    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        drawer.classList.remove('is-open');
        drawer.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      });
    });
  }
})();
