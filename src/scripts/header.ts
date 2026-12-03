/* ==========================================================================
   Header behaviour
   - glass background after scroll
   - active navigation state
   - mobile menu with focus trap and Esc handling
   - language switch (AR / EN) with RTL support
   - light / dark theme, persisted
   ========================================================================== */

type Lang = 'ar' | 'en';

const root = document.documentElement;
const header = document.querySelector<HTMLElement>('[data-site-header]');
const menuPanel = document.querySelector<HTMLElement>('[data-mobile-menu]');
const menuToggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]'));
const langOptions = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-lang-option]'));
const themeButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]'));

const STORAGE = { theme: 'theme', lang: 'lang' } as const;
const DESKTOP = '(min-width: 64rem)';
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- Scroll state ---------- */
if (header) {
  let ticking = false;

  const update = () => {
    header.dataset.scrolled = window.scrollY > 12 ? 'true' : 'false';
    ticking = false;
  };

  update();
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
}

/* ---------- Active navigation ---------- */
const setActive = (id: string) => {
  navLinks.forEach((link) => {
    const isActive = link.dataset.navId === id;
    link.classList.toggle('is-active', isActive);
    if (isActive) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
};

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    const id = link.dataset.navId;
    if (id) setActive(id);
  });
});

/* ---------- Mobile menu ---------- */
let lastFocused: HTMLElement | null = null;

const focusable = (): HTMLElement[] => {
  if (!menuPanel) return [];
  return Array.from(
    menuPanel.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  ).filter((el) => el.offsetParent !== null);
};

const isOpen = () => menuPanel?.dataset.open === 'true';

const openMenu = () => {
  if (!menuPanel || !menuToggle) return;
  lastFocused = document.activeElement as HTMLElement;
  menuPanel.dataset.open = 'true';
  menuToggle.setAttribute('aria-expanded', 'true');
  document.body.dataset.menuOpen = 'true';
  updateMenuLabel();
  window.setTimeout(() => focusable()[0]?.focus(), reduceMotion.matches ? 0 : 120);
};

const closeMenu = (restoreFocus = true) => {
  if (!menuPanel || !menuToggle) return;
  menuPanel.dataset.open = 'false';
  menuToggle.setAttribute('aria-expanded', 'false');
  delete document.body.dataset.menuOpen;
  updateMenuLabel();
  if (restoreFocus) {
    (lastFocused ?? menuToggle).focus();
  }
};

function updateMenuLabel() {
  if (!menuToggle) return;
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  const lang: Lang = root.lang === 'en' ? 'en' : 'ar';
  const label = expanded
    ? menuToggle.dataset[`closeLabel${lang === 'ar' ? 'Ar' : 'En'}`]
    : menuToggle.dataset[`openLabel${lang === 'ar' ? 'Ar' : 'En'}`];
  if (label) menuToggle.setAttribute('aria-label', label);
}

menuToggle?.addEventListener('click', () => {
  if (isOpen()) closeMenu();
  else openMenu();
});

menuPanel?.querySelectorAll<HTMLAnchorElement>('[data-nav-link]').forEach((link) => {
  link.addEventListener('click', () => closeMenu(false));
});

document.addEventListener('keydown', (event) => {
  if (!isOpen()) return;

  if (event.key === 'Escape') {
    event.preventDefault();
    closeMenu();
    return;
  }

  if (event.key === 'Tab') {
    const items = focusable();
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement as HTMLElement;

    if (event.shiftKey && active === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

window.matchMedia(DESKTOP).addEventListener('change', (event) => {
  if (event.matches && isOpen()) closeMenu(false);
});

/* ---------- Language ---------- */
const applyLanguage = (lang: Lang) => {
  root.lang = lang;
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll<HTMLElement>('[data-label-ar]').forEach((element) => {
    const label = lang === 'ar' ? element.dataset.labelAr : element.dataset.labelEn;
    const target = element.querySelector('[data-label-text]') ?? element;
    if (label) target.textContent = label;
  });

  document.querySelectorAll<HTMLElement>('[data-aria-ar]').forEach((element) => {
    const label = lang === 'ar' ? element.dataset.ariaAr : element.dataset.ariaEn;
    if (label) element.setAttribute('aria-label', label);
  });

  langOptions.forEach((option) => {
    option.setAttribute('aria-pressed', String(option.dataset.langOption === lang));
  });

  updateMenuLabel();
  document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
};

langOptions.forEach((option) => {
  option.addEventListener('click', () => {
    const lang = option.dataset.langOption as Lang;
    applyLanguage(lang);
    localStorage.setItem(STORAGE.lang, lang);
  });
});

const storedLang = localStorage.getItem(STORAGE.lang);
applyLanguage(storedLang === 'en' ? 'en' : 'ar');

export {};
