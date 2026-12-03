export type Lang = 'ar' | 'en';

export interface NavItem {
  id: string;
  href: string;
  ar: string;
  en: string;
}

/** Header navigation — labels are the single source for both languages. */
export const navItems: NavItem[] = [
  { id: 'home', href: '#home', ar: 'الرئيسية', en: 'Home' },
  { id: 'about', href: '#about', ar: 'نبذة', en: 'About' },
  { id: 'projects', href: '#projects', ar: 'المشاريع', en: 'Projects' },
  { id: 'skills', href: '#skills', ar: 'المهارات', en: 'Skills' },
  { id: 'process', href: '#process', ar: 'المنهجية', en: 'Process' },
  { id: 'contact', href: '#contact', ar: 'تواصل', en: 'Contact' },
];

export const ui = {
  ar: {
    brandHome: 'الصفحة الرئيسية',
    primaryNav: 'التنقل الرئيسي',
    mobileNav: 'قائمة التنقل للجوال',
    openMenu: 'فتح القائمة',
    closeMenu: 'إغلاق القائمة',
    language: 'اختيار اللغة',
    switchToLight: 'التبديل إلى الوضع الفاتح',
    switchToDark: 'التبديل إلى الوضع الداكن',
    themeLabel: 'مظهر الموقع',
  },
  en: {
    brandHome: 'Home',
    primaryNav: 'Primary',
    mobileNav: 'Mobile navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
    switchToLight: 'Switch to light mode',
    switchToDark: 'Switch to dark mode',
    themeLabel: 'Site appearance',
  },
} as const;

export const defaultLang: Lang = 'ar';
