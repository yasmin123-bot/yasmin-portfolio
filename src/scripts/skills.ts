/**
 * Skills section entrance: reveal only after the observer is ready so a
 * blocked script never hides the section. Reduced-motion users see it at once.
 */
const section = document.querySelector<HTMLElement>('[data-skills]');

if (section) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const show = () => section.classList.add('is-inview');

  if (reduceMotion.matches || !('IntersectionObserver' in window)) {
    show();
  } else {
    section.dataset.ready = 'true';
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          show();
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );

    observer.observe(section);
    reduceMotion.addEventListener('change', (event) => {
      if (event.matches) {
        show();
        observer.disconnect();
      }
    });
  }
}

export {};
