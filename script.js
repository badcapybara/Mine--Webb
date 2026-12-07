(() => {
    const $ = (selector, scope = document) => scope.querySelector(selector);
    const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- Mobile menu ---------- */

    const menu = $('#menu');
    const openButton = $('[data-menu-open]');
    const closeButton = $('[data-menu-close]');

    const openMenu = () => {
        if (!menu || menu.open) return;
        menu.showModal();
        document.body.classList.add('menu-open');
        openButton?.setAttribute('aria-expanded', 'true');
    };

    const closeMenu = () => {
        if (!menu?.open) return;
        menu.close();
    };

    if (menu) {
        openButton?.addEventListener('click', openMenu);
        closeButton?.addEventListener('click', closeMenu);

        menu.addEventListener('close', () => {
            document.body.classList.remove('menu-open');
            openButton?.setAttribute('aria-expanded', 'false');
            openButton?.focus({ preventScroll: true });
        });

        $$('[data-menu-link]', menu).forEach((link) => {
            link.addEventListener('click', closeMenu);
        });

        window.matchMedia('(min-width: 901px)').addEventListener('change', (event) => {
            if (event.matches) closeMenu();
        });
    }

    /* ---------- Reveal on scroll ---------- */

    const revealables = $$('[data-reveal]');

    if (reduceMotion || !('IntersectionObserver' in window)) {
        revealables.forEach((element) => element.classList.add('is-in'));
    } else {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-in');
                revealObserver.unobserve(entry.target);
            });
        }, { rootMargin: '0px 0px -6% 0px', threshold: 0.1 });

        revealables.forEach((element) => revealObserver.observe(element));
    }

    /* ---------- Section spy ---------- */

    const sectionLinks = $$('[data-section-link]');

    if (sectionLinks.length && 'IntersectionObserver' in window) {
        const linksBySection = new Map();

        sectionLinks.forEach((link) => {
            const target = $(link.getAttribute('href'));
            if (target) linksBySection.set(target, link);
        });

        if (linksBySection.size) {
            const spy = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    sectionLinks.forEach((link) => link.removeAttribute('aria-current'));
                    linksBySection.get(entry.target)?.setAttribute('aria-current', 'location');
                });
            }, { rootMargin: '-38% 0px -55% 0px', threshold: 0 });

            linksBySection.forEach((link, section) => spy.observe(section));
        }
    }

    /* ---------- Copy email ---------- */

    const copyButton = $('[data-copy]');

    if (copyButton) {
        const label = $('[data-copy-label]', copyButton);
        const original = label?.textContent ?? 'Copy email';
        let resetTimer = 0;

        const copy = async (text) => {
            if (navigator.clipboard?.writeText) {
                try {
                    await navigator.clipboard.writeText(text);
                    return;
                } catch {
                    /* fall through to the legacy path */
                }
            }

            const field = document.createElement('textarea');
            field.value = text;
            field.setAttribute('readonly', '');
            field.style.position = 'fixed';
            field.style.opacity = '0';
            document.body.appendChild(field);
            field.select();

            const copied = document.execCommand('copy');
            field.remove();

            if (!copied) throw new Error('Copy failed');
        };

        copyButton.addEventListener('click', async () => {
            try {
                await copy(copyButton.dataset.copy);
                if (label) label.textContent = 'Copied';
                copyButton.classList.add('is-copied');
            } catch {
                if (label) label.textContent = 'Copy failed';
            }

            window.clearTimeout(resetTimer);
            resetTimer = window.setTimeout(() => {
                if (label) label.textContent = original;
                copyButton.classList.remove('is-copied');
            }, 1800);
        });
    }

    /* ---------- Print ---------- */

    $$('[data-print]').forEach((button) => {
        button.addEventListener('click', () => window.print());
    });
})();
