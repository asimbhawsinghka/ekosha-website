# eKosha Website

Static marketing site for [eKosha](https://ekosha.co.in) — a private encrypted vault
for Indian families to store and share financial assets across generations.

Built with **Astro 4.16** + **Tailwind CSS 3.4**. Deployed on Netlify.

## Local Development

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # builds static output to dist/
npm run preview   # preview dist/ locally before deploying
```

## Netlify Deployment

The site auto-deploys on push to `main`. Configuration lives in `netlify.toml`:

| Setting         | Value          |
|-----------------|----------------|
| Build command   | `npm run build` |
| Publish dir     | `dist`         |
| Node version    | 20             |

## DNS Configuration

| Record | Name | Value                          | Notes                    |
|--------|------|--------------------------------|--------------------------|
| A      | @    | 75.2.60.5                      | Netlify apex domain      |
| CNAME  | www  | apex-loadbalancer.netlify.com  | www redirect             |
| CNAME  | app  | (Firebase Hosting target)      | app.ekosha.co.in → app   |

## Live App

All CTA buttons on this marketing site link to the Flutter web app:

```
https://app.ekosha.co.in
```

This URL is defined as a local constant `APP_URL` in each component that links to the app:
`Nav.astro`, `Hero.astro`, `Pricing.astro`, `Footer.astro`.

If the app URL changes, update it in those four files.

## Campaign links (UTM naming guide)

Every link we share outside the site (WhatsApp, social posts, emails, ads, QR codes) carries UTM
parameters so PostHog can report visitors, app hand-offs and sign-ups by campaign. PostHog reads
them from the landing `$pageview` automatically (`utm_source` / `utm_medium` / `utm_campaign`,
and `$initial_utm_*` on the person once they sign in to the app); `/invite/` also forwards them
to Google Play as the install `referrer`, so Play Console reports installs per source.

**Rules** — lowercase, words joined by `_`, no spaces, no personal data (never a name, email or
phone number in any UTM value).

| Parameter      | Meaning                     | Allowed values (extend this table, don't improvise)                         |
|----------------|-----------------------------|-----------------------------------------------------------------------------|
| `utm_source`   | Where the link was posted   | `whatsapp`, `instagram`, `facebook`, `linkedin`, `x`, `reddit`, `youtube`, `google`, `email`, `qr`, `partner_<name>` |
| `utm_medium`   | Kind of placement           | `social` (organic post), `paid_social`, `cpc` (search ads), `email`, `referral`, `offline` (print / QR) |
| `utm_campaign` | The campaign, dated         | `<topic>_<yyyymm>`, e.g. `renewals_202612`, `launch_hi_202701`              |
| `utm_content`  | Optional: which creative    | `<variant>`, e.g. `video_a`, `carousel_2`                                   |
| `utm_term`     | Optional: paid-search keyword | the keyword, e.g. `nominee_tracker`                                       |

**Examples**

```
https://ekosha.co.in/?utm_source=whatsapp&utm_medium=social&utm_campaign=renewals_202612
https://ekosha.co.in/invite/?utm_source=qr&utm_medium=offline&utm_campaign=expo_202701
https://ekosha.co.in/blog/<slug>/?utm_source=linkedin&utm_medium=social&utm_campaign=blog_202612&utm_content=post_1
```

Link to a page on this site (not straight to the app or Play Store) so the visit, its source and
the hand-off are all recorded; use `/invite/` when the goal is an install.

## Agentic Development

- **Claude Code**: See `CLAUDE.md` for project context, brand tokens, architecture rules
- **Codex**: See `AGENTS.md` for the same info in agent-rule format
