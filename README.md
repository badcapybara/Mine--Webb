# Dhanalakshmi — Portfolio

Live (`main`): [badcapybara.github.io/Mine--Webb](https://badcapybara.github.io/Mine--Webb/)

A hand-built portfolio for Dhanalakshmi, a web designer and developer in Chennai.
Warm paper, golden yellow and charcoal, with oversized type, a split hero, service
cards, a three-project grid and a numbered process. No frameworks, no build step,
no trackers.

> **Branch:** `manivasagam-inspired`. This light/yellow direction is inspired by
> [manivasagam.com](http://manivasagam.com/), rebuilt with Dhanalakshmi's content
> and a responsive, accessible structure. `main` keeps the previous editorial
> design until this branch is merged.

## Stack

- HTML, CSS and a small amount of vanilla JavaScript
- Self-hosted variable fonts: Archivo, Instrument Serif and Space Mono
- IntersectionObserver for reveal-on-scroll and nav scrollspy
- One `<dialog>` for the mobile menu
- Copy-email and print controls
- Print styles generate the PDF resume
- `og-light.png` social card (1200 × 630) with absolute Open Graph URLs

## Files

```
index.html      Portfolio
style.css       Global styles, layout and responsive rules
script.js       Menu, reveals, scrollspy, copy email, print
resume.html     Resume
resume.css      Resume layout and print styles
resume.pdf      One-page PDF generated from resume.html
og-light.png    Social card for this design
fonts/          Self-hosted woff2 files + OFL licences
```

## Run locally

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Editing notes

- Content lives directly in `index.html` and `resume.html`.
- Colours, type and spacing tokens are at the top of `style.css`.
- The resume PDF is generated from the print styles in `resume.css`; regenerate it
  whenever the resume changes.
- Both pages reference `og-light.png` at the GitHub Pages URL. Update the absolute
  URLs in the meta tags if the site moves.
- The mobile menu and reveal animations require JavaScript; the `<noscript>`
  styles keep navigation and content usable without it.

## Credits

Fonts are self-hosted under the SIL Open Font License; licences are in `fonts/`.

---

More from the maker: [valt.is-a.bot](https://valt.is-a.bot)
