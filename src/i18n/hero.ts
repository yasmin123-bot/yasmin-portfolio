/**
 * Hero content — single source for both languages.
 * The English strings are the approved copy and must stay verbatim.
 * The name is a proper noun and is rendered as provided in both languages.
 */
export interface HeroCopy {
  eyebrow: string;
  role: string;
  tagline: string;
  description: string;
  primary: string;
  secondary: string;
  primaryAria: string;
  secondaryAria: string;
  github: string;
  githubAria: string;
  portraitAlt: string;
}

export const heroCopy: Record<'ar' | 'en', HeroCopy> = {
  ar: {
    eyebrow: 'طالبة تقنية معلومات',
    role: 'طالبة تقنية معلومات',
    tagline: 'أتعلّم، وأبتكر، وأحوّل الأفكار إلى واقع على الويب.',
    description:
      'أنا طالبة تقنية معلومات شغوفة بتصميم المواقع، وأستكشف كيف يمكن للتكنولوجيا أن تحوّل الأفكار إلى واقع.',
    primary: 'استكشف أعمالي',
    secondary: 'تواصل معي',
    primaryAria: 'انتقل إلى قسم المشاريع',
    secondaryAria: 'انتقل إلى قسم التواصل',
    github: 'GitHub',
    githubAria: 'حساب ياسمين على GitHub',
    portraitAlt: 'بورتريه ياسمين صابر الشرقاوي',
  },
  en: {
    eyebrow: 'IT Student',
    role: 'IT Student',
    tagline: 'Learning, creating, and bringing ideas to the web.',
    description:
      "I'm an IT student passionate about designing websites and exploring how technology can turn ideas into reality.",
    primary: 'Explore My Work',
    secondary: 'Contact Me',
    primaryAria: 'Jump to the projects section',
    secondaryAria: 'Jump to the contact section',
    github: 'GitHub',
    githubAria: 'Yasmin on GitHub',
    portraitAlt: 'Portrait of Yasmin Saber Alsharqwawi',
  },
};

/** Real, verified profile links only. LinkedIn is omitted until a URL is provided. */
export const heroLinks = {
  github: 'https://github.com/yasmin123-bot',
};
