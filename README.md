# Arik Rizki Akbar - Data & AI Portfolio

Creative and professional portfolio website for showcasing analytics, machine learning, and AI work. Built with Next.js 14 (App Router) so it can scale from a single-page experience into a richer site with routed case studies, blog posts, or data visualisations later on.

## Highlights

- Modern hero with impact metrics, positioning, and a call-to-action.
- Featured case studies plus expandable supporting projects, all sourced from TypeScript content.
- Timeline, skills matrix, and certifications to map career progress in one glance.
- Conversion-focused contact section with availability card.
- Custom design: glassmorphism surfaces, gradients, and responsive layout without external CSS frameworks.

## Tech Stack

- Next.js 14 (App Router)
- React 18 + TypeScript with strict mode enabled
- Modular content objects in `lib/content.ts`
- CSS custom properties with Grid and Flexbox

## Getting Started

1. Ensure Node.js 18.17+ (or 20+) and npm are installed (`node -v`, `npm -v`).
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Visit `http://localhost:3000` to explore the site. Edits inside `app/` or `components/` hot-reload automatically.

### Building for Production

```bash
npm run build
npm run start
```

For static hosting (for example GitHub Pages) you can export the site:
```bash
npm run build
npx next export
```
The static output lands in `out/`. Configure GitHub Pages to serve that directory or copy the files into your existing `arik147.github.io` repository.

## Key Project Paths

- `app/page.tsx` - Page composition using reusable sections.
- `components/` - UI building blocks (Hero, Projects, Timeline, and more).
- `lib/content.ts` - All copy, links, and data structures for the site.
- `app/globals.css` - Global styling, colour system, and responsive rules.
- `public/assets/documents/` - Drop assets like the downloadable CV here.

## Customisation Guide

- Update copy: adjust text, links, and stats in `lib/content.ts`.
- Add a project: append to `topProjects` (full card) or `supportingProjects` (compact list).
- Refresh metrics: tweak values in `heroStats`.
- Change imagery: place new assets inside `public/assets/images/` and reference them with the `Image` component when expanding sections.
- Branding: modify colours or gradients in `app/globals.css`; fonts are managed via `next/font` in `app/layout.tsx`.

## Deployment Notes

- The site ships without analytics, form backends, or CMS integrations. Keep it static or wire it to your preferred services (for example Formspree, Resend, Google Tag Manager) as needed.
- To keep the GitHub Pages repo (`arik147.github.io`) in sync, export the build and copy the `out/` folder contents into that project.

## Roadmap Ideas

- Dedicated `/case-studies/[slug]` routes fed by MDX or markdown.
- Light and dark mode toggle using CSS variables.
- Integrations for testimonials, speaking engagements, or a blog.
- Automated Lighthouse checks via GitHub Actions.

---

Built to evolve with your journey as a data analyst, data scientist, and AI practitioner. Enjoy shipping your story!

