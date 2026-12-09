// --- 6. Dark / Light Mode Toggle ---
        const themeToggleBtn = document.getElementById('theme-toggle');
        const htmlEl = document.documentElement;
        const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');

        function applyTheme(isDark) {
            htmlEl.classList.toggle('dark', isDark);
            htmlEl.style.colorScheme = isDark ? 'dark' : 'light';
            if (themeToggleBtn) {
                themeToggleBtn.setAttribute('aria-pressed', String(isDark));
                themeToggleBtn.setAttribute('aria-label', isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
                themeToggleBtn.title = isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode';
            }
        }

        if (themeToggleBtn) {
            applyTheme(htmlEl.classList.contains('dark'));
            themeToggleBtn.addEventListener('click', () => {
                const isDark = !htmlEl.classList.contains('dark');
                applyTheme(isDark);
                try {
                    localStorage.setItem('portfolio-theme', isDark ? 'dark' : 'light');
                } catch (error) {}
            });
        }

        systemTheme.addEventListener?.('change', event => {
            let savedTheme = null;
            try {
                savedTheme = localStorage.getItem('portfolio-theme');
            } catch (error) {}
            if (!savedTheme) applyTheme(event.matches);
        });

        // --- 7. Mobile Navigation Drawer ---
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });

        mobileNavLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });
