# Yasmin Portfolio — Foundation

أساس تقني وبصري لموقع بورتفوليو شخصي. المرحلة الحالية **Project Foundation** فقط:
نظام تصميم، وضعان لونيان، سلّم طباعي عربي/إنجليزي، وشبكة استجابة — دون أي أقسام موقع أو محتوى شخصي.

## Stack

| Layer | Choice |
|---|---|
| Framework | Astro 7 (static) |
| Styling | Tailwind CSS v4 + CSS custom properties |
| Language | TypeScript (strict) |
| Fonts | Fontsource (self-hosted, Arabic + Latin subsets) |
| Quality | `astro check` + WCAG contrast audit script |

## Commands

```bash
pnpm install
pnpm dev             # http://localhost:4321
pnpm build           # static output in dist/
pnpm preview         # preview the production build
pnpm check           # TypeScript/Astro diagnostics + contrast audit
pnpm check:contrast  # contrast audit only
```

## Structure

```
src/
├─ styles/
│  ├─ tokens.css       single source of truth (colour, type, spacing, radius, shadow, motion)
│  ├─ base.css         reset, typography, RTL, focus, reduced motion
│  ├─ components.css   layout, buttons, cards, forms, badges
│  └─ global.css       import order + font loading
├─ layouts/BaseLayout.astro
├─ components/ui/ThemeToggle.astro
└─ pages/index.astro   internal design-system preview (noindex)
scripts/check-contrast.mjs
```

## Palette C — Deep Teal / Warm Orange

| Primitive | Hex | Role |
|---|---|---|
| Deep Teal | `#103B3A` | ink (light), deep surfaces |
| Teal | `#205653` | primary action (light) |
| Terracotta | `#E07A4F` | accent, primary action (dark) |
| Sage | `#C8D6CA` | borders, secondary fills |
| Cream | `#F4F0E8` | canvas (light), ink (dark) |

Semantic tokens map these into `canvas`, `surface`, `ink`, `line`, `accent`, `primary` and
their `-muted`, `-strong`, `-sunken`, `-raised` variants, for both `[data-theme='light']`
and `[data-theme='dark']`.

## Quality gates

- `astro check` — 0 errors, 0 warnings.
- `scripts/check-contrast.mjs` — 22 semantic colour pairs (11 per theme) against WCAG AA;
  UI borders against 3:1.
- `pnpm build` — static build succeeds.

## Notes

- No animation libraries in this phase.
- The preview page at `/` is temporary and marked `noindex`.
- GitHub push requires a write-capable credential; the session connector is read-only.
