# Dhanalakshmi — Portfolio

Live: [badcapybara.github.io/Mine--Webb](https://badcapybara.github.io/Mine--Webb/)

A hand-built portfolio for Dhanalakshmi, a web designer and developer in Chennai.
The design is editorial: oversized type, warm black, acid green, and a work index
that previews each project on hover. No frameworks, no build step, no trackers.

## Stack

- HTML, CSS and a small amount of vanilla JavaScript
- Self-hosted variable fonts: Archivo, Instrument Serif and Space Mono
- IntersectionObserver for reveal and nav states
- One `<dialog>` for the mobile menu
- Print styles generate the PDF resume

## Files

```
index.html      Portfolio
style.css       Global styles, layout and responsive rules
script.js       Menu, clock, scrollspy, reveals, work previews, copy email
resume.html     Resume
resume.css      Resume layout and print styles
resume.pdf      One-page PDF generated from resume.html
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
- More from the maker: [valt.is-a.bot](https://valt.is-a.bot)
