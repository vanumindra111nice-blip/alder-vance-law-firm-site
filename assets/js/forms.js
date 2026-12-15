/* ==========================================================================
   FORMS.JS — Accessible Form Validation (Demo) & Blog Filter/Search
   ========================================================================== */

(function () {
  'use strict';

  /* 1. Demonstration Contact / Consultation Forms */
  const forms = document.querySelectorAll('[data-demo-form]');

  function setError(field, message) {
    field.setAttribute('aria-invalid', 'true');
    const errorEl = field.closest('.form-field')?.querySelector('.form-error');
    if (errorEl) errorEl.textContent = message;
  }

  function clearError(field) {
    field.removeAttribute('aria-invalid');
    const errorEl = field.closest('.form-field')?.querySelector('.form-error');
    if (errorEl) errorEl.textContent = '';
  }

  forms.forEach(function (form) {
    const statusEl = form.querySelector('.form-status');

    form.querySelectorAll('input, select, textarea').forEach(function (field) {
      field.addEventListener('input', function () {
        clearError(field);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      let isValid = true;
      let firstInvalid = null;

      const requiredFields = form.querySelectorAll('[required]');
      requiredFields.forEach(function (field) {
        clearError(field);
        const val = field.type === 'checkbox' ? field.checked : field.value.trim();

        if (!val) {
          isValid = false;
          setError(field, field.dataset.errorMsg || 'This field is required.');
          if (!firstInvalid) firstInvalid = field;
          return;
        }

        if (field.type === 'email') {
          const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
          if (!emailOk) {
            isValid = false;
            setError(field, 'Please enter a valid email address.');
            if (!firstInvalid) firstInvalid = field;
          }
        }
      });

      if (!isValid) {
        if (statusEl) {
          statusEl.className = 'form-status is-error';
          statusEl.textContent = 'Please review the highlighted fields before submitting.';
        }
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (statusEl) {
        statusEl.className = 'form-status is-success';
        statusEl.textContent =
          'Thank you. This is a demonstration form — no personal data has been transmitted to an external server.';
      }
      form.reset();
    });
  });

  /* 2. Blog Category Filters & Live Search */
  const filterButtons = document.querySelectorAll('[data-blog-filter]');
  const searchInput = document.getElementById('blog-search-input');
  const blogCards = document.querySelectorAll('.blog-card[data-category]');
  const emptyNotice = document.getElementById('blog-empty-notice');

  if (blogCards.length) {
    let activeCategory = 'all';
    let searchQuery = '';

    function applyBlogFilters() {
      let visibleCount = 0;
      blogCards.forEach(function (card) {
        const cat = (card.dataset.category || '').toLowerCase();
        const text = card.textContent.toLowerCase();
        const catMatch = activeCategory === 'all' || cat === activeCategory;
        const queryMatch = !searchQuery || text.includes(searchQuery);
        const show = catMatch && queryMatch;
        card.hidden = !show;
        if (show) visibleCount += 1;
      });
      if (emptyNotice) {
        emptyNotice.hidden = visibleCount > 0;
      }
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterButtons.forEach(function (b) {
          b.classList.remove('is-active');
        });
        btn.classList.add('is-active');
        activeCategory = (btn.dataset.blogFilter || 'all').toLowerCase();
        applyBlogFilters();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        searchQuery = searchInput.value.trim().toLowerCase();
        applyBlogFilters();
      });
    }
  }
})();
