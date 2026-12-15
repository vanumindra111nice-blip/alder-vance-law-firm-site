/* ==========================================================================
   MAIN.JS — Scroll Reveal, Sticky Header, Practice Showcase & Back-to-Top
   ========================================================================== */

(function () {
  'use strict';

  document.documentElement.classList.add('js-enabled');

  /* 0. Load Canonical Header, Mobile Drawer & Footer From Home Page (index.html) */
  const currentHeader = document.querySelector('header.site-header[data-section="header"]');
  const currentDrawer = document.getElementById('mobile-drawer');
  const currentFooter = document.querySelector('footer.site-footer[data-section="footer"]');
  const pathName = (window.location.pathname || '').split('/').pop();
  const isHomePage = !pathName || pathName === 'index.html';

  if (!isHomePage && /^https?:$/.test(window.location.protocol) && (currentHeader || currentFooter)) {
    fetch('index.html', { cache: 'no-cache' })
      .then(function (res) {
        return res.ok ? res.text() : null;
      })
      .then(function (html) {
        if (!html) return;
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const homeHeader = doc.querySelector('header.site-header[data-section="header"]');
        const homeDrawer = doc.getElementById('mobile-drawer');
        const homeFooter = doc.querySelector('footer.site-footer[data-section="footer"]');

        if (currentHeader && homeHeader) {
          const newHeader = document.importNode(homeHeader, true);
          currentHeader.replaceWith(newHeader);
          onScroll();
        }
        if (currentDrawer && homeDrawer) {
          currentDrawer.replaceWith(document.importNode(homeDrawer, true));
        }
        if (typeof window.syncActiveNavLinks === 'function') {
          window.syncActiveNavLinks();
        }
        if (currentFooter && homeFooter) {
          currentFooter.replaceWith(document.importNode(homeFooter, true));
        }
      })
      .catch(function () {
        // Keep identical static fallback header/footer if fetch is unavailable
      });
  }

  /* 1. Sticky Header Scroll State */
  const backToTop = document.querySelector('.back-to-top');

  function onScroll() {
    const y = window.scrollY || window.pageYOffset;
    const activeHeader = document.querySelector('.site-header');
    if (activeHeader) {
      activeHeader.classList.toggle('is-scrolled', y > 24);
    }
    if (backToTop) {
      backToTop.classList.toggle('is-visible', y > 480);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* 2. Intersection Observer + Scroll Check for Subtle Reveals */
  const reveals = Array.from(document.querySelectorAll('.reveal'));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function revealVisibleElements() {
    const triggerBottom = window.innerHeight + 80;
    reveals.forEach(function (el) {
      if (el.classList.contains('is-visible')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= triggerBottom && rect.bottom >= -80) {
        el.classList.add('is-visible');
      }
    });
  }

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) {
      el.classList.add('is-visible');
    });
  } else {
    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px 80px 0px' }
    );

    reveals.forEach(function (el) {
      observer.observe(el);
    });
    window.addEventListener('scroll', revealVisibleElements, { passive: true });
    revealVisibleElements();
  }

  /* 3. About Section Counter-Increment Band */
  const counterBand = document.querySelector('.about-counters');
  if (counterBand) {
    const counterEls = Array.from(counterBand.querySelectorAll('[data-counter-target]'));
    let countersStarted = false;

    function runCounters() {
      if (countersStarted) return;
      countersStarted = true;
      counterBand.classList.add('is-counted');

      if (prefersReducedMotion) {
        counterEls.forEach(function (el) {
          el.textContent = (el.dataset.counterTarget || '0') + (el.dataset.counterSuffix || '');
        });
        return;
      }

      const duration = 1150;
      const startTime = performance.now();

      function tick(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        counterEls.forEach(function (el) {
          const target = parseInt(el.dataset.counterTarget || '0', 10);
          const suffix = el.dataset.counterSuffix || '';
          const current = Math.round(target * eased);
          el.textContent = current + suffix;
        });

        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          counterEls.forEach(function (el) {
            el.textContent = (el.dataset.counterTarget || '0') + (el.dataset.counterSuffix || '');
          });
        }
      }

      requestAnimationFrame(tick);
    }

    function checkCounterVisibility() {
      if (countersStarted) return;
      const rect = counterBand.getBoundingClientRect();
      if (rect.top <= window.innerHeight - 40 && rect.bottom >= 0) {
        runCounters();
      }
    }

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      runCounters();
    } else {
      const counterObserver = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              runCounters();
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.2 }
      );
      counterObserver.observe(counterBand);
      window.addEventListener('scroll', checkCounterVisibility, { passive: true });
      checkCounterVisibility();
    }
  }

  /* 5. Homepage Interactive Team Roster + Spotlight */
  const teamItems = document.querySelectorAll('.team-roster-item[data-team-name]');
  const teamImg = document.getElementById('team-spotlight-img');
  const teamInitials = document.getElementById('team-spotlight-initials');
  const teamRole = document.getElementById('team-spotlight-role');
  const teamName = document.getElementById('team-spotlight-name');
  const teamBio = document.getElementById('team-spotlight-bio');
  const teamFocus = document.getElementById('team-spotlight-focus');
  const teamCred = document.getElementById('team-spotlight-cred');

  if (teamItems.length && teamImg && teamName && teamBio) {
    function activateAttorney(item) {
      teamItems.forEach(function (btn) {
        btn.classList.remove('is-active');
        btn.setAttribute('aria-selected', 'false');
      });
      item.classList.add('is-active');
      item.setAttribute('aria-selected', 'true');

      if (teamRole && item.dataset.teamRole) teamRole.textContent = item.dataset.teamRole;
      teamName.textContent = item.dataset.teamName || '';
      teamBio.textContent = item.dataset.teamBio || '';
      if (teamFocus && item.dataset.teamFocus) teamFocus.textContent = item.dataset.teamFocus;
      if (teamCred && item.dataset.teamCred) teamCred.textContent = item.dataset.teamCred;

      if (item.dataset.teamImg) {
        teamImg.classList.remove('is-hidden');
        if (teamInitials) teamInitials.classList.remove('is-visible');
        teamImg.src = item.dataset.teamImg;
        if (item.dataset.teamSrcset) teamImg.srcset = item.dataset.teamSrcset;
        teamImg.alt = item.dataset.teamAlt || item.dataset.teamName;
      } else if (teamInitials) {
        teamImg.classList.add('is-hidden');
        teamImg.alt = '';
        teamInitials.textContent = item.dataset.teamInitials || '';
        teamInitials.classList.add('is-visible');
      }
    }

    teamItems.forEach(function (item) {
      item.addEventListener('click', function () {
        activateAttorney(item);
      });
      item.addEventListener('mouseenter', function () {
        activateAttorney(item);
      });
      item.addEventListener('focus', function () {
        activateAttorney(item);
      });
    });
  }
})();
