(() => {
    const $ = (selector, scope = document) => scope.querySelector(selector);
    const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- Local time (Chennai) ---------- */

    const clocks = $$('[data-clock]');

    if (clocks.length) {
        const time = new Intl.DateTimeFormat('en-GB', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        });

        const setTime = () => {
            const value = time.format(new Date());
            clocks.forEach((clock) => {
                clock.textContent = value;
            });
        };

        setTime();
        window.setInterval(setTime, 15000);
    }

    /* ---------- Menu ---------- */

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

        window.matchMedia('(min-width: 921px)').addEventListener('change', (event) => {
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
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

        revealables.forEach((element) => revealObserver.observe(element));
    }

    /* ---------- Scroll progress ---------- */

    const progress = $('[data-scroll-progress]');

    if (progress) {
        let ticking = false;

        const updateProgress = () => {
            const scrollable = document.documentElement.scrollHeight - window.innerHeight;
            const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
            progress.style.transform = `scaleX(${ratio})`;
            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (ticking) return;
            ticking = true;
            window.requestAnimationFrame(updateProgress);
        }, { passive: true });

        updateProgress();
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
            }, { rootMargin: '-42% 0px -50% 0px', threshold: 0 });

            linksBySection.forEach((link, section) => spy.observe(section));
        }
    }

    /* ---------- Floating work preview ---------- */

    const peek = $('[data-peek]');

    if (peek && window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 801px)').matches) {
        const items = $$('[data-peek-item]', peek);
        const projects = $$('.project[data-project]');

        let active = false;
        let frame = 0;
        let targetX = 0;
        let targetY = 0;
        let currentX = 0;
        let currentY = 0;

        const draw = () => {
            currentX += (targetX - currentX) * 0.16;
            currentY += (targetY - currentY) * 0.16;

            const width = peek.offsetWidth;
            const height = peek.offsetHeight;
            const x = Math.min(Math.max(currentX, 16), window.innerWidth - width - 16);
            const y = Math.min(Math.max(currentY, 16), window.innerHeight - height - 16);

            peek.style.transform = `translate3d(${x}px, ${y}px, 0)`;

            if (active) frame = window.requestAnimationFrame(draw);
        };

        const show = (key, x, y) => {
            items.forEach((item) => {
                item.classList.toggle('is-active', item.dataset.peekItem === key);
            });

            targetX = x + 28;
            targetY = y - 32;
            if (!active) {
                currentX = targetX;
                currentY = targetY;
                active = true;
                peek.classList.add('is-visible');
                frame = window.requestAnimationFrame(draw);
            }
        };

        const hide = () => {
            active = false;
            peek.classList.remove('is-visible');
            if (frame) {
                window.cancelAnimationFrame(frame);
                frame = 0;
            }
        };

        projects.forEach((project) => {
            project.addEventListener('pointerenter', (event) => {
                if (event.pointerType === 'touch') return;
                show(project.dataset.project, event.clientX, event.clientY);
            });

            project.addEventListener('pointermove', (event) => {
                if (event.pointerType === 'touch') return;
                targetX = event.clientX + 28;
                targetY = event.clientY - 32;
            });

            project.addEventListener('pointerleave', hide);
        });

        window.addEventListener('scroll', hide, { passive: true });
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
