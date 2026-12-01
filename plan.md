# المرحلة 01 — Project Foundation

> نطاق هذه المرحلة: الأساس التقني والبصري فقط. لا أقسام موقع، ولا محتوى شخصي، ولا بيانات تجريبية.

## 1. الـ Stack النهائي وأسباب الاختيار

| الطبقة | الاختيار | السبب |
|---|---|---|
| Framework | **Astro 7** | ينتج HTML ثابتًا بلا JavaScript افتراضيًا؛ الأسرع لموقع محتوى، ولا يفرض نموذج تطبيق لسنا بحاجته |
| Styling | **Tailwind CSS v4** | tokens أصلية عبر `@theme` + utilities بلا CSS زائد |
| Types | **TypeScript (strict)** | سلامة الأنواع في إعداد Astro والـ scripts |
| Fonts | **Fontsource** (self-hosted) | لا طلبات لطرف ثالث، subsets عربية/لاتينية، `font-display: swap` |
| Quality | **astro check** + **سكربت تباين مخصص** | بوابتان آليتان: الأنواع وتباين WCAG |

**ما استُبعد ولماذا:**

- React / Vue: لا يوجد تفاعل معقد يستدعيها في هذه المرحلة.
- GSAP / Framer Motion: ممنوعة صراحةً في هذه المرحلة (لا حركات تأسيسية ضرورية).
- مكتبات UI أو قوالب: تفرض تصميمًا عامًا ولا تخدم هوية خاصة.
- قاعدة بيانات / مصادقة / CMS: خارج نطاق المرحلة.

**الاعتماديات الفعلية:** `astro`, `tailwindcss`, `@tailwindcss/vite`, أربع حزم خطوط، و`@astrojs/check` + `typescript` للتطوير.

## 2. بنية الملفات

```
src/
├─ styles/
│  ├─ tokens.css       المصدر الوحيد للقيم: ألوان، خطوط، مسافات، حواف، ظلال، حركة، z-index
│  ├─ base.css         reset، تدرج العناوين، العربية، focus، prefers-reduced-motion
│  ├─ components.css   الحاويات، الشبكة، الأزرار، البطاقات، الحقول، الشارات
│  └─ global.css       ترتيب الاستيراد وتحميل الخطوط
├─ layouts/BaseLayout.astro   lang/dir، meta، تهيئة الثيم قبل الرسم
├─ components/ui/ThemeToggle.astro
└─ pages/index.astro   صفحة معاينة داخلية (noindex) لنظام التصميم
scripts/check-contrast.mjs
```

## 3. نظام الألوان

**Palette C — Deep Teal / Warm Orange**

القيم الخام: `#103B3A`, `#205653`, `#E07A4F`, `#C8D6CA`, `#F4F0E8` — مع سلالم مشتقة (teal-950…400، terracotta-700…100، sage-600…300، cream-50…300) تُستخدم داخل الـ tokens فقط.

| الدلالة | Light | Dark | الدور |
|---|---|---|---|
| canvas | `#F4F0E8` | `#0A2625` | خلفية الصفحة |
| surface | `#FBF8F3` | `#0E302F` | البطاقات |
| surface-raised | `#FFFFFF` | `#14403F` | العناصر العائمة |
| surface-sunken | `#ECE6D9` | `#071D1C` | خلفيات مغمورة |
| ink | `#103B3A` | `#F4F0E8` | النص الأساسي |
| ink-muted | `#466A66` | `#A8C0BC` | نص ثانوي |
| line / line-strong | `#DCD6C6` / `#6B867E` | `#1B4A48` / `#52877F` | الحدود |
| accent | `#E07A4F` | `#E07A4F` | اللون المميز |
| accent-strong | `#A84E28` | `#F0B295` | نص/روابط صغيرة |
| primary | `#205653` | `#E07A4F` | الزر الأساسي |

**لماذا ليس الوضع الداكن معكوسًا:** في الفاتح الزر الأساسي Teal لأن Terracotta مع نص Teal يحقق 4.14:1 فقط (أقل من 4.5). في الداكن تنقلب الأولوية: Terracotta على `#0A2625` يحقق 5.37:1، فيصبح هو زر الإجراء الأساسي، وDeep Teal يصبح لون النص عليه.

**نتيجة الفحص:** 22 زوجًا دلاليًا (11 لكل وضع) — كلها تحقق WCAG AA، والحدود تحقق 3:1 كعناصر واجهة.

## 4. Typography

| الاستخدام | الخط | ملاحظات |
|---|---|---|
| عربي — واجهة | IBM Plex Sans Arabic | أوزان 400/500/600/700، subset عربي فقط |
| عربي — عناوين | Amiri | نسخ تحريري 400/700 |
| لاتيني — واجهة | Inter Variable | ملف متغير واحد لكل الأوزان |
| لاتيني — عناوين | Instrument Serif | 400 |

الخطوط تتصل عبر stacks: `Inter → IBM Plex Sans Arabic` للعربية تلقائيًا عبر fallback لكل glyph. القاعدة `:lang(ar)` تضبط العائلة و`line-height: 1.9` لأن العربية تحتاج تنفّسًا أكبر.

السلّم: 10 أحجام من `text-2xs` إلى `text-7xl` بقيم fluid (`clamp`) للعناوين الكبيرة.

**الأداء:** كل الخطوط محلية (لا Google Fonts)، subsets حسب اللغة، و`font-display: swap`. عدد ملفات الخطوط: 8، ويمكن تقليصه لاحقًا حسب الاستخدام الفعلي.

## 5. Layout & Responsive

- Breakpoints: `xs 480` · `sm 640` · `md 768` · `lg 1024` · `xl 1280` · `2xl 1440`.
- الحاويات: `container` (82rem) · `container-narrow` (72rem) · `container-wide` (90rem).
- الشبكة: 4 أعمدة (موبايل) → 8 (تابلت) → 12 (سطح مكتب) مع gutter متغير.
- المسافات: سلّم 4px، ومسافات أقسام fluid.
- قياس القراءة: `68ch` للاتيني و`60ch` للعربي.

## 6. Accessibility

- skip-link، focus-visible موحد على كل عنصر تفاعلي.
- `prefers-reduced-motion` و`prefers-contrast: more` و`forced-colors`.
- النماذج: label مرتبط، `aria-invalid`، `aria-describedby`، رسالة خطأ مرئية.
- ThemeToggle: `aria-pressed` وحالة مرئية للأيقونة.
- RTL أصلي عبر `dir` وخصائص منطقية (`margin-inline`, `inset-inline`).

## 7. ما تم تأجيله بقرار واعٍ

أي Header أو Hero أو About أو Projects أو Skills أو Contact، وأي محتوى شخصي أو بيانات تجريبية، وأي حركات أو مكتبات أنيميشن — كلها للمراحل القادمة بعد مراجعتك.
