# PRD: Editorial Visual Refresh (Inspired by tengfeima.com)

## Introduction

Refresh the visual design system of `fcc-web` (`https://www.fengchenchen.top`) by learning from the calm, scholarly, high-trust aesthetic of `https://tengfeima.com` — crisp pure-white canvas, organic sage-gray neutral surfaces and hairlines, deep forest-charcoal ink, botanical forest-green accent, self-hosted `Inter` variable typography with tight display tracking, and restrained sentence/Title Case across the top-right navigation tabs and all UI micro-labels.

## References

- Target production site: `https://www.fengchenchen.top`
- Reference design site: `https://tengfeima.com` (palette, typography, casing restraint)
- Repository guide: `AGENTS.md`
- Global design tokens & layout styles: `src/styles/global.scss`
- Header, navigation & footer styles: `src/components/layout/SiteShell.module.scss`
- Work list card styles: `src/components/cards/WorkCard.module.scss`
- Font imports: `src/main.tsx`, `package.json`
- Route navigation labels: `src/routeManifest.ts`
- E2E smoke tests: `tests/e2e/site.spec.ts`

## Decisions

- **Palette:** Adopt a crisp white canvas (`#ffffff`), soft sage-gray surface (`#f3f5f2`) for footer/deep sections, subtle sage-tinted portrait backing (`#eef0eb`) with `mix-blend-mode: multiply`, primary ink (`#1b211e`), soft ink (`#36433c`), muted slate-olive ink (`#525b55`), botanical forest-green accent (`#215b48`), soft sage underline (`#a2b8ab`), and crisp green-gray hairlines (`#d9ded9` / `rgba(27, 33, 30, 0.14)` and `rgba(27, 33, 30, 0.34)`).
- **Typography:** Install and self-host `@fontsource-variable/inter` (zero external font CDN requests so offline Playwright tests remain green). Use `"Inter Variable", -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", "Noto Sans SC", sans-serif` as `--font-body` and `--font-display`, with `font-synthesis: none`, tighter negative display tracking (`-0.045em` to `-0.03em` for headings; `0` for `:lang(zh)`), and optical intermediate weights (`500`–`600`). Preserve `"Name Sans SC"` for Chinese hero greeting and brand wordmark (`:lang(zh)`). Keep `--font-mono` only for numeric/tabular metadata where appropriate, removing heavy mono styling from primary nav and footer links.
- **Casing Restraint:** Remove `text-transform: uppercase` from the top-right navigation tabs (`.navLink`) and from all other UI labels across the site (`.footerLinks a`, `.eyebrow`, `.mono-label`, `.stats-strip__label`, `.button`, `.arrow-link`). Labels render in their natural Title Case / sentence case from `routeManifest.ts` and `src/content/` (acronyms like `CV` and `EN` stay uppercase in source copy).
- **Design Guardrails:** Preserve the existing light-only theme, multi-page route structure, two-column research focus layout, bilingual (`en` / `zh`) parity, `prefers-reduced-motion` support, near-sharp corners (`--radius: 2px`), and hairline rules without card boxes, heavy shadows, or glassmorphic bloat.
- **Commit Convention:** One clean squashed commit per story on `main` using `style(scope): summary` / `chore(scope): summary` without story IDs (`US-001`) or AI co-author trailers, pushed to `origin/main` after deterministic validation and read-only reviewer approval.

## Goals

1. Replace the warm-paper/rust palette with the crisp white + forest-green/sage-neutral palette via CSS custom properties in `src/styles/global.scss`.
2. Switch primary body and display typography to self-hosted `Inter Variable` while preserving `Name Sans SC` for Chinese brand/greeting text and keeping zero external network requests.
3. Make the top-right navigation tabs clean sans-serif Title Case (never all-caps), and remove all remaining `text-transform: uppercase` rules across footer links, buttons, eyebrows, stats labels, and arrow links.
4. Refine link underlines (`#a2b8ab` resting -> `#215b48` hover), button fills/hover (`#1b211e` -> `#215b48` or `#36433c`), portrait backing (`#eef0eb`), and WorkCard row interactions to harmonize with the refreshed palette.
5. Add an automated Playwright assertion ensuring top-right navigation links do not compute `text-transform: uppercase`, and verify visual polish across desktop and mobile viewports.

## Non-Goals

- Do not redesign page information architecture, merge multi-page routes into a single page, or alter the two-column research focus structure.
- Do not add dark mode or a theme switcher.
- Do not load fonts from Google Fonts or any external CDN (Playwright blocks external requests).
- Do not modify bilingual copy meaning, publication/project entries, memory note markdown, or image assets.

## User Stories

### US-001: Self-hosted Inter font, color tokens, and base typography refresh

**Description:** As a visitor, I want the site to use a crisp white canvas, forest-green/sage-neutral palette, and self-hosted Inter variable typography so the portfolio feels calm, scholarly, and refined while preserving the Chinese Name Sans SC greeting.

**Owned Paths:** `package.json`, `package-lock.json`, `src/main.tsx`, `src/styles/global.scss`, `AGENTS.md`

**Acceptance Criteria:**
- `@fontsource-variable/inter` is installed in `package.json` and imported in `src/main.tsx` (replacing `@fontsource-variable/manrope` import; unused manrope dependency removed if clean).
- `:root` tokens in `src/styles/global.scss` define the new palette (`--paper: #ffffff`, `--paper-raised: #eef0eb`, `--paper-deep: #f3f5f2`, `--paper-hover: rgba(27, 33, 30, 0.028)`, `--ink: #1b211e`, `--ink-soft: #36433c`, `--ink-muted: #525b55`, `--accent: #215b48`, `--underline: #a2b8ab`, `--hairline: #d9ded9`, `--hairline-strong: rgba(27, 33, 30, 0.32)`).
- `--font-body` and `--font-display` use `"Inter Variable"` with CJK fallbacks; `font-synthesis: none` is applied; heading weights/tracking are refined (`font-weight: 580`, tight negative tracking on Latin headings, `0` on `:lang(zh)`).
- `::selection` uses `#cfdfd5` background and `#172b21` text; `:focus-visible` remains clearly visible with `--accent`.
- `Name Sans SC` remains active on `.hero__title:lang(zh)` and `.brand:lang(zh)`.
- `AGENTS.md` styling section reflects the updated palette and Inter font accurately.
- `npm run build`, `npm run check:content`, and `npm run test:e2e` pass with zero external requests.

### US-002: Header navigation Title Case and footer visual refresh

**Description:** As a visitor, I want the top-right navigation tabs to render in clean Title Case sans-serif (never all-caps) and the sticky header and footer to match the crisp white + soft sage-gray aesthetic.

**Owned Paths:** `src/components/layout/SiteShell.module.scss`

**Acceptance Criteria:**
- `.navLink` in `src/components/layout/SiteShell.module.scss` has NO `text-transform: uppercase`, uses `--font-body` (not `--font-mono`), `font-size: 0.9rem`, `font-weight: 450`, `letter-spacing: 0`, muted ink `#525b55` transitioning to `--ink` on hover/active with `--accent` active underline.
- `.localeButton` and `.localeDivider` align cleanly with the sans-serif nav links without cramped uppercase tracking.
- `.brand` uses tight negative tracking (`-0.04em` on Latin, preserved `Name Sans SC` on `:lang(zh)`) and clean weight (`600`).
- `.headerWrap` uses crisp `--paper` (`#ffffff`) with subtle hairline `#e4e8e3` bottom border (no backdrop blur or shadows).
- `.footer` uses `--paper-deep` (`#f3f5f2`) with `#d9ded9` top border; `.footerEmail` uses `--accent` (`#215b48`) with soft resting underline (`--underline`) sharpening on hover; `.footerLinks a` has NO `text-transform: uppercase` and uses clean sans-serif styling.
- `npm run build`, `npm run check:content`, and `npm run test:e2e` pass.

### US-003: Full-site casing audit, link/button/card polish, and E2E regression check

**Description:** As a visitor, I want all remaining micro-labels, buttons, arrow links, portrait framing, and work cards across the site to follow the same restrained non-uppercase typography and forest-green link/accent language, backed by an E2E check.

**Owned Paths:** `src/styles/global.scss`, `src/components/cards/WorkCard.module.scss`, `tests/e2e/site.spec.ts`

**Acceptance Criteria:**
- Zero `text-transform: uppercase` declarations remain in `src/**/*.scss` (`.eyebrow`, `.mono-label`, `.stats-strip__label`, `.button`, `.arrow-link` all use natural casing with restrained letter-spacing).
- `.text-link` uses `--accent` (`#215b48`) with a subtle resting `--underline` (`#a2b8ab`) that deepens to `--accent` on hover/focus.
- `.button` and `.arrow-link` use `--font-body` with crisp medium weight (`520`–`540`), natural casing, and cohesive `--ink` / `--ink-soft` / `--accent` hover transitions.
- `.hero__portrait-frame` uses `--paper-raised` (`#eef0eb`) backing with subtle border (`#e1e5e0`) so `mix-blend-mode: multiply` blends naturally.
- `WorkCard.module.scss` harmonizes with the new typography, tracking (`-0.025em` on `.title`), subtle hover surface, and forest-green accent hover states.
- `tests/e2e/site.spec.ts` asserts that primary nav links do not compute `text-transform: uppercase` (protecting against regression).
- `npm run build`, `npm run check:content`, and `npm run test:e2e` pass.

## Functional Requirements

- **FR-1:** All fonts must be bundled locally via `@fontsource-variable/inter` (and existing `@fontsource/ibm-plex-mono` + `/fonts/name-sans-sc.woff`). Zero external HTTP requests at runtime.
- **FR-2:** Every CSS color token in `:root` must preserve accessible contrast (WCAG AA for body `#1b211e`/`#36433c`/`#525b55` on `#ffffff` and `#f3f5f2`, and `#215b48` on `#ffffff` and `#f3f5f2`).
- **FR-3:** `Select-String -Path src\**\*.scss -Pattern "text-transform:\s*uppercase"` must return 0 matches after US-003.
- **FR-4:** Both `en` and `zh` locales must preserve all existing headings, nav labels, metadata, and responsive desktop/mobile layouts.

## Validation

Per-story deterministic gate:
- `npm run build`
- `npm run check:content`
- `npm run test:e2e`
- `git diff --check`

Final aggregate validation:
- `npm run check:images`
- `npm run build`
- `npm run check:content`
- `npm run test:e2e`
- Verify zero `text-transform: uppercase` in `src/**/*.scss`
- Visual browser verification against the production preview build (desktop & mobile, EN & ZH)

## Risks

- **Font weight rendering on Windows:** Variable fonts with `font-synthesis: none` and intermediate weights (`450`, `540`, `580`) rely on `@fontsource-variable/inter` loading properly; verify computed font-family and visual crispness in Chromium.
- **Offline E2E constraint:** Any accidental external font URL will immediately fail `tests/e2e/site.spec.ts`; mitigated by using `@fontsource-variable/inter` only.
- **Portrait blend on light sage backing:** `#eef0eb` is slightly cooler/lighter than `#faf7f0`; verify visually that the portrait photo blends cleanly with `mix-blend-mode: multiply`.
