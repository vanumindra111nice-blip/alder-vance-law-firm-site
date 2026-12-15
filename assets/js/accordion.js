/* ==========================================================================
   ACCORDION.JS — Accessible FAQ Accordions
   ========================================================================== */

(function () {
  'use strict';

  const groups = document.querySelectorAll('.faq-two-col-grid, .faq-list');
  if (!groups.length) return;

  function setTriggerState(trigger, open) {
    trigger.setAttribute('aria-expanded', String(open));
    const panelId = trigger.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;
    if (panel) {
      panel.hidden = !open;
    }
    const item = trigger.closest('.faq-item');
    if (item) {
      item.classList.toggle('is-active', open);
    }
  }

  groups.forEach(function (group) {
    // Skip nested .faq-list when already managed by a parent .faq-two-col-grid
    if (group.classList.contains('faq-list') && group.closest('.faq-two-col-grid')) return;

    const triggers = Array.from(group.querySelectorAll('.faq-trigger'));
    if (!triggers.length) return;

    // On initial page load / refresh, automatically keep only the 1st item open
    triggers.forEach(function (trigger, index) {
      setTriggerState(trigger, index === 0);
    });

    triggers.forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

        // Close all items in this accordion group before opening clicked item
        triggers.forEach(function (other) {
          if (other !== trigger) {
            setTriggerState(other, false);
          }
        });

        setTriggerState(trigger, !isExpanded);
      });
    });
  });
})();
