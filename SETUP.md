# NexusAI — Complete Setup Guide

## STEP 1: Project Creation

Open your terminal in VS Code (`Ctrl + `` ` ``) and run these commands **in order**:

```bash
# 1. Create Next.js project with TypeScript + Tailwind
npx create-next-app@latest nexus-ai \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir=false \
  --import-alias="@/*" \
  --no-git

# 2. Enter the project
cd nexus-ai
```

---

## STEP 2: Install All Dependencies

```bash
# Core libraries
npm install next-intl framer-motion gsap

# Forms + Validation
npm install react-hook-form @hookform/resolvers zod

# Icons + Utilities
npm install lucide-react clsx tailwind-merge
```

---

## STEP 3: Copy All Project Files

Copy all provided files into your project, matching the folder structure below exactly.

### Folder Structure

```
nexus-ai/
├── app/
│   ├── globals.css            ← Global styles, fonts, utilities
│   ├── layout.tsx             ← Root layout (minimal)
│   ├── page.tsx               ← Redirects to /en
│   └── [locale]/
│       ├── layout.tsx         ← Locale layout (RTL/LTR, fonts, metadata)
│       ├── page.tsx           ← Homepage
│       ├── about/
│       │   ├── page.tsx
│       │   └── AboutContent.tsx
│       ├── solutions/
│       │   ├── page.tsx
│       │   └── SolutionsContent.tsx
│       ├── case-studies/
│       │   ├── page.tsx
│       │   └── CaseStudiesContent.tsx
│       ├── blog/
│       │   ├── page.tsx
│       │   └── BlogContent.tsx
│       └── contact/
│           ├── page.tsx
│           └── ContactContent.tsx
├── components/
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Badge.tsx
│   │   └── FadeIn.tsx
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   └── ContactForm.tsx
├── sections/
│   ├── HeroSection.tsx
│   ├── TrustedBySection.tsx
│   ├── FeaturesSection.tsx
│   ├── DemoSection.tsx
│   ├── CaseStudyPreview.tsx
│   └── CTASection.tsx
├── lib/
│   └── utils.ts
├── messages/
│   ├── en.json
│   └── ar.json
├── middleware.ts              ← Locale routing middleware
├── i18n.ts                    ← next-intl config
├── next.config.mjs            ← Next.js config with next-intl plugin
├── tailwind.config.ts
├── postcss.config.js
└── tsconfig.json
```

---

## STEP 4: Verify next.config.mjs

Replace the generated `next.config.mjs` with the provided one. It wraps Next.js config with the `next-intl` plugin.

---

## STEP 5: Run Development Server

```bash
npm run dev
```

Open your browser: **http://localhost:3000**

- It auto-redirects to `/en` (English, LTR)
- Switch to Arabic: click the **AR** button in the navbar → goes to `/ar` (RTL)

---

## STEP 6: Build for Production

```bash
npm run build
npm start
```

Fix any TypeScript errors that appear. Common ones:
- Missing `"use client"` directive on files using hooks
- Import path typos — double check `@/` paths

---

## STEP 7: Deploy to Vercel

### Option A — Vercel CLI (Fastest)

```bash
# Install Vercel CLI globally
npm install -g vercel

# Deploy
vercel

# Follow prompts:
# - Link to existing project? No
# - Project name: nexus-ai
# - Root directory: ./  (just press Enter)
# - Override settings? No

# For production deployment:
vercel --prod
```

### Option B — Vercel Dashboard

1. Push your project to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/nexus-ai.git
   git push -u origin main
   ```

2. Go to **https://vercel.com/new**
3. Import your GitHub repository
4. Leave all settings as default (Vercel auto-detects Next.js)
5. Click **Deploy**

Your site will be live at `https://nexus-ai.vercel.app` (or custom domain).

---

## RTL / Bilingual Notes

| Feature | Implementation |
|---|---|
| Locale routing | `/en/*` and `/ar/*` via middleware |
| Direction switching | `dir="rtl"` on `<html>` in locale layout |
| Arabic font | Almarai (Google Fonts) via CSS |
| English font | Inter (Google Fonts) via CSS |
| Language toggle | Navbar button replaces locale in URL |
| RTL spacing | Tailwind `flex-row-reverse` and `text-right` |
| RTL animations | Framer Motion works the same; x-directions adjusted |

---

## SEO

- `generateMetadata()` per locale in `app/[locale]/layout.tsx`
- `<link rel="alternate" hrefLang="en|ar" />` in locale layout head
- Semantic HTML throughout (`<main>`, `<nav>`, `<footer>`, `<section>`, `<h1–h3>`)
- Descriptive page titles per locale

---

## Performance Tips

- All animation components are `"use client"` — server renders static content
- Fonts loaded via Google Fonts with `display=swap`
- Images: add `next/image` when replacing placeholder content
- `viewport={{ once: true }}` on all scroll animations — fires only once

---

## Customization Checklist

- [ ] Replace logo text with your brand
- [ ] Update company name in `messages/en.json` and `messages/ar.json`
- [ ] Add real customer logos in `TrustedBySection.tsx`
- [ ] Connect contact form to backend (Resend, SendGrid, Formspree, etc.)
- [ ] Replace placeholder team members in `AboutContent.tsx`
- [ ] Add real blog post data or connect to a CMS (Contentful, Sanity)
- [ ] Add real case study data
- [ ] Set up analytics (Vercel Analytics, Posthog, etc.)

---

## Tech Stack Summary

| Tool | Purpose |
|---|---|
| Next.js 14 (App Router) | Framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Framer Motion | Scroll/entrance animations |
| GSAP | Background orb animations |
| next-intl | i18n + locale routing |
| React Hook Form | Form state management |
| Zod | Form validation schema |
| Lucide React | Icon library |
| clsx + tailwind-merge | Class merging utility |
