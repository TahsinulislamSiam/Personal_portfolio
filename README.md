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

## Everything you edit lives in one file

`src/data/content.js` — profile, stats, marquee words, skills, projects, education, timeline.

Template placeholders still to replace:

| Field | Where | Current value |
| --- | --- | --- |
| `profile.email` | top of `content.js` | `hello@example.com` |
| `profile.github` | top of `content.js` | `https://github.com/your-username` |
| `profile.linkedin` | top of `content.js` | `https://linkedin.com/in/your-username` |
| `profile.resume` | top of `content.js` | `#` — put a `cv.pdf` in `public/` and use `/cv.pdf` |
| `projects[]` | same file | sample projects written as placeholders — replace with your real ones |
| `profile.phone` | same file | unused in the UI, keep or delete |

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
    Contact.jsx         contact card
    Footer.jsx
    Icon.jsx            inline SVG icon set
```

## Design system

Tokens are in `src/index.css` under `:root`:

- accent `#7c5cff` → `#35e0c8` gradient
- background `#07080b` with ambient radial glows and a masked grid
- fonts: Space Grotesk (display), Inter (body), JetBrains Mono (labels)

`prefers-reduced-motion` is respected — marquees stop and reveals render immediately.

## Deploy

Any static host. For Netlify/Vercel: build command `npm run build`, output directory `dist`.
For GitHub Pages, set `base: '/<repo-name>/'` in `vite.config.js` first.
