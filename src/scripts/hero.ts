/**
 * Hero pointer parallax — a few pixels of depth, nothing more.
 * Runs only for fine pointers, never under prefers-reduced-motion,
 * and interpolates toward the target so the motion stays soft.
 */
const hero = document.querySelector<HTMLElement>('[data-hero]');
const portrait = document.querySelector<HTMLElement>('[data-portrait]');

if (hero && portrait) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(pointer: fine)');

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let frame = 0;
  let bound = false;

  const render = () => {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;
    hero.style.setProperty('--px', currentX.toFixed(4));
    hero.style.setProperty('--py', currentY.toFixed(4));

    if (Math.abs(targetX - currentX) > 0.001 || Math.abs(targetY - currentY) > 0.001) {
      frame = requestAnimationFrame(render);
    } else {
      frame = 0;
    }
  };

  const start = () => {
    if (!frame) frame = requestAnimationFrame(render);
  };

  const onPointerMove = (event: PointerEvent) => {
    const rect = hero.getBoundingClientRect();
    if (rect.height === 0) return;
    targetX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    targetY = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    start();
  };

  const onPointerLeave = () => {
    targetX = 0;
    targetY = 0;
    start();
  };

  const bind = () => {
    if (bound) return;
    hero.addEventListener('pointermove', onPointerMove);
    hero.addEventListener('pointerleave', onPointerLeave);
    bound = true;
  };

  const unbind = () => {
    if (!bound) return;
    hero.removeEventListener('pointermove', onPointerMove);
    hero.removeEventListener('pointerleave', onPointerLeave);
    bound = false;
    targetX = 0;
    targetY = 0;
    hero.style.setProperty('--px', '0');
    hero.style.setProperty('--py', '0');
  };

  const sync = () => {
    if (finePointer.matches && !reduceMotion.matches) bind();
    else unbind();
  };

  sync();
  finePointer.addEventListener('change', sync);
  reduceMotion.addEventListener('change', sync);
}

/* Keep the portrait's alternative text in the active language */
const portraitImg = document.querySelector<HTMLImageElement>('.hero-portrait-img');
if (portraitImg) {
  const applyAlt = (lang: string) => {
    const alt = lang === 'en' ? portraitImg.dataset.altEn : portraitImg.dataset.altAr;
    if (alt) portraitImg.alt = alt;
  };
  applyAlt(document.documentElement.lang);
  document.addEventListener('langchange', (event) => {
    const lang = (event as CustomEvent<{ lang?: string }>).detail?.lang ?? document.documentElement.lang;
    applyAlt(lang);
  });
}

export {};
