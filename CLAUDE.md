# eKosha Website — Claude Code Context

## Project Overview
Static marketing website for **eKosha**, a Flutter app (Android + Web) for **family
financial preparedness** — a private, encrypted place for Indian families to organise the
assets, nominees and financial information they depend on, and share it with the people they
trust. The site is deployed at https://ekosha.co.in and all CTAs point to the live app at
https://app.ekosha.co.in.

**Brand source of truth:** the `ekosha-foundation` repo. Positioning is *"Family Financial
Preparedness"*; core message *"Know what you own, and what your family needs to do when it
matters most."* Voice is **trustworthy, practical, dependable**. Avoid: "wealth management",
"pass on wealth", "digital locker", "legacy planning", hype and fear-mongering. Describe only
shipped features (assets, co-owners, nominees, secure sharing, renewal reminders + Upcoming renewals page, notification preferences, Vault Setup checklist, AI "Fill from a document", CAMS/KFintech/NSDL/CDSL statement import, documents attached to assets, asset detail page) — liabilities/benefits are
roadmap, not live.

## Design language (EDL)
The site follows the **eKosha Design Language** in `ekosha-foundation/02-brand/design-language/` (read it before
changing UI or copy). Colours come from `design/tokens.json` (a vendored copy — never edit it here; copy from the
foundation), consumed by `tailwind.config.mjs`; `npm run check:tokens` (also the `prebuild` step) verifies them.
Key rules for this site: **gold is a fill, or text on navy only** — on light backgrounds use `brand.goldInk`
(`text-brand-goldInk`, `hover:text-brand-goldInk`); never `text-brand-gold` on white/ivory (1.96:1). Show **no money
totals** in any mock (EDL §10). No emoji icons in new work: use `Icon.astro` (Material Symbols Rounded, paths in `src/data/icons.ts`).

**Copy rules** live in the foundation: `02-brand/voice.md` (no em or en dashes, varied lengths, no repeated stock phrases) and
`02-brand/hindi-voice.md` (conversational Hindi). Audience: `05-audience/audience.md`. eKosha is for any household, not only parents.

## Tech Stack
- **Framework**: Astro 4.16.0 (static output, no JS framework)
- **Styling**: Tailwind CSS 3.4.14 via @astrojs/tailwind 5.1.3; `@tailwindcss/typography` for
  the blog article body (`prose prose-ekosha`)
- **Content**: Astro content collections (blog is Markdown, build-time) + `@astrojs/rss`
- **Font**: Inter (400/500/600/700/800) from Google Fonts
- **Deployment**: Netlify (NODE_VERSION=20, publish: dist)

## Commands
```bash
npm run dev      # Start dev server at localhost:4321
npm run build    # Build static site to dist/
npm run preview  # Preview built site locally
```

## Brand Colors
All colors are available via the `brand.*` Tailwind namespace. Navy + gold, matching the
Flutter app (`app_colors.dart`).

| Token          | Value   | Usage                              |
|----------------|---------|------------------------------------|
| brand.navy     | #0E2240 | Primary, backgrounds, headings     |
| brand.gold     | #E0B341 | Accent, CTAs, highlights           |
| brand.bg       | #F6F5F0 | Light section backgrounds          |
| brand.text     | #1A1A1A | Body text                          |
| brand.muted    | #4A4A4A | Secondary text, icons              |
| brand.tertiary | #0D3B66 | Mid-navy for gradient stops only   |

Use: `text-brand-navy`, `bg-brand-gold`, `border-brand-muted`, etc.

## File Structure
```
src/
  components/
    Nav.astro          # Sticky top nav
    Hero.astro         # Full-width hero with card mockup
    Situations.astro   # "Which of these is your family?": six situations (id="situations")
    ReadinessTree.astro # Seven-leaf progress tree (EDL §2); always paired with text
    Motion.astro       # Styles + tiny script for explanatory motion (EDL §3.6), loaded in Layout
    Icon.astro         # Inline Material Symbols icon by name
    Founder.astro      # Who makes eKosha (id="about")
    FeaturesPage.astro # /features/ and /hi/features/: every shipped feature
    AppScreen.astro    # The five app screens in HowItWorks; layout and labels copied from the Flutter app
    Features.astro     # Six main features as cards, links to /features/ (id="features"); copy in src/data/features.ts
    Reminders.astro    # Renewal reminders: use cases + notification/renewals-page mocks (id="reminders")
    HowItWorks.astro   # Five illustrated steps with the Readiness Tree (id="how-it-works")
    Security.astro     # "Your data, your control" section (id="security"): who-sees-what table + 6 cards, links to /security/
    Pricing.astro      # 2-card pricing (id="pricing")
    FAQ.astro          # Native details/summary accordion (id="faq")
    Footer.astro       # CTA band + bottom bar (+ Blog link)
    NewsletterSignup.astro # Netlify Forms email capture (blog + reusable)
  layouts/
    Layout.astro       # HTML shell with OG meta, Inter font
    BlogPost.astro     # Article layout (Nav+Footer, prose body, BlogPosting JSON-LD, CTA)
  content/
    config.ts          # `blog` content collection schema (frontmatter contract)
    blog/*.md          # Blog articles — one Markdown file per post
  pages/
    index.astro        # Imports all components in order
    blog/index.astro   # Blog listing page
    blog/[...slug].astro # Per-article route from the collection
    rss.xml.js         # RSS feed at /rss.xml (@astrojs/rss)
    features.astro     # /features/, full feature list (hi twin in pages/hi)
    security.astro     # /security/ — who sees what, hosting (Mumbai), services used, user controls
    privacy.astro      # Privacy policy (v1.2 — mirror of the app's assets/legal/privacy_policy.md)
    terms.astro        # Terms of service stub (4 sections)
  assets/
    blog/              # Generated on-brand article images (npm run blog:images)
  env.d.ts             # /// <reference types="astro/client" />
public/
  favicon.svg          # Navy ring, gold tree, white background
```

### Blog
- **No third-party service.** Articles are Markdown in `src/content/blog/`, compiled at build
  time. Add a post by dropping a `.md` file with the frontmatter defined in
  `src/content/config.ts` (`title`, `description`, `pubDate`, `author`, `tags`, `heroImage`,
  `heroImageAlt`, `draft`). It appears on `/blog`, at `/blog/<slug>`, and in `/rss.xml`
  automatically.
- **Images** are on-brand PNGs generated by `scripts/generate-blog-images.mjs` (sharp + SVG,
  same pattern as `og:image`) into `src/assets/blog/`, then optimised by `astro:assets`.
  Regenerate with `npm run blog:images`. In-article images use relative paths so they're
  optimised too.
- **Newsletter:** `NewsletterSignup.astro` is a **Netlify Forms** form (`data-netlify="true"`,
  honeypot `bot-field`). Zero new dependency (site is on Netlify); submissions land in the
  Netlify **Forms** tab. CSP `form-action 'self'` already permits it. `Analytics.astro` fires
  a `newsletter_signup` PostHog event on submit. To send campaigns later, pipe submissions to
  an ESP (the app already uses Resend).

## Security & privacy copy rules
- Say only what the app does: data hosted in Mumbai (asia-south1) on Google Firebase; asset details, titles and
  documents encrypted before storage; contact details separately encrypted; access checked on every request;
  PIN/biometric lock on mobile; no selling of data, no ads.
- Never claim "end-to-end", "zero-knowledge", "not even us", "bank-grade" or certifications. Say nothing about
  staff access. Lead with plain language; AES-256 appears only in the "technically curious" note. Never name key-derivation methods (PBKDF2) or describe the key design (per-user vs shared).
- Do not write about breaches or hacking; keep the tone calm and confident.
- Keep processors/locations identical to `privacy.astro` and the app's policy + consent text.

## Component Patterns

### Section background alternation
In page order:
- Hero: `bg-brand-navy`
- Situations: `bg-brand-bg`
- HowItWorks: `bg-white`
- Features: `bg-brand-bg`
- Reminders: `bg-brand-navy`
- Security and Founder: `bg-white`
- Pricing: `bg-brand-bg`
- FAQ: `bg-white`
- BlogCarousel (English only): `bg-brand-bg`

### Section IDs for nav scroll links
`#situations`, `#how-it-works`, `#features`, `#reminders`, `#security`, `#about`, `#pricing`, `#faq`

### CTA target
All buttons and "Get Started" / "Log In" links use: `https://app.ekosha.co.in`
Define as a local constant `const APP_URL = 'https://app.ekosha.co.in'` in each component.

### No client-side JavaScript
- FAQ accordion uses native `<details class="group">` / `<summary>` only
- Nav has no mobile hamburger JS — mobile shows only logo + CTA button
- `group-open:rotate-180` Tailwind variant handles chevron animation in FAQ
- **Exception: motion.** `Motion.astro` ships one small inline script that starts `[data-play]` pictures once, when first
  seen. Children use `m-leaf`, `m-fade` or `m-rise` with a `--d` delay. The finished picture must be the default markup, so
  the page is complete without scripts or with reduced motion. No loops, nothing tied to scroll position, 2.5 s at most.
- **Exception — analytics:** `src/components/Analytics.astro` ships a small bundled
  `posthog-js` script (loaded in `Layout.astro` `<head>`). This is the only intentional
  runtime JS beyond the pricing toggle.

### Analytics (PostHog)
- **One project per product.** The website reports into the app's **PROD** PostHog project (EU
  Cloud), the same project all app surfaces use — this is what enables the website→app conversion
  funnel (PostHog can't join a person across projects). `PUBLIC_POSTHOG_KEY` = the PROD key.
- **Surface labelling:** every event is tagged with two orthogonal super-properties via
  `posthog.register(...)`, matching the app's convention — `surface` (product area:
  `marketing-website` vs the app's `app`) and `platform` (runtime: the site is always `web`; the
  Flutter app sets `web`/`android`/`ios`). Filter/break-down any insight by `surface` and/or
  `platform`. `environment` is always `production`, matching the app's label (nothing is sent from other hosts).
- **Invite codes never reach PostHog:** `/invite/` passes `?token=` on to the web app's `/invite`, and `before_send` in
  `Analytics.astro` removes it from every address in every event. Never send it to Play or as a property.
- **Check:** `npm run test:analytics` builds the site and drives the real pages in Chromium (nothing leaves the machine).
  Run it after touching `Analytics.astro` or `InvitePage.astro`; first time: `npx playwright install chromium`.
- **Identity:** `persistence: 'localStorage+cookie'` with `cross_subdomain_cookie` shares the
  anonymous id via a first-party cookie on `.ekosha.co.in`, so the journey links to the web app
  at `app.ekosha.co.in`. `person_profiles: 'identified_only'` (anonymous visitors don't create
  person profiles), `respect_dnt`, autocapture and session recording **off** (minimal footprint); click/scroll
  **heatmaps on** (`enable_heatmaps` — positions only, no text/inputs). A `site_language`
  super-property (`en`/`hi`, from `<html lang>`) splits website activity by language.
- Tracks automatic `$pageview` plus `cta_click` (any anchor with a `data-cta` attribute) and
  `pricing_billing_toggle`, via a single delegated listener in `Analytics.astro`. When adding a
  new app-bound CTA, give it a `data-cta="<name>"` attribute.
- Engagement + conversion events (also in `Analytics.astro`): `app_handoff {destination, from_cta,
  path}` fires when a link leaves the site for the product (`app.ekosha.co.in` → `web_app`, Play
  Store → `play_store`, App Store → `app_store`) — this is the true website→app conversion, distinct
  from internal `/invite` navigation; `faq_opened {question, path}` on opening a FAQ `<details>`
  (labelled via `data-faq` in `FAQ.astro`); `section_viewed {section, path}` once per page when a
  homepage section (`situations`/`how-it-works`/`features`/`reminders`/`security`/`about`/`pricing`/`faq`/`blog`) scrolls into view;
  `scroll_depth {percent, path}` at the 25/50/75/100% milestones;
  `ios_install_instructions_viewed {path}` when an iOS visitor on `/invite/` expands the optional Add-to-Home-Screen
  steps (the iOS install funnel). Campaign links follow the UTM naming guide in `README.md`. Attribution (UTM source/medium/
  campaign, referrer, geo) is captured automatically by PostHog on `$pageview` and surfaces as
  `$initial_*` person properties once a visitor later identifies in the app via the shared
  `.ekosha.co.in` cookie — no extra website code needed.
- Loaded via PostHog's inline CDN snippet (`is:inline`) and routed through the Netlify `/ingest`
  reverse proxy (see `netlify.toml`) so ad blockers can't drop events; falls back to the direct
  EU endpoint in local dev. Config via `PUBLIC_POSTHOG_KEY` / `PUBLIC_POSTHOG_HOST` env vars (see
  `.env.example`); empty key → analytics no-ops. Set in Netlify env vars.

### Hindi (/hi/)
- Every page except the blog has a Hindi twin under `/hi/`: homepage, features, security, privacy, terms, delete-account, invite
  and 404. They are real static pages — no client-side translation, no translation API, no key.
- **Component-based pages** (homepage sections, `SecurityPage.astro`, `InvitePage.astro`) take a `lang` prop
  (`'en' | 'hi'`) and hold English and Hindi copy side by side (`xxxEn` / `xxxHi`); list pairs are length-checked at
  build time, so adding an English card or FAQ without its Hindi twin fails the build. Helpers: `src/i18n/lang.ts`.
- **Legal pages** (`pages/hi/privacy.astro`, `terms.astro`, `delete-account.astro`) are separate Hindi files that mirror
  the English section numbering. They show `HindiLegalNotice` (the English version governs). **When you change a legal
  page, update both files in the same commit and keep the version/date lines identical.**
- **Adding or changing copy: update both languages in the same commit.** Use the app's reviewed Hindi terms
  (नॉमिनी, सह-स्वामी, साझा, नवीनीकरण, बकाया, म्यूचुअल फंड) and exact labels for app screens; elsewhere write
  conversational Hindi per the foundation's `hindi-voice.md`. See `ekosha_flutter_native/lib/l10n/app_hi.arb`.
- Hindi copy is a **draft pending native-speaker review** (legal pages: also legal review). Only the blog stays English
  — the Hindi nav label says "ब्लॉग (English)". Emails and push notifications are English in the app too.
- `Layout.astro` takes `lang` and `alternates` (emits `hreflang` en-IN / hi-IN / x-default, `og:locale`, Noto Sans
  Devanagari and looser Devanagari spacing). The sitemap integration emits hreflang alternates via its `i18n` option
  and omits `/hi/invite/` and `/hi/404/`. Netlify serves `/hi/404/` for unknown `/hi/*` paths (`netlify.toml`).
  The nav language switcher shows only when a page passes `altHref`; internal links use `localHref(lang, path)`.
- **Language detection** (inline script in `Layout.astro`, English pages with a Hindi twin only): the first supported
  language in `navigator.languages` decides — Hindi goes to `/hi/…` (query and hash kept), English or anything
  unsupported stays English. A click on the nav switcher saves `ekosha_lang` in localStorage and beats the browser
  language from then on. `/hi/…` pages and the blog never redirect. Crawlers send English, so indexing is unaffected.

### SEO
- `Layout.astro` holds per-page `title`/`description`/`image`/`noindex` props, canonical URL,
  Open Graph + Twitter tags, and a site-wide JSON-LD `@graph` (Organization + WebSite +
  SoftwareApplication with offers). Pass `noindex={true}` for non-indexable pages (e.g. 404).
- `FAQ.astro` emits its own `FAQPage` JSON-LD generated from the `faqs` array (keep them in sync).
- Social image is `public/og-image.png` (1200×630), generated by `npm run og:image`
  (`scripts/generate-og-image.mjs`, uses `sharp`). Regenerate if branding/copy changes.
- `astro.config.mjs` sitemap excludes `/404`; `robots.txt` points at the sitemap index.
- Keep raster assets small — `public/images/logo.png` is intentionally downscaled (256×256) for
  Core Web Vitals since it only renders at ~32 px.

### TypeScript
- Strict mode via `astro/tsconfigs/strict`
- Component props typed via `interface Props` inside `---` frontmatter
- No `any` types

## Key Constraints
- Static output only — no SSR, no API routes
- No JS framework (no React/Vue/Svelte)
- All images/icons are inline SVG or emoji — no external image dependencies
- Mobile responsive: all components use `sm:` / `md:` / `lg:` breakpoints
- Run `npm run build` before committing — zero TypeScript errors required
