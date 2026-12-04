# Shaik Nazeer — Developer Portfolio

Editorial, minimal-technical portfolio built with Next.js App Router, TypeScript, Tailwind CSS, GSAP + ScrollTrigger, Lenis, and Framer Motion.

## Architecture

- `app/` — App Router layout, page, global styles, Open Graph image, `sitemap.ts`, `robots.ts`
- `data/content.ts` — Single typed source of truth for all copy, projects, skills, and links
- `components/ui/` — Global interactive elements (`Navbar`, `Preloader`, `CustomCursor`, `ScrollProgress`, `SmoothScrollProvider`, `MagneticButton`)
- `components/sections/` — Page sections (`HeroSection`, `AboutSection`, `FlagshipProjectsSection`, `MoreProjectsSection`, `SkillsSection`, `GitHubSection` RSC, `ContactSection`, `FooterSection`)
- `hooks/` — `useGsap`, `useMagnetic`, `useCursor`
- `lib/` — `gsap.ts` (ScrollTrigger registration & reduced motion helpers) and `github.ts` (GitHub API fetch with 1h revalidation + fallback)

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Customization Checklist

1. Update any `// TODO:` fields in `data/content.ts` (LinkedIn URL, live demo URLs, exact repo slugs, and The Sev House architecture notes).
2. Add your resume PDF at `public/resume.pdf`.
3. Replace SVG mockups in `public/images/` with real project screenshots when ready.

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the project in [Vercel](https://vercel.com/new).
3. Keep default Next.js build settings (`npm run build`) and deploy.
