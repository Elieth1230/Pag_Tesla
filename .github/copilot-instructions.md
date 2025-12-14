# Copilot Instructions for AI Agents

## Project Overview
- This is an Astro-based landing page for Tesla, using Tailwind CSS for styling and GSAP for animations.
- Animations for each section/component are modularized in `src/components/animations/*.js`.
- The main sections (Model S, Model 3, Model X, Model Y, PowerWall, Accessories) are implemented as Astro components in `src/components/` and composed in `src/pages/index.astro`.

## Animation Patterns
- All major sections have a corresponding animation module (e.g., `modelSAnimation.js`) exporting a function like `animateModelS`.
- Animations use GSAP and are currently triggered on component mount, but **do not use ScrollTrigger by default**.
- To implement scroll-based reveal animations globally, integrate GSAP's ScrollTrigger plugin in each animation module and trigger animations when the section enters the viewport.
- Example pattern for ScrollTrigger:
  ```js
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  gsap.registerPlugin(ScrollTrigger);
  gsap.from(element, {
    scrollTrigger: element,
    ...animationProps
  });
  ```

## Developer Workflows
- **Dev server:** `npm run dev` or `npm start`
- **Build:** `npm run build`
- **Preview:** `npm run preview`
- Astro and Tailwind config files: `astro.config.mjs`, `tailwind.config.cjs`
- Animations and assets are in `src/components/animations/` and `public/`

## Project Conventions
- Use Astro components for all sections; pass props for title, subtitle, color, etc.
- Place all animation logic in the corresponding file in `src/components/animations/`.
- Use Tailwind utility classes for styling.
- Images and videos are in `public/`.
- For new sections, follow the pattern in `Section.astro` and create a matching animation module.

## Integration Points
- GSAP is installed as a dependency; ScrollTrigger is not imported by default in animation modules.
- To enable scroll-based animations, update each animation module to register and use ScrollTrigger.
- Example: see `src/components/ModelS.astro` and `src/components/animations/modelSAnimation.js`.

## Key Files
- `src/pages/index.astro`: Main page composition
- `src/components/Section.astro`: Section layout pattern
- `src/components/animations/*.js`: Animation logic per section
- `astro.config.mjs`, `tailwind.config.cjs`: Project configuration

---

**For AI agents:**
- When adding new sections or animations, always modularize animation logic and use ScrollTrigger for scroll-based effects.
- Follow the established file structure and naming conventions.
- Keep all animation code out of `.astro` files; import and trigger from scripts only.
