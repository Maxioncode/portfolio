// --- Scroll Reveals ---
(function () {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const typewriterObserver = 'IntersectionObserver' in window
        ? new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    startTypewriter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.25 })
        : null;

    const startTypewriter = target => {
        const text = target.dataset.typewriter;
        const output = target.querySelector('.typewriter__output');

        if (reducedMotion) {
            output.textContent = text;
            return;
        }

        const speed = Number(target.dataset.typewriterSpeed) || 38;
        const pause = Number(target.dataset.typewriterPause) || 1500;
        let index = 0;
        let deleting = false;
        const animateText = () => {
            if (deleting) {
                index -= 1;
                output.textContent = text.slice(0, index);
                if (index === 0) {
                    deleting = false;
                    window.setTimeout(animateText, 500);
                } else {
                    window.setTimeout(animateText, Math.max(20, speed * 0.55));
                }
                return;
            }

            const character = text[index];
            output.textContent = text.slice(0, index + 1);
            index += 1;
            if (index === text.length) {
                deleting = true;
                window.setTimeout(animateText, pause);
                return;
            }

            window.setTimeout(animateText, speed + (/[.!?]/.test(character) ? 220 : 0));
        };

        animateText();
    };

    document.querySelectorAll('[data-typewriter]').forEach(target => {
        if (reducedMotion || !typewriterObserver) {
            startTypewriter(target);
        } else {
            typewriterObserver.observe(target);
        }
    });

    const revealObserver = 'IntersectionObserver' in window
        ? new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -48px 0px' })
        : null;

    const observeRevealTargets = () => {
        const revealGroups = [
            document.querySelectorAll('main > section > div.max-w-6xl > * > *'),
            document.querySelectorAll('#experience .relative.border-l > .relative'),
            document.querySelectorAll('#experience .grid > div')
        ];

        revealGroups.forEach(group => {
            group.forEach(target => {
                if (reducedMotion) {
                    target.classList.add('is-visible');
                    return;
                }

                if (!revealObserver || target.classList.contains('js-reveal')) return;

                const siblingIndex = Array.from(target.parentElement.children).indexOf(target);
                target.style.setProperty('--reveal-delay', `${Math.min(siblingIndex * 80, 320)}ms`);
                target.classList.add('js-reveal');
                revealObserver.observe(target);
            });
        });
    };

    observeRevealTargets();

    const projectGrid = document.getElementById('projects-grid');
    if (projectGrid) {
        const gridObserver = new MutationObserver(() => observeRevealTargets());
        gridObserver.observe(projectGrid, { childList: true });
    }
})();
