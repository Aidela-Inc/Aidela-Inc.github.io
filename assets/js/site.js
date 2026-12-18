(() => {
    const header = document.querySelector('.site-header');
    const toggle = document.querySelector('.nav-toggle');
    const nav = document.getElementById('site-nav');
    const toggleLabel = toggle.querySelector('.sr-only');

    const setOpen = (open) => {
        const label = open ? 'Close menu' : 'Open menu';
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('title', label);
        toggleLabel.textContent = label;
        nav.classList.toggle('is-open', open);
    };

    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));

    nav.addEventListener('click', (event) => {
        if (event.target.closest('a')) {
            setOpen(false);
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && nav.classList.contains('is-open')) {
            setOpen(false);
            toggle.focus();
        }
    });

    window.matchMedia('(min-width: 901px)').addEventListener('change', (event) => {
        if (event.matches) {
            setOpen(false);
        }
    });

    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});

    const year = document.querySelector('[data-year]');
    if (year) {
        year.textContent = String(new Date().getFullYear());
    }

    const reveals = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
        reveals.forEach((el) => el.classList.add('is-visible'));
        return;
    }

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {rootMargin: '0px 0px -8% 0px'});
    reveals.forEach((el) => revealObserver.observe(el));

    const links = [...nav.querySelectorAll('ul a[href^="#"]')];
    const sections = [document.querySelector('.hero'), ...links.map((link) => document.querySelector(link.getAttribute('href')))]
        .filter(Boolean);

    const spy = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                links.forEach((link) => {
                    if (link.getAttribute('href') === `#${entry.target.id}`) {
                        link.setAttribute('aria-current', 'true');
                    } else {
                        link.removeAttribute('aria-current');
                    }
                });
            }
        });
    }, {rootMargin: '-45% 0px -50% 0px'});
    sections.forEach((section) => spy.observe(section));
})();
