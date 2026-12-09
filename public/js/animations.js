// --- Hero Typewriter & Scroll Reveals ---
(function () {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const headline = document.getElementById('hero-typewriter');
    const cursor = document.getElementById('hero-cursor');
    const text = 'Building structured web systems & clean interfaces.';

    if (headline) {
        if (reducedMotion) {
            headline.textContent = text;
            if (cursor) cursor.style.display = 'none';
        } else {
            let index = 0;
            let deleting = false;

            const runTypewriter = () => {
                headline.textContent = text.slice(0, index);

                if (!deleting && index < text.length) {
                    index += 1;
                    window.setTimeout(runTypewriter, index < 24 ? 48 : 34);
                    return;
                }

                if (!deleting) {
                    deleting = true;
                    window.setTimeout(runTypewriter, 1800);
                    return;
                }

                if (index > 0) {
                    index -= 1;
                    window.setTimeout(runTypewriter, 18);
                    return;
                }

                deleting = false;
                window.setTimeout(runTypewriter, 650);
            };

            runTypewriter();
        }
    }

    const revealObserver = 'IntersectionObserver' in window
        ? new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px' })
        : null;

    const observeRevealTargets = () => {
        document.querySelectorAll('main > section, #projects-grid article').forEach(target => {
            if (reducedMotion) {
                target.classList.add('is-visible');
            } else {
                target.classList.add('js-reveal');
                if (revealObserver) revealObserver.observe(target);
            }
        });
    };

    observeRevealTargets();

    const projectGrid = document.getElementById('projects-grid');
    if (projectGrid) {
        const gridObserver = new MutationObserver(() => observeRevealTargets());
        gridObserver.observe(projectGrid, { childList: true });
    }
})();
