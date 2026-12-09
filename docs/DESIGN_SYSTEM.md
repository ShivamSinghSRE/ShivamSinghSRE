# Design system

The profile has to look considered inside GitHub's constraints, and the portfolio has to feel like the same system once it is opened in a browser. GitHub READMEs cannot run CSS or JavaScript. The README therefore uses Markdown, a small amount of allowed HTML, and self-contained SVG. The portfolio, under `portfolio/`, is where motion, theme switching, and filtering live.

## Principles

- One type family, one accent, a lot of empty space.
- Colour carries state. It does not carry the only copy of a meaning.
- No neon, no gradient meshes, no typing animations, no icon walls, no view counters.
- Every number on screen has a scope sentence next to it.
- Diagrams name products. They never name hosts.

References for tone, not for copying pixels: Linear, Vercel, Stripe. Restrained chrome, hairline borders, type that is allowed to be large.

## Colour

Tokens are the same names in SVG and in CSS.

| Token | Dark | Light | Use |
| --- | --- | --- | --- |
| Background | `#0c1222` | `#f4f6f9` | Page |
| Surface | `#141c2f` | `#ffffff` | Cards, diagram nodes |
| Line | `#2a3a56` | `#d5dce8` | Hairlines, diagram edges |
| Text | `#e7edf6` | `#121826` | Body and titles |
| Muted | `#b7c3d6` | `#3d4c63` | Secondary copy. Both pairs were chosen to clear WCAG AA for normal text on the page background. |
| Faint | `#8ea0bd` | `#5c6d88` | Diagram captions and tertiary labels on a surface, not for long paragraphs |
| Accent | `#3b82f6` | `#1d4ed8` | Rules, links, the active diagram node |
| Cyan | `#3aa7b8` | `#0f766e` | A single secondary mark. Never a glow. |

Accent blue is not used as a fill behind white text. Filled buttons and the active skill filter use `#1d4ed8`, which clears WCAG AA with white at 6.7:1. `#3b82f6` stays the link and rule colour. On the dark page it clears 4.5:1 against the background. Eyebrows in the SVG use `#d6e4ff`.

`color-scheme` is set so scrollbars and native controls follow the theme.

## Type

The portfolio loads IBM Plex Sans and IBM Plex Mono through `@fontsource`, so the files are part of the build and the page does not call a font CDN. Weights in use: 400, 500, 600. Mono is for metric figures only.

README and SVG artwork cannot rely on a webfont GitHub will not load. SVG text uses a system stack: `ui-sans-serif, system-ui, Segoe UI, Helvetica, Arial, sans-serif`. The wording is in the file, so a missing face does not remove the content.

Scale, portfolio: 13px labels, 15–16px body, 20px card titles, 40–56px hero. Line height 1.5 for body, 1.15 for display. Tracking of 0.08em on eyebrows only.

## Theme behaviour

README hero and activity cards use a `<picture>` element. The dark SVG or stats URL is the `<source media="(prefers-color-scheme: dark)">`. The light asset is the `<img>` fallback, which is also what light mode and clients that ignore `media` will show. Both assets contain their own backgrounds, so a light card is not sitting in a dark frame or the reverse.

GitHub sanitises SVG. These files use presentation attributes (`fill`, `stroke`, `font-family`, `font-size`) and contain no `<script>`, no `<foreignObject>`, no `<style>`, and no animation.

The portfolio defaults to the operating-system theme. A toggle writes `data-theme="light"|"dark"` on the root and stores the choice in `localStorage`. The script in `<head>` applies a stored choice before paint. If JavaScript does not run, the `prefers-color-scheme` media queries still theme the page.

## Layout

Content width 1120px. Page padding 24px on small screens, 40px from 720px up. Sections stack in one column. The impact grid is two columns from 720px and three from 960px. The architecture board stacks under the detail panel on narrow screens.

Touch targets for filters, diagram nodes, and the theme toggle are at least 40px tall.

## Motion

Used only in the portfolio, and only when `prefers-reduced-motion: no-preference`.

- A 180ms colour and border transition on buttons and nodes.
- A short fade on the diagram detail panel when the selection changes.

No infinite animation, no count-up, no parallax. The README stats URLs set `disable_animations=true`.

## Components

**Hero.** Desktop SVG is 1200×460. A second, stacked SVG at 640×860 is selected below 720px, because scaling the wide banner down to a phone makes the role line unreadably small. `picture` tries the narrow dark asset, then the narrow light asset, then the wide dark asset, then the wide light `img`. Links sit in Markdown under the image, because links inside an SVG used as an `img` are not clickable.

**Impact table (README) and impact cards (portfolio).** Same six outcomes, same scope sentences.

**Expertise.** Prose groups. Not a badge grid.

**Timeline.** A table on GitHub. A vertical list on the site.

**Diagrams.** Self-contained dark panels so they read on both GitHub themes. The portfolio diagram is HTML buttons plus a panel, not an SVG with invisible hit targets, so it is keyboard accessible. The static SVG of the same pattern is `assets/architecture/platform-pattern.svg`.

**Certification cards.** Typographic. Issuer and name are text. Vendor logos and badge artwork are not used. Each card says the credential link is not published.

**Repository cards.** Name, one-line reason, and a visible note that the description is proposed and not yet written to the repository.

**Activity.** Two live images and a sentence that names the generator. No streak, trophy, or view counter.

## Accessibility

- The README hero `<img>` alt text repeats the name, the role line, and the city, so the heading is usable when the picture is not drawn.
- The portfolio has one `h1`, a skip link, `lang="en"`, visible `:focus-visible` rings, and `aria-pressed` / `aria-expanded` on toggles.
- Diagram copy is in the DOM. JavaScript only hides the inactive panel. Without JavaScript every panel is visible.
- Skill filters do not remove text from the accessibility tree until JavaScript runs, and without it every group stays on the page.
- Contrast of body, muted text, and button labels is part of the pa11y job in CI.
- The theme toggle has a text label, not a colour-only icon.

## Assets

| Path | Role |
| --- | --- |
| `assets/banners/hero-dark.svg`, `hero-light.svg` | README hero |
| `assets/architecture/*.svg` | Case-study and reference diagrams |
| `assets/certifications/*.svg` | Three certification cards |
| `assets/project-cards/*.svg` | Compact titles for the portfolio and for reuse |
| `assets/icons/mark.svg` | Favicon mark |
| `assets/og.svg`, `assets/og.png` | Open Graph image |

`scripts/build-assets.mjs` regenerates the SVG files. Run `node scripts/build-assets.mjs` after a copy change. SVGs are committed so the README does not depend on a build. The PNG is rasterised from `og.svg` for crawlers that do not render SVG.

## Portfolio metadata

Title, description, canonical URL, Open Graph, and Twitter card text describe a senior SRE and DevSecOps engineer in San Francisco. The canonical URL is the GitHub profile until a site is deliberately published. `og:image` points at the PNG on the `main` branch raw URL, which starts resolving after this work is merged. JSON-LD is a `Person` with `jobTitle` Head of DevSecOps and `worksFor` Ezaix. No telephone number.
