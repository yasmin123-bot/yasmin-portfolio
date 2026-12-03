/**
 * About content — single source for both languages.
 * The English strings are the approved copy and must stay verbatim.
 */
export interface AboutCard {
  title: string;
  caption: string;
}

export interface AboutCopy {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  tagline: string;
  bio: string;
  cards: AboutCard[];
  cta: string;
  ctaAria: string;
  visualLabel: string;
}

export const aboutCopy: Record<'ar' | 'en', AboutCopy> = {
  ar: {
    eyebrow: '02 — نبذة عني',
    titleLead: 'المزيد ',
    titleAccent: 'عني.',
    tagline: 'الفضول يقود رحلتي.',
    bio: 'أنا ياسمين، طالبة تقنية معلومات شغوفة بتصميم المواقع، وأستكشف التكنولوجيا، وأحوّل الأفكار إلى تجارب رقمية مبتكرة.',
    cards: [
      { title: 'طالبة تقنية معلومات', caption: 'أبني مستقبلي' },
      { title: 'تصميم المواقع', caption: 'أُحوّل الأفكار إلى واقع' },
      { title: 'تعلّم مستمر', caption: 'أكبر كل يوم' },
    ],
    cta: 'استكشف أعمالي',
    ctaAria: 'انتقل إلى قسم المشاريع',
    visualLabel: 'رسم تقني لحاسوب محمول مع رموز برمجية وعناصر تقنية عائمة',
  },
  en: {
    eyebrow: '02 — ABOUT ME',
    titleLead: 'A little more ',
    titleAccent: 'about me.',
    tagline: 'Curiosity drives my journey.',
    bio: "I'm Yasmin, an IT student passionate about designing websites, exploring technology, and turning ideas into creative digital experiences.",
    cards: [
      { title: 'IT Student', caption: 'Building my future' },
      { title: 'Web Design', caption: 'Bringing ideas to life' },
      { title: 'Always Learning', caption: 'Growing every day' },
    ],
    cta: 'Explore My Work',
    ctaAria: 'Jump to the projects section',
    visualLabel: 'Technical illustration of a laptop with code symbols and floating interface elements',
  },
};
