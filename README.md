# Audit Integrity — Marketing Website

Premium, responsive, bilingual (English / Arabic) marketing website for
**Audit Integrity**, a Saudi-based audit, accounting, tax, and advisory firm.

Built with:

- [Next.js](https://nextjs.org) (App Router)
- TypeScript
- Tailwind CSS v4
- [Lucide](https://lucide.dev) icons
- Custom i18n (English default, Arabic RTL)
- Ready for deployment on [Vercel](https://vercel.com)

## Project Structure

```
src/
  app/
    [locale]/
      layout.tsx          Root layout: fonts, per-locale metadata, Header/Footer, html lang/dir
      page.tsx             Homepage: composes all sections
      privacy-policy/       Localized legal page
      terms-of-use/         Localized legal page
      insights/              "Coming Soon" placeholder page
      careers/                "Coming Soon" placeholder page
    globals.css           Design tokens (colors, fonts) and global styles
    robots.ts / sitemap.ts  SEO files (sitemap covers both locales with hreflang alternates)
  proxy.ts                Locale detection, redirect (/  → /en or /ar), and cookie persistence
  i18n/
    config.ts               Supported locales
    nav.ts                   Nav item structure (anchor vs. page links)
    dictionaries/en.ts, ar.ts  All UI copy, typed so both locales stay structurally in sync
    get-dictionary.ts        Server-side dictionary loader
    DictionaryProvider.tsx    Client context + `useDictionary()` hook for interactive components
  components/
    layout/                Header (with mobile nav + language switcher) and Footer
    ui/                      Reusable primitives: Button, Container, SectionHeading, Reveal, Logo,
                             LanguageSwitcher, LinkedInIcon
    sections/                Hero, Trust, About, Services, Industries, WhyUs, CTA, Contact, ComingSoon
  lib/
    constants.ts            Site-wide config (name, contact details — locale-independent)
    data.ts                  Icon maps only, keyed by the same `key` used in the dictionaries
```

### How the i18n works

- Routes are locale-prefixed: `/en/...` and `/ar/...`. There is no page at bare `/`;
  `src/proxy.ts` runs on every request, detects the locale (saved cookie → browser
  `Accept-Language` → English default) and redirects, saving the choice in a
  `NEXT_LOCALE` cookie so it's remembered on the next visit.
- All UI copy lives in `src/i18n/dictionaries/en.ts` and `ar.ts`. `ar.ts` is typed with
  `satisfies Dictionary`, so TypeScript fails the build if a translation key goes missing —
  the two files can never silently drift apart.
- Server components (most sections) receive `dict`/`locale` as props from
  `app/[locale]/page.tsx`. Client components that need translations (Header, Footer,
  ContactForm, LanguageSwitcher) read them via `useDictionary()`.
- Icons are language-agnostic and live in `src/lib/data.ts`, keyed by the same `key`
  used in the dictionary entries (e.g. `services.groups[i].key` ↔ `serviceGroupIcons[key]`).
- Arabic renders right-to-left (`dir="rtl"` on `<html>`), using Cairo for both headings
  and body text; English uses Playfair Display for headings and Plus Jakarta Sans for body.

**Adding a third language:** add it to `locales` in `src/i18n/config.ts`, create
`src/i18n/dictionaries/<locale>.ts` (TypeScript will point out any missing keys), and add
a font import in `app/[locale]/layout.tsx` if the language needs one.

## Local Setup

1. **Install Node.js 20+** (if not already installed): https://nodejs.org

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) — it redirects to `/en` (or `/ar`
   depending on your browser language).

4. **Build for production** (also type-checks and lints the project)

   ```bash
   npm run build
   npm run start
   ```

## Brand Assets

`public/images/audit-integrity-logo.png` is the official logo — the single source of
truth. Per brand guidelines it is never cropped, recolored, or redesigned; every
placement (`src/components/ui/Logo.tsx`) renders this exact file at its native aspect
ratio, only changing display size for the header, footer, and About section.

Brand colors (primary navy `#071321`, secondary gold `#C89A2B`, white, plus semantic
success/danger tones) are defined once in [`src/app/globals.css`](src/app/globals.css)
under `@theme`. Purple appears only inside the logo file itself — never in the UI.

## Before Going Live

A few placeholder values need to be updated in [`src/lib/constants.ts`](src/lib/constants.ts):

- `url` — the production domain (used for metadata, sitemap, robots.txt, hreflang)
- `phoneDisplay` / `phoneHref` — the firm's real phone number
- `whatsappHref` — the firm's real WhatsApp number, in `https://wa.me/<countrycode><number>` format
- `linkedinHref` — the firm's real LinkedIn company page
- `email` — confirm the contact email address

### Connecting the Contact Form

The contact form ([`src/components/sections/ContactForm.tsx`](src/components/sections/ContactForm.tsx))
is currently front-end only — submitting it just shows a success message and does
not send data anywhere. The `handleSubmit` function contains a comment marking
exactly where to add a backend integration, for example:

- A Next.js API route (`app/api/contact/route.ts`) that emails the submission or
  stores it in a database
- A third-party form/email service such as Resend, SendGrid, or Formspree

## Uploading to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Audit Integrity landing page"
git branch -M main
git remote add origin <your-repository-url>
git push -u origin main
```

## Deploying to Vercel

**Option A — Vercel Dashboard**

1. Push the project to a GitHub repository (see above).
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects Next.js — keep the default build settings and click **Deploy**.

**Option B — Vercel CLI**

```bash
npm install -g vercel
vercel login
vercel        # deploy a preview
vercel --prod # deploy to production
```

No environment variables are required for the current version of the site.
