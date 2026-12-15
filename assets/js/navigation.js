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

  /* Active Navigation Link Highlight (including Home on index.html) */
  function markActiveNavLinks() {
    const rawPage = (window.location.pathname || '').split('/').pop();
    const pageAlias = {
      'blog-single.html': 'blog.html',
      'practice-area-single.html': 'practice-areas.html',
    };
    const currentPage = pageAlias[rawPage] || (!rawPage ? 'index.html' : rawPage);
    document.querySelectorAll('.main-nav .nav-link, .mobile-drawer__link').forEach(function (link) {
      const href = (link.getAttribute('href') || '').split('#')[0].split('/').pop();
      if (href === currentPage) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  window.syncActiveNavLinks = markActiveNavLinks;
  markActiveNavLinks();

  /* Mobile Drawer (Delegated so dynamically synced headers stay interactive) */
  function getDrawerParts() {
    return {
      openBtn: document.querySelector('.mobile-menu-toggle'),
      closeBtn: document.querySelector('.mobile-drawer__close'),
      drawer: document.getElementById('mobile-drawer'),
    };
  }

  function openDrawer() {
    const parts = getDrawerParts();
    if (!parts.drawer) return;
    parts.drawer.classList.add('is-open');
    parts.drawer.setAttribute('aria-hidden', 'false');
    if (parts.openBtn) parts.openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    if (parts.closeBtn) parts.closeBtn.focus();
  }

  function closeDrawer() {
    const parts = getDrawerParts();
    if (!parts.drawer) return;
    parts.drawer.classList.remove('is-open');
    parts.drawer.setAttribute('aria-hidden', 'true');
    if (parts.openBtn) {
      parts.openBtn.setAttribute('aria-expanded', 'false');
      parts.openBtn.focus();
    }
    document.body.style.overflow = '';
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeAllDropdowns(null);
      const parts = getDrawerParts();
      if (parts.drawer && parts.drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    }
  });

  document.addEventListener('click', function (e) {
    if (e.target.closest('.mobile-menu-toggle')) {
      openDrawer();
      return;
    }
    if (e.target.closest('.mobile-drawer__close')) {
      closeDrawer();
      return;
    }
    const drawerLink = e.target.closest('#mobile-drawer a');
    if (drawerLink) {
      const parts = getDrawerParts();
      if (parts.drawer) {
        parts.drawer.classList.remove('is-open');
        parts.drawer.setAttribute('aria-hidden', 'true');
        if (parts.openBtn) parts.openBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    }
  });
})();
