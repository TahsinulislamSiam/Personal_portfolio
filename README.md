# Tahsinul Islam Siam — Portfolio

A dark-theme personal portfolio built with **React 19 + Vite**. No UI library — hand-written CSS
with design tokens, animated marquee strips, scroll-reveal sections and a responsive layout.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Brand assets

| File | Used for |
| --- | --- |
| `public/logo-mark.png` | nav + footer logo tile (transparent monogram cut from your logo art) |
| `public/logo.png` | favicon / apple touch icon (monogram on the navy plate) |
| `public/logo-og.jpg` | social preview image (`og:image`) — the full TS wordmark banner |
| `public/portrait.jpg` | About section photo |
| `public/Tahsinul-Islam-Siam-CV.pdf` | the CV behind the “Download CV” button — regenerated from `public/cv/index.html` |
| `public/cv/index.html` | print-ready CV page, also live at `/cv/` |

The tile itself is styled in `App.css` under `.logo` — edit its background, rim colour or radius
there. Swap `logo-mark.png` for a new export to change the mark.

### Regenerating the CV

The CV is a standalone HTML page (`public/cv/index.html`) with print styles for A4, kept in
sync by hand with `src/data/content.js`. To rebuild the PDF after editing it, open `/cv/`
(e.g. `npm run preview` → <http://localhost:4173/cv/>) and print it to PDF, or drive headless
Chrome:

```bash
npx agent-browser open http://localhost:4173/cv/index.html
npx agent-browser pdf public/Tahsinul-Islam-Siam-CV.pdf
```

It is laid out as exactly two A4 pages; check the page count after regenerating, since a longer
paragraph will push a third page.

## Everything you edit lives in one file

`src/data/content.js` — profile, stats, marquee words, skills, projects, education, certifications, timeline.

Template placeholders still to replace:

| Field | Where | Current value |
| --- | --- | --- |
| `profile.resume` | top of `content.js` | `#` — put a `cv.pdf` in `public/` and use `/cv.pdf` |
| `projects[]` | same file | sample projects written as placeholders — replace with your real ones |
| `certifications[]` | same file | sample certificates — replace titles, issuers, dates, credential IDs and `href` links |

## Structure

```
index.html              fonts, meta tags, title
src/
  main.jsx              React entry
  App.jsx               page composition
  index.css             design tokens, background, global styles
  App.css               component styles + responsive rules
  data/content.js       ALL portfolio content
  hooks/useReveal.js    scroll-reveal + active-nav-section observers
  components/
    Nav.jsx             sticky nav + mobile drawer
    Hero.jsx            name, role, CTAs, stats, marquee strips
    Marquee.jsx         reusable infinite marquee (direction, speed, variant)
    About.jsx           bio + capability cards
    Skills.jsx          skill groups with honest level chips
    Projects.jsx        project / research cards
    Journey.jsx         education card + timeline
    Certifications.jsx  certificate grid (issuer, date, credential ID, verify link)
    reactbits/          vendored React Bits components (MIT, https://reactbits.dev):
                        SpotlightCard (cursor spotlight on project + certificate cards),
                        GradientText (animated gradient on the hero name)
    Contact.jsx         contact card
    Footer.jsx
    Icon.jsx            inline SVG icon set
```

## Styling: Tailwind v4 + the hand-written design system

Tailwind is wired in **alongside** the existing CSS, so nothing visual changed.

- Plugin: `@tailwindcss/vite` in `vite.config.js`
- Entry: `src/tailwind.css` (`@import 'tailwindcss'` + an `@theme` token block)
- Import order in `src/main.jsx`: `tailwind.css` **then** `index.css` — that puts Tailwind's
  preflight at the bottom of the cascade, so `index.css` / `App.css` still win on conflicts.

Design tokens are mapped to utilities, so you can write Tailwind that matches the site:

| Utility | Value |
| --- | --- |
| `bg-ink`, `bg-ink-soft` | page / band background |
| `bg-surface`, `bg-surface-2` | card surfaces |
| `border-line`, `border-line-strong` | hairline borders |
| `text-body`, `text-dim`, `text-mute` | text ramp |
| `text-accent`, `bg-accent`, `text-mint` | brand violet / teal |
| `font-display`, `font-body`, `font-mono` | the three typefaces |
| `rounded-card`, `rounded-card-lg` | 16px / 24px radii |

First component written entirely with utilities: `src/components/ScrollProgress.jsx` — the
thin gradient reading bar at the very top of the page.

```jsx
import { profile } from '../data/content';

export default function Badge() {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line
      bg-surface px-4 py-2 font-mono text-xs uppercase tracking-widest text-mint">
      {profile.availability}
    </span>
  );
}
```

Rule of thumb: new components can use utilities freely; the existing sections keep their
CSS classes (`hero__title`, `project`, …) because those styles already encode the layout.

## Responsive behaviour

| Width | Layout |
| --- | --- |
| > 940px | two-column about & journey, 2-col skills/projects, full nav bar |
| ≤ 940px | single-column about/journey, hamburger + full-screen menu overlay, 2-col grids |
| ≤ 720px | one-column skills & projects, 2×2 hero stat grid, full-width buttons |
| ≤ 480px | tighter gutters and padding, two-line hero badge, reduced section spacing |
| short landscape (≤ 460px tall) | compact, scrollable menu drawer |

Also handled: `44px` minimum tap targets on touch devices (`@media (pointer: coarse)`), a
step up in size for micro-labels on handsets, `viewport-fit=cover` with `env(safe-area-inset-*)`
padding in `.shell`, and `text-wrap: balance` on headings so lines don't orphan.

Checked in headless Chrome at **280, 320, 360, 375, 390, 414, 480, 600, 768, 834, 1024, 1280
and 1440px** plus landscape phone (667×375): zero horizontal scroll, zero elements overflowing
the viewport, and no clipped text outside the (intentionally clipped) marquees.

## Design system

Tokens are in `src/index.css` under `:root`:

- accent `#7c5cff` → `#35e0c8` gradient
- background `#07080b` with ambient radial glows and a masked grid
- fonts: Bricolage Grotesque (display, variable + optical sizing), Inter (body), JetBrains Mono (labels)

`prefers-reduced-motion` is respected — marquees stop and reveals render immediately.

## Deploy

Any static host. For Netlify/Vercel: build command `npm run build`, output directory `dist`.
For GitHub Pages, set `base: '/<repo-name>/'` in `vite.config.js` first.
