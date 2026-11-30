const header = document.querySelector('.site-header');
const toggle = document.querySelector('.menu-toggle');
const toggleText = document.querySelector('.menu-toggle__text');
const nav = document.getElementById('nav');

if (header && toggle && nav) {
    const setOpen = (open) => {
        toggle.setAttribute('aria-expanded', String(open));
        toggleText.textContent = open ? 'Close' : 'Menu';
        header.classList.toggle('is-open', open);
    };

    toggle.addEventListener('click', () => {
        setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', (event) => {
        if (event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
            setOpen(false);
            toggle.focus();
        }
    });

    const desktop = window.matchMedia('(min-width: 721px)');
    desktop.addEventListener('change', (event) => {
        if (event.matches) setOpen(false);
    });
}

const printButton = document.querySelector('.print-button');
if (printButton) {
    printButton.addEventListener('click', () => window.print());
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const reveals = document.querySelectorAll('.reveal');

if (!reduceMotion && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
        });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });

    reveals.forEach((element) => revealObserver.observe(element));

    window.setTimeout(() => {
        reveals.forEach((element) => {
            if (element.classList.contains('is-visible')) return;
            const rect = element.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                element.classList.add('is-visible');
            }
        });
    }, 1200);
} else {
    reveals.forEach((element) => element.classList.add('is-visible'));
}

const navLinks = Array.from(document.querySelectorAll('.nav a[href^="#"]'));
const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const current = '#' + entry.target.id;

            navLinks.forEach((link) => {
                if (link.getAttribute('href') === current) {
                    link.setAttribute('aria-current', 'page');
                } else {
                    link.removeAttribute('aria-current');
                }
            });
        });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach((section) => spy.observe(section));
}
