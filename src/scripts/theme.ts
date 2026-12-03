/* Light / dark theme: persisted, follows the OS until the visitor chooses. */

type Lang = 'ar' | 'en';

const root = document.documentElement;
const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]'));
const STORAGE_KEY = 'theme';

const applyLabels = (lang: Lang) => {
  buttons.forEach((button) => {
    const label = lang === 'ar' ? button.dataset.ariaAr : button.dataset.ariaEn;
    if (label) button.setAttribute('aria-label', label);
  });
};

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    localStorage.setItem(STORAGE_KEY, next);
  });
});

window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
  if (!localStorage.getItem(STORAGE_KEY)) {
    root.dataset.theme = event.matches ? 'dark' : 'light';
  }
});

document.addEventListener('langchange', (event) => {
  const lang = (event as CustomEvent<{ lang: Lang }>).detail?.lang;
  applyLabels(lang === 'en' ? 'en' : 'ar');
});

applyLabels(root.lang === 'en' ? 'en' : 'ar');

export {};
