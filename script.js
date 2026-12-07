(() => {
    /* ---------- Menu ---------- */

    const menu = document.getElementById('menu');
    const openButton = document.querySelector('[data-menu-open]');
    const closeButton = document.querySelector('[data-menu-close]');

    if (menu && openButton) {
        const openMenu = () => {
            if (menu.open) return;
            menu.showModal();
            document.body.classList.add('menu-open');
            openButton.setAttribute('aria-expanded', 'true');
            closeButton?.focus({ preventScroll: true });
        };

        const closeMenu = () => {
            if (menu.open) menu.close();
        };

        openButton.addEventListener('click', openMenu);
        closeButton?.addEventListener('click', closeMenu);

        menu.addEventListener('close', () => {
            document.body.classList.remove('menu-open');
            openButton.setAttribute('aria-expanded', 'false');
            openButton.focus({ preventScroll: true });
        });

        menu.addEventListener('click', (event) => {
            if (event.target === menu) closeMenu();
        });

        menu.addEventListener('keydown', (event) => {
            if (event.key !== 'Tab') return;

            const focusable = Array.from(menu.querySelectorAll('a[href], button:not([disabled])'))
                .filter((element) => element.getClientRects().length > 0);

            if (!focusable.length) return;

            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        });

        menu.querySelectorAll('[data-menu-link]').forEach((link) => {
            link.addEventListener('click', closeMenu);
        });

        const desktop = window.matchMedia('(min-width: 901px)');
        desktop.addEventListener('change', (event) => {
            if (event.matches) closeMenu();
        });
    }

    /* ---------- Current section ---------- */

    const sectionLinks = Array.from(document.querySelectorAll('[data-section-link]'));
    const sections = [];

    sectionLinks.forEach((link) => {
        const target = document.querySelector(link.getAttribute('href'));
        if (target && !sections.includes(target)) sections.push(target);
    });

    if (sections.length) {
        let queued = false;

        const updateCurrent = () => {
            const header = document.querySelector('.site-header');
            const offset = (header?.offsetHeight ?? 0) + 120;
            const position = window.scrollY + offset;
            let current = null;

            sections.forEach((section) => {
                if (section.getBoundingClientRect().top + window.scrollY <= position) {
                    current = section;
                }
            });

            if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
                current = sections[sections.length - 1];
            }

            sectionLinks.forEach((link) => {
                const isCurrent = current !== null && link.getAttribute('href') === `#${current.id}`;
                if (isCurrent) {
                    link.setAttribute('aria-current', 'location');
                } else {
                    link.removeAttribute('aria-current');
                }
            });
        };

        const onScroll = () => {
            if (queued) return;
            queued = true;
            window.requestAnimationFrame(() => {
                updateCurrent();
                queued = false;
            });
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        window.addEventListener('load', updateCurrent);
        updateCurrent();
    }

    /* ---------- Print ---------- */

    document.querySelectorAll('[data-print]').forEach((button) => {
        button.addEventListener('click', () => window.print());
    });
})();
