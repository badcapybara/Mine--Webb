# Dhanalakshmi K — portfolio site

A four-page portfolio built on the same layout and visual system as
`manivasagam.com` (Bootstrap grid, Revolution Slider hero, Owl Carousel about
strip and testimonials, hex feature cards, parallax process banner, floating
WhatsApp button) — with Dhanalakshmi's own content throughout.

```
index.html          Home: hero slider, About Me, What I Do, testimonials, CTA, Process, footer
services.html       Nine services in the three-column illustrated grid
portfolio.html      Tabbed project grid (Website / Apps)
contact.html        Contact cards + enquiry form
build.py            Generates services / portfolio / contact from the shared chrome in index.html
assets/css/         Theme styles (bootstrap, plugins, style, color, responsive, revolution) + site.css
assets/js/          jQuery, bootstrap, owl, revolution, theme scripts + site-fix.js
assets/images/      Theme illustrations, banners and project screenshots
assets/webfonts/    Font Awesome / Flaticon / Themify icon fonts
Dhanalakshmi-K-Resume.pdf
```

## Run locally

```bash
cd /data/home/poc/dk-portfolio
python3 -m http.server 8000
# open http://localhost:8000
```

## Rebuilding the sub-pages

`services.html`, `portfolio.html` and `contact.html` share the header, nav and
footer with `index.html`. If you change the header/footer in `index.html`, run:

```bash
python3 build.py
```

It rewrites the three pages from the chrome it finds in `index.html`, so edit
the header/footer **in index.html**, not in the generated files.

## Where the content lives

| What | Where |
|---|---|
| Name, tagline, phone, email | header + `footer` block in `index.html` |
| Hero slides (3) | `#rev_slider_4_1` in `index.html` — text is in the `.tp-caption` divs |
| About text | `.about-sub` in `index.html` |
| The 7 small about cards | `.srv-car` in `index.html` |
| The 8 feature cards | `.feature-item-wrap` in `index.html` |
| Testimonials | `.testi-car` in `index.html` |
| Services list + copy | `SERVICES` list at the top of `build.py` |
| Projects | `PROJECTS` dict at the top of `build.py` |
| Colours | `assets/css/color.css` — theme accent is `#fab702` |
| Type, spacing, layout | `assets/css/style.css` (tokens near the top) |
| Small overrides | `assets/css/site.css` |

## Notes / caveats

- **Testimonials are placeholders.** The four slides under `Testimonials` are
  clearly marked `[Client name, Company]` with placeholder text. Replace them
  with real quotes before publishing — or delete the whole `<section
  class="testimonials">` block.
- The contact form posts to `https://formsubmit.co/dhanakkrishnan72@gmail.com`.
  It needs no backend but the first submission triggers a confirmation email
  from formsubmit.co. Swap the `action` for your own endpoint if you prefer.
- Hero slider arrows rely on a `revicons` font that is missing on the source
  site too. The slider still auto-rotates and supports swipe; to get visible
  arrows, drop the font into `assets/css/fonts/revicons/`.
- `assets/js/site-fix.js` re-triggers a resize once fonts and images have
  loaded, so the Owl Carousels measure their slides correctly on first paint.
- `assets/js/part-int.js` (a particle background used by an unrelated demo
  page) was removed from the markup: it throws on pages without a `#prtcl1`
  element and breaks the rest of the script initialisation.
