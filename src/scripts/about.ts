/**
 * About entrance — one IntersectionObserver, one class.
 * The section only hides its content after this script marks it ready, so a
 * failed or blocked script leaves the copy visible. Reduced motion reveals
 * everything immediately.
 */
const section = document.querySelector<HTMLElement>('[data-about]');

if (section) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const show = () => section.classList.add('is-inview');

  if (reduceMotion.matches || !('IntersectionObserver' in window)) {
    show();
  } else {
    section.dataset.ready = 'true';

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            show();
            observer.disconnect();
          }
        }
      },
      { threshold: 0.18, rootMargin: '0px 0px -8% 0px' }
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
