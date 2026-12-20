# Atelier Portfolio — Editorial & Interactive Portfolio

A bespoke, zero-bloat portfolio website crafted with warm Swiss-editorial typography, dual themes (**Paper** light & **Obsidian** dark), an interactive pointer-reactive canvas flow field, magnetic cursor physics, 3D specimen card with wireframe toggle, filterable case study drawer, and interactive inquiry brief builder.

## Project Structure

- `index.html` — Semantic HTML5 structure, navigation, sections, and case study modal drawer.
- `css/styles.css` — Design tokens (`Paper` & `Obsidian`), responsive layout grids, motion keyframes, and reduced-motion accessibility.
- `js/data.js` — Centralized portfolio data (projects, case studies, SVG artwork, process phases, capabilities, career ledger, endorsements, awards).
- `js/canvas.js` — Pointer-reactive HTML5 Canvas topographic dot & contour field.
- `js/app.js` — Preloader, theme switcher, magnetic cursor, 3D tilt card, scroll reveal observer, dynamic filters, modal drawer, and interactive form.

## Quick Customization

1. Open `js/data.js` to replace projects, metrics, career roles, awards, and client testimonials with your own.
2. Update your name, location coordinates, bio, and email (`hello@aaravvance.studio`) in `index.html` and `js/app.js`.
3. Adjust accent colors (`--accent`, `--accent-2`) in `css/styles.css` under `:root` and `[data-theme="dark"]`.

## Preview Locally

You can open `index.html` directly in any modern browser, or serve the folder over HTTP using Node.js:

```powershell
node server.js
```

## Deploy Directly to GitHub Pages

This project uses zero build tools and zero `node_modules` (only **8 files** total, well under GitHub's 100-file web upload limit), with relative asset paths so it works on both root domains and `username.github.io/repo-name/` subpaths.

1. Create a new repository on GitHub.
2. Click **Add file → Upload files** and drag the entire contents of this folder (keep `index.html` at the repository root, alongside `css/`, `js/`, `.nojekyll`, and `README.md`; `server.js` is optional and only needed for local preview).
3. Commit to `main`.
4. Go to **Settings → Pages → Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)`
5. Save — your live portfolio URL will publish in ~30–60 seconds.
