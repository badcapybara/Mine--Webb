# Dhanalakshmi — Portfolio

Live: [badcapybara.github.io/Mine--Webb](https://badcapybara.github.io/Mine--Webb/)

A hand-built portfolio for Dhanalakshmi, a web design student and front-end
developer in Chennai. White, charcoal and a brick accent; Poppins headings and
Open Sans body text; real project screenshots instead of stock imagery.

The layout follows the useful bones of [manivasagam.com](http://manivasagam.com/):
a contact bar, dark navigation, split hero, about section, numbered services,
project gallery, flat accent contact band and dark footer. The content, code and
visual details are Dhanalakshmi's own.

> **Branch:** `manivasagam-inspired`. GitHub Pages deploys this branch, not
> `main`. `main` keeps the earlier editorial design until this branch is merged.

## Stack

- HTML, CSS and a small amount of vanilla JavaScript
- Self-hosted Poppins and Open Sans woff2 files, with OFL licences in `fonts/`
- No frameworks, build step, analytics or third-party requests
- One native `<dialog>` for the mobile menu, with a no-JS fallback
- Scrollspy for the current section, plus print styles for the resume

## Files

```
index.html          Portfolio
style.css           Type, layout, components and responsive rules
script.js           Mobile menu, section scrollspy and print button
resume.html         Resume
resume.css          Resume layout and A4 print styles
resume.pdf          One-page PDF generated from resume.html
og-light.png        Social card (1200 × 630) in the current design
portfolio-shot.webp Screenshot of this site, used in the work grid
vehicle_project.webp, grocerylandingpage.webp
                    Project screenshots
autocare-hero.webp  Detail crop used in the hero
favicon.svg         Accent square with D
fonts/              Poppins / Open Sans woff2 + OFL licences
```

## Run locally

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Editing notes

- Content lives in `index.html` and `resume.html`.
- Design tokens are at the top of `style.css`.
- The resume PDF is generated from the print styles in `resume.css`. Regenerate
  it with Chromium's print-to-PDF (A4, background graphics on) whenever the
  resume changes.
- `portfolio-shot.webp` must be refreshed if the homepage changes, so the "This
  site" card stays accurate.
- `og-light.png` and both pages use absolute GitHub Pages URLs in their social
  meta tags. Update those if the site moves.
- No selfie or portrait is used anywhere on the site.

## Credits

Poppins and Open Sans are self-hosted under the SIL Open Font License. Licence
texts are in `fonts/`.
