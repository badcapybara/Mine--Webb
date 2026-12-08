#!/usr/bin/env python3
"""Build services / portfolio / contact from the shared chrome in index.html."""
import re, pathlib

ROOT = pathlib.Path(__file__).parent
INDEX = (ROOT / "index.html").read_text(encoding="utf-8")

# ---------------------------------------------------------------- head
HEAD = """<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">
    <title>{title}</title>
    <meta name="description" content="{desc}" />
    <meta name="author" content="Dhanalakshmi K" />
    <meta name="robots" content="index, follow" />
    <meta property="og:title" content="{title}" />
    <meta property="og:description" content="{desc}" />
    <meta property="og:type" content="website" />
    <meta property="og:image" content="assets/images/og.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="theme-color" content="#fab702" />

    <link rel="icon" type="image/png" href="assets/images/index.png">
    <link rel="stylesheet" href="assets/css/webfonts.css">
    <link rel="stylesheet" href="assets/css/bootstrap.min.css">
    <link rel="stylesheet" href="assets/css/plugins.min.css">
    <link rel="stylesheet" href="assets/css/style.css">
    <link rel="stylesheet" href="assets/css/color.css">
    <link rel="stylesheet" href="assets/css/site.css">
    <link rel="stylesheet" href="assets/css/floating-wpp.min.css">
    <link rel="stylesheet" href="assets/css/responsive.css">
    <link rel="stylesheet" href="assets/css/swiper.min.css">
    <link rel="stylesheet" href="assets/css/revolution/settings.css">
    <link rel="stylesheet" href="assets/css/revolution/navigation.css">
</head>

<body itemscope>

    <main>
"""

# ---------------------------------------------------------------- chrome
_chrome_top = INDEX.split("<main>", 1)[1]
_chrome_top = _chrome_top.split("<section>", 1)[0]
CHROME_TOP = _chrome_top

CHROME_BOTTOM = "<footer>" + INDEX.split("<footer>", 1)[1]

# deactivate the home link, then activate whichever page we render
CHROME_TOP = CHROME_TOP.replace('<li class="active">\n                                        <a href="index.html"',
                                '<li>\n                                        <a href="index.html"')


def chrome_top(active: str) -> str:
    out = CHROME_TOP
    return out.replace(f'<li>\n                                        <a href="{active}"',
                       f'<li class="active">\n                                        <a href="{active}"')


def page(title: str, desc: str, active: str, content: str) -> str:
    return HEAD.format(title=title, desc=desc) + chrome_top(active) + content + CHROME_BOTTOM


def write(name: str, html: str):
    (ROOT / name).write_text(html, encoding="utf-8")
    print(f"wrote {name}  ({len(html)/1024:.1f} KB)")


# ---------------------------------------------------------------- services
SERVICES = [
    ("Website Design", "services-web-design.jpg",
     "Layouts that come from your content instead of a template. I start with the "
     "structure, the words and the one action each page needs to support, then design "
     "in the browser so what you approve is what actually ships."),
    ("Front-End Development", "services-web-development.jpg",
     "Hand-written HTML, CSS and JavaScript: no framework to babysit, no build step to "
     "break. Semantic markup, a small CSS layer and just enough JavaScript to make the "
     "interactive parts work on the devices people actually use."),
    ("Landing Pages", "services-custom-designs.jpg",
     "One page with one job. Fast to load, readable on a phone and pointed at a single "
     "action — a booking, a call or a form. Copy, layout and load time are treated as "
     "one problem rather than three."),
    ("Full-Stack Apps", "services-product-design.jpg",
     "Coursework and side projects that go past the front end. AutoCarePro, my vehicle "
     "service portal, runs on ASP.NET and C# with a SQL database and separate customer, "
     "staff and admin views."),
    ("Design Systems", "services-graphic-design.jpg",
     "A type scale, spacing steps, colour tokens and reusable components, written down "
     "once so the tenth page costs a fraction of the first. Everything on this site is "
     "built from a handful of those decisions."),
    ("Responsive Design", "services-responsive-design.jpg",
     "One codebase from a 320 px phone up to a wide desktop. Flexible grids, fluid type "
     "and layouts that hold their shape at the sizes in between, not just at the two "
     "breakpoints in the mockup."),
    ("Accessibility", "services-illustration.jpg",
     "Readable contrast, visible focus rings, a sensible tab order and labels a screen "
     "reader can follow. Accessibility is a constraint on the design, not a checklist "
     "bolted on at the end."),
    ("Performance", "services-e-commerce.jpg",
     "Compressed images, no stray libraries, no blocking fonts and a budget for every "
     "kilobyte. The page should arrive before anyone has time to wonder whether it is "
     "coming."),
    ("Ongoing Support", "services-support.jpg",
     "Handover comes with short documentation so you can update the parts you own. I "
     "stay reachable after launch for fixes, small changes and the questions that only "
     "turn up once real traffic arrives."),
]

services_html = """
        <section>
            <div class="banner-space black-layer3 opc8">
                <div class="fixed-bg" style="background-image: url(assets/images/services-banner.jpg);"></div>
                <div class="container">
                    <div class="pg-tp-wrp text-center">
                        <div class="pg-tp-inr">
                            <h1 itemprop="headline">Services</h1>
                            <ol class="breadcrumb">
                                <li class="breadcrumb-item"><a href="index.html" title="" itemprop="url">Home</a></li>
                                <li class="breadcrumb-item active">Services</li>
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section class="services-cont-top">
            <div class="container">
                <div class="row">
                    <div class="col-lg-8 col-sm-8 col-xs-12 services-cont-sub">
                        <h2>
                            Clear, fast websites, built end to end
                        </h2>
                    </div>
                    <div class="col-lg-4 col-sm-4 col-xs-12 services-cont-sub-2">
                        <div class="flat-phone">
                            <div class="icon">
                                <i class="fa fa-phone"></i>
                            </div>
                            <div class="number-call">
                                <div class="text">
                                    Call Now:
                                </div>
                                <div class="number">
                                    +91 63693 72788
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section class="services-main">
            <div class="container">
                <div class="row">
"""

for title, img, body in SERVICES:
    services_html += f"""                    <div class="col-lg-4 col-sm-6 col-xs-12 services-sub">
                        <div class="services-img">
                            <img src="assets/images/{img}" alt="{title}">
                        </div>
                        <div class="services-cont">
                            <h3>
                                {title}
                            </h3>
                            <P>
                                {body}
                            </P>
                        </div>
                    </div>
"""

services_html += """                </div>
            </div>
        </section>

        <section>
            <div class="spacing gray-bg bottom-spac70 top-spac90">
                <div class="container">
                    <div class="purch-wrp text-center">
                        <div class="purch-inr">
                            <h2 itemprop="headline">Not sure which of these you need?</h2>
                            <p itemprop="description">Tell me what the site has to do and I will tell you what
                                it will take. No obligation, no jargon.</p>
                            <a class="theme-btn hrz theme-bf-bg" href="contact.html" title=""
                                itemprop="url">GET IN TOUCH</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
"""

write("services.html", page(
    "Services — Dhanalakshmi K, Freelance Web Designer &amp; Developer",
    "Website design, front-end development, landing pages, design systems, accessibility "
    "and performance — services from a freelance web designer and developer in Chennai.",
    "services.html", services_html))

# ---------------------------------------------------------------- portfolio
PROJECTS = {
    "websites": [
        ("FreshDrop", "dk-freshdrop.webp",
         "A grocery delivery landing page: product listings, scroll animation and a dark, "
         "responsive layout.", "https://github.com/hertinycloud"),
        ("Personal portfolio", "dk-socialcard.png",
         "The hand-written portfolio this page belongs to — HTML, CSS and vanilla "
         "JavaScript, no framework and no build step.", "index.html"),
    ],
    "apps": [
        ("AutoCarePro", "dk-autocarepro.webp",
         "A vehicle service portal with separate customer, staff and admin panels — "
         "service booking, OEM parts tracking and a responsive interface. ASP.NET, C#, SQL.",
         "https://github.com/hertinycloud"),
    ],
}

portfolio_html = """
        <section>
            <div class="banner-space black-layer3 opc8">
                <div class="fixed-bg" style="background-image: url(assets/images/portfolio-banner.jpg);"></div>
                <div class="container">
                    <div class="pg-tp-wrp text-center">
                        <div class="pg-tp-inr">
                            <h1 itemprop="headline">Portfolio</h1>
                            <ol class="breadcrumb">
                                <li class="breadcrumb-item"><a href="index.html" title="" itemprop="url">Home</a></li>
                                <li class="breadcrumb-item active">Portfolio</li>
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section class="portfolio-new">
            <div class="container">
                <div class="row">
                    <div class="col-sm-12 col-lg-12 text-center">
                        <ul class="nav nav-tabs nav-justified list-inline">
                            <li><a data-toggle="tab" href="#websites">Website</a></li>
                            <li><a data-toggle="tab" href="#apps">Apps</a></li>
                        </ul>
                    </div>

                    <div class="clearfix"></div>

                    <div class="tab-content">
"""

for tab, items in PROJECTS.items():
    active = " in active" if tab == "websites" else ""
    portfolio_html += f"""                        <div id="{tab}" class="tab-pane fade{active}">
                            <div class="row">
"""
    for name, img, desc, link in items:
        external = ' target="_blank" rel="noopener"' if link.startswith("http") else ""
        portfolio_html += f"""                                <div class="col-sm-6 col-md-4 col-lg-4 fltr-itm">
                                    <a href="{link}"{external}>
                                        <div class="prtfl-bx2 brd-rd3">
                                            <img src="assets/images/{img}" alt="{name}" itemprop="image">
                                            <div class="prtfl-inf2">
                                                <h4 itemprop="headline">{name}</h4>
                                            </div>
                                        </div>
                                    </a>
                                    <p class="prtfl-cap"><strong>{name}</strong>{desc}</p>
                                </div>
"""
    portfolio_html += """                            </div>
                        </div>
"""

portfolio_html += """                    </div>
                </div>
            </div>
        </section>

        <section>
            <div class="spacing gray-bg bottom-spac70 top-spac90">
                <div class="container">
                    <div class="purch-wrp text-center">
                        <div class="purch-inr">
                            <h2 itemprop="headline">Want the longer version? <span class="theme-clr">Ask for a
                                    case study.</span></h2>
                            <p itemprop="description">There is a write-up behind each of these — the brief, what
                                changed and why. Happy to send it over.</p>
                            <a class="theme-btn hrz theme-bf-bg" href="contact.html" title=""
                                itemprop="url">REQUEST A CASE STUDY</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
"""

write("portfolio.html", page(
    "Portfolio — Dhanalakshmi K, Web Designer &amp; Developer",
    "Selected work: FreshDrop grocery landing page, AutoCarePro vehicle service portal "
    "and a hand-written personal portfolio. Web design and development from Chennai.",
    "portfolio.html", portfolio_html))

# ---------------------------------------------------------------- contact
contact_html = """
        <section>
            <div class="banner-space black-layer3 opc8">
                <div class="fixed-bg" style="background-image: url(assets/images/contact-banner.jpg);"></div>
                <div class="container">
                    <div class="pg-tp-wrp text-center">
                        <div class="pg-tp-inr">
                            <h1 itemprop="headline">Contact</h1>
                            <ol class="breadcrumb">
                                <li class="breadcrumb-item"><a href="index.html" title="" itemprop="url">Home</a></li>
                                <li class="breadcrumb-item active">Contact</li>
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section>
            <div class="spacing">
                <div class="container">
                    <div class="cnt-inf-wrp">
                        <div class="row">
                            <div class="col-md-4 col-sm-4 col-lg-4">
                                <div class="cnt-inf-bx text-center">
                                    <i class="fa fa-envelope brd-rd50"></i>
                                    <h4 itemprop="headline">Email</h4>
                                    <a href="mailto:dhanakkrishnan72@gmail.com"
                                        itemprop="url">dhanakkrishnan72@gmail.com</a>
                                </div>
                            </div>
                            <div class="col-md-4 col-sm-4 col-lg-4">
                                <div class="cnt-inf-bx text-center">
                                    <i class="fa fa-mobile brd-rd50"></i>
                                    <h4 itemprop="headline">Mobile</h4>
                                    <a href="tel:+916369372788">+91 63693 72788</a>
                                </div>
                            </div>
                            <div class="col-md-4 col-sm-4 col-lg-4">
                                <div class="cnt-inf-bx text-center">
                                    <i class="fa fa-map-marker brd-rd50"></i>
                                    <h4 itemprop="headline">Location</h4>
                                    <span>Chennai, India</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section>
            <div class="spacing">
                <div class="container">
                    <div class="row">
                        <div class="col-md-5 col-sm-12 col-lg-5">
                            <div class="sec-tl2">
                                <i>SAY HELLO</i>
                                <h2 itemprop="headline">Get In Touch</h2>
                            </div>
                            <p itemprop="description">I am happy to answer any question about a project, a
                                timeline or a budget. Tell me what the site has to do and I will reply with
                                what it will take.</p>
                            <ul class="ft-cnt-lst">
                                <li><strong>Email:</strong> <a href="mailto:dhanakkrishnan72@gmail.com"
                                        itemprop="url">dhanakkrishnan72@gmail.com</a></li>
                                <li><strong>Mobile:</strong> <a href="tel:+916369372788">+91 63693 72788</a></li>
                                <li><strong>Based in:</strong> Chennai, India</li>
                                <li><strong>Status:</strong> Open to freelance &amp; internships</li>
                            </ul>
                            <div class="scl-lnks">
                                <a class="brd-rd50" href="https://www.linkedin.com/in/dhanalakshmi-k-aba8553a9/"
                                    title="LinkedIn" itemprop="url" target="_blank" rel="noopener"><i
                                        class="fa fa-linkedin"></i></a>
                                <a class="brd-rd50" href="https://github.com/hertinycloud" title="GitHub"
                                    itemprop="url" target="_blank" rel="noopener"><i class="fa fa-github"></i></a>
                            </div>
                        </div>
                        <div class="col-md-7 col-sm-12 col-lg-7">
                            <div class="cnt-frm-wrp">
                                <form action="https://formsubmit.co/dhanakkrishnan72@gmail.com" method="POST">
                                    <div class="row">
                                        <div class="col-md-6 col-sm-6 col-lg-6">
                                            <input type="text" name="name" placeholder="Your Name" required>
                                        </div>
                                        <div class="col-md-6 col-sm-6 col-lg-6">
                                            <input type="email" name="email" placeholder="Your Email" required>
                                        </div>
                                        <div class="col-md-12 col-sm-12 col-lg-12">
                                            <input type="text" name="subject" placeholder="Subject">
                                        </div>
                                        <div class="col-md-12 col-sm-12 col-lg-12">
                                            <textarea name="message" placeholder="Tell me about the project"
                                                required></textarea>
                                        </div>
                                        <div class="col-md-12 col-sm-12 col-lg-12">
                                            <button type="submit">SUBMIT NOW</button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
"""

write("contact.html", page(
    "Contact — Dhanalakshmi K, Freelance Web Designer in Chennai",
    "Get in touch about a website, a landing page or a front-end build. Email "
    "dhanakkrishnan72@gmail.com or call +91 63693 72788. Based in Chennai, India.",
    "contact.html", contact_html))
