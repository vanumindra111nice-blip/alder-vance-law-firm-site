/* ==========================================================================
   SLIDERS.JS — Accessible Testimonial Quote Selector
   ========================================================================== */

(function () {
  'use strict';

  const stage = document.querySelector('[data-testimonial-slider]');
  if (!stage) return;

  const slides = Array.from(stage.querySelectorAll('.testimonial-slide'));
  const image = stage.querySelector('[data-testimonial-image]');
  const dots = Array.from(stage.querySelectorAll('.testimonial-dot'));
  const prevBtn = stage.querySelector('[data-slide-prev]');
  const nextBtn = stage.querySelector('[data-slide-next]');
  const counterEl = stage.querySelector('[data-slide-counter]');

  if (!slides.length) return;

  let currentIndex = 0;

  function showSlide(index) {
    currentIndex = (index + slides.length) % slides.length;

    slides.forEach(function (slide, idx) {
      const active = idx === currentIndex;
      slide.classList.toggle('is-active', active);
      slide.hidden = !active;
    });

    if (image) {
      const activeSlide = slides[currentIndex];
      image.src = activeSlide.dataset.image;
      image.srcset = activeSlide.dataset.imageSmall + ' 640w, ' + activeSlide.dataset.image + ' 1344w';
      image.alt = activeSlide.dataset.imageAlt;
    }

    dots.forEach(function (dot, idx) {
      const active = idx === currentIndex;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', String(active));
    });

    if (counterEl) {
      counterEl.textContent = '0' + (currentIndex + 1) + ' / 0' + slides.length;
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      showSlide(currentIndex - 1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      showSlide(currentIndex + 1);
    });
  }

  dots.forEach(function (dot, idx) {
    dot.addEventListener('click', function () {
      showSlide(idx);
    });
  });

  showSlide(0);
})();

(function () {
  'use strict';

  const section = document.querySelector('[data-blog-carousel]');
  if (!section) return;

  const track = section.querySelector('[data-blog-track]');
  const prevBtn = section.querySelector('[data-blog-prev]');
  const nextBtn = section.querySelector('[data-blog-next]');
  const counterEl = section.querySelector('[data-blog-counter]');

  if (!track) return;

  const cards = Array.from(track.querySelectorAll('.blog-card'));
  const totalPosts = cards.length;
  if (totalPosts < 2) return;

  // Clone leading cards for seamless infinite wrap
  const cloneCount = Math.min(3, totalPosts);
  for (let i = 0; i < cloneCount; i++) {
    const clone = cards[i].cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.querySelectorAll('a, button').forEach(function (el) {
      el.setAttribute('tabindex', '-1');
    });
    track.appendChild(clone);
  }

  const allCards = Array.from(track.querySelectorAll('.blog-card'));
  let currentIndex = 0;
  let isTransitioning = false;
  let fallbackTimer = null;

  function getStepWidth() {
    if (allCards.length >= 2) {
      const diff = allCards[1].offsetLeft - allCards[0].offsetLeft;
      if (diff > 0) return diff;
    }
    return allCards[0].getBoundingClientRect().width;
  }

  function updateCounter() {
    if (!counterEl) return;
    const displayNum = (currentIndex % totalPosts) + 1;
    counterEl.textContent = '0' + displayNum + ' / 0' + totalPosts;
  }

  function applyOffset(animate) {
    const stepPx = getStepWidth();
    track.style.transition = animate ? '' : 'none';
    track.style.transform = 'translateX(' + (-currentIndex * stepPx) + 'px)';
    if (!animate) {
      void track.offsetWidth;
      track.style.transition = '';
    }
    updateCounter();
  }

  function normalizeIndex() {
    clearTimeout(fallbackTimer);
    if (currentIndex >= totalPosts) {
      currentIndex = currentIndex % totalPosts;
      applyOffset(false);
    }
    isTransitioning = false;
  }

  function stepBlog(direction) {
    if (isTransitioning) return;
    const hasTransition = parseFloat(getComputedStyle(track).transitionDuration) > 0;

    if (direction > 0) {
      currentIndex += 1;
      if (hasTransition) {
        isTransitioning = true;
        clearTimeout(fallbackTimer);
        fallbackTimer = setTimeout(normalizeIndex, 580);
      }
      applyOffset(hasTransition);
      if (!hasTransition) normalizeIndex();
    } else {
      if (currentIndex <= 0) {
        currentIndex = totalPosts;
        applyOffset(false);
      }
      currentIndex -= 1;
      if (hasTransition) {
        isTransitioning = true;
        clearTimeout(fallbackTimer);
        fallbackTimer = setTimeout(normalizeIndex, 580);
      }
      applyOffset(hasTransition);
      if (!hasTransition) isTransitioning = false;
    }
  }

  track.addEventListener('transitionend', function (e) {
    if (e.propertyName === 'transform') {
      normalizeIndex();
    }
  });

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      stepBlog(1);
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      stepBlog(-1);
    });
  }

  window.addEventListener('resize', function () {
    applyOffset(false);
  });

  updateCounter();
})();

(function () {
  'use strict';

  const section = document.querySelector('[data-practice-carousel]');
  if (!section) return;

  const track = section.querySelector('[data-practice-track]');
  const prevBtn = section.querySelector('[data-practice-prev]');
  const nextBtn = section.querySelector('[data-practice-next]');

  if (!track) return;

  const cards = Array.from(track.querySelectorAll('.practice-simple-card'));
  const totalItems = cards.length;
  if (totalItems < 2) return;

  // Clone leading 4 cards for seamless infinite 4-up wrap
  const cloneCount = Math.min(4, totalItems);
  for (let i = 0; i < cloneCount; i++) {
    const clone = cards[i].cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    clone.setAttribute('tabindex', '-1');
    track.appendChild(clone);
  }

  const allCards = Array.from(track.querySelectorAll('.practice-simple-card'));
  let currentIndex = 0;
  let isTransitioning = false;
  let fallbackTimer = null;

  function getStepWidth() {
    if (allCards.length >= 2) {
      const diff = allCards[1].offsetLeft - allCards[0].offsetLeft;
      if (diff > 0) return diff;
    }
    return allCards[0].getBoundingClientRect().width;
  }

  function applyOffset(animate) {
    const stepPx = getStepWidth();
    track.style.transition = animate ? '' : 'none';
    track.style.transform = 'translateX(' + (-currentIndex * stepPx) + 'px)';
    if (!animate) {
      void track.offsetWidth;
      track.style.transition = '';
    }
  }

  function normalizeIndex() {
    clearTimeout(fallbackTimer);
    if (currentIndex >= totalItems) {
      currentIndex = currentIndex % totalItems;
      applyOffset(false);
    }
    isTransitioning = false;
  }

  function stepPractice(direction) {
    if (isTransitioning) return;
    const hasTransition = parseFloat(getComputedStyle(track).transitionDuration) > 0;

    if (direction > 0) {
      currentIndex += 1;
      if (hasTransition) {
        isTransitioning = true;
        clearTimeout(fallbackTimer);
        fallbackTimer = setTimeout(normalizeIndex, 580);
      }
      applyOffset(hasTransition);
      if (!hasTransition) normalizeIndex();
    } else {
      if (currentIndex <= 0) {
        currentIndex = totalItems;
        applyOffset(false);
      }
      currentIndex -= 1;
      if (hasTransition) {
        isTransitioning = true;
        clearTimeout(fallbackTimer);
        fallbackTimer = setTimeout(normalizeIndex, 580);
      }
      applyOffset(hasTransition);
      if (!hasTransition) isTransitioning = false;
    }
  }

  track.addEventListener('transitionend', function (e) {
    if (e.propertyName === 'transform') {
      normalizeIndex();
    }
  });

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      stepPractice(1);
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      stepPractice(-1);
    });
  }

  window.addEventListener('resize', function () {
    applyOffset(false);
  });
})();
