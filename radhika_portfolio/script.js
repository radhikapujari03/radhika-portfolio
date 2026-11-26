/* ==========================================================================
   RADHIKA PUJARI — TEA ROSE PORTFOLIO INTERACTIONS
   Theme Switcher · Typing Effect · Scroll Reveal · Counters · Mobile Nav
   ========================================================================== */

'use strict';

// 1. Theme Switcher (Default: Light Tea Rose, supports Dark Plum)
(function initTheme() {
    const html = document.documentElement;
    const btn = document.getElementById('theme-btn');
    const saved = localStorage.getItem('rp-tea-rose-theme') || 'light';
    html.setAttribute('data-theme', saved);

    if (!btn) return;
    btn.addEventListener('click', () => {
        const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        html.setAttribute('data-theme', next);
        localStorage.setItem('rp-tea-rose-theme', next);
    });
})();

// 2. Scroll Progress, Navbar State & Back-to-Top
(function initScrollUI() {
    const progress = document.getElementById('scroll-progress');
    const navbar   = document.getElementById('navbar');
    const btt      = document.getElementById('btt');
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('section[id]');

    function onScroll() {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (progress && max > 0) progress.style.width = `${(y / max) * 100}%`;
        if (navbar) navbar.classList.toggle('scrolled', y > 36);
        if (btt) btt.classList.toggle('show', y > 450);

        let active = '';
        sections.forEach(s => {
            if (y >= s.offsetTop - 160) active = s.id;
        });
        navItems.forEach(a => {
            a.classList.toggle('active', a.getAttribute('href') === `#${active}`);
        });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (btt) {
        btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }
})();

// 3. Typing Effect
(function initTyping() {
    const el = document.getElementById('typed');
    if (!el) return;

    const lines = [
        'Java, Spring Boot & MySQL',
        'React.js & Node.js Applications',
        'REST APIs & Database Systems',
        'AI & Analytics Solutions'
    ];

    let i = 0, j = 0, del = false;
    function tick() {
        const cur = lines[i];
        if (!del) {
            el.textContent = cur.slice(0, ++j);
            if (j === cur.length) {
                del = true;
                return setTimeout(tick, 1800);
            }
            setTimeout(tick, 60);
        } else {
            el.textContent = cur.slice(0, --j);
            if (j === 0) {
                del = false;
                i = (i + 1) % lines.length;
                return setTimeout(tick, 350);
            }
            setTimeout(tick, 32);
        }
    }
    setTimeout(tick, 500);
})();

// 4. Scroll Reveal & Stat Counters
(function initReveal() {
    const els = document.querySelectorAll('[data-reveal]');
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                const d = e.target.getAttribute('data-reveal-delay') || 0;
                e.target.style.transitionDelay = `${d}ms`;
                e.target.classList.add('revealed');
                obs.unobserve(e.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    els.forEach(el => obs.observe(el));

    const counters = document.querySelectorAll('[data-count]');
    const cObs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (!e.isIntersecting) return;
            const el = e.target;
            const target = parseFloat(el.getAttribute('data-count'));
            const dec = parseInt(el.getAttribute('data-decimal') || '0', 10);
            const suffix = el.getAttribute('data-suffix') || '';
            const start = performance.now();
            const dur = 1100;

            function step(now) {
                const t = Math.min((now - start) / dur, 1);
                const eased = 1 - Math.pow(1 - t, 3);
                el.textContent = (target * eased).toFixed(dec) + suffix;
                if (t < 1) requestAnimationFrame(step);
            }
            requestAnimationFrame(step);
            cObs.unobserve(el);
        });
    }, { threshold: 0.3 });
    counters.forEach(c => cObs.observe(c));
})();

// 5. Mobile Nav & Smooth Anchors
(function initNav() {
    const burger = document.getElementById('hamburger');
    const menu   = document.getElementById('nav-menu');
    if (burger && menu) {
        burger.addEventListener('click', () => {
            const open = menu.classList.toggle('open');
            burger.classList.toggle('open', open);
        });
        menu.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => {
                menu.classList.remove('open');
                burger.classList.remove('open');
            });
        });
        document.addEventListener('click', e => {
            if (!burger.contains(e.target) && !menu.contains(e.target)) {
                menu.classList.remove('open');
                burger.classList.remove('open');
            }
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            const target = document.querySelector(a.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
})();
