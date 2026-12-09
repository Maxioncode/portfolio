// --- 4. Case Study Modal Logic ---
        const modal = document.getElementById('case-study-modal');
        const closeModalBtn = document.getElementById('close-modal-btn');

        function openCaseStudy(projectId) {
            const project = projectsData.find(p => p.id === projectId);
            if (!project) return;

            document.getElementById('modal-category').textContent = project.categoryLabel;
            document.getElementById('modal-year').textContent = project.year;
            document.getElementById('modal-title').textContent = project.title;
            document.getElementById('modal-subtitle').textContent = project.subtitle;
            document.getElementById('modal-diagram').innerHTML = project.image
                ? `<div class="h-64 overflow-hidden rounded-lg sm:h-80"><img src="${project.image}" alt="${project.imageAlt}" class="h-full w-full object-cover"></div>`
                : getWireframeSVG(project.wireframeType);
            document.getElementById('modal-problem').textContent = project.problem;
            document.getElementById('modal-solution').textContent = project.solution;

            document.getElementById('modal-features').innerHTML = project.features.map(feat => `
                <li class="flex items-start gap-2.5">
                    <span class="mt-1.5 w-1.5 h-1.5 rounded-full bg-zinc-900 dark:bg-zinc-100 shrink-0"></span>
                    <span>${feat}</span>
                </li>
            `).join('');

            document.getElementById('modal-stack').innerHTML = project.stack.map(tech => `
                <span class="px-2.5 py-1 rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 font-mono text-xs text-zinc-700 dark:text-zinc-300">
                    ${tech}
                </span>
            `).join('');

            document.getElementById('modal-repo-link').href = project.repoUrl;

            modal.classList.remove('hidden');
            modal.classList.add('flex');
            document.body.style.overflow = 'hidden';
            lucide.createIcons();
        }

        function closeCaseStudy() {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            document.body.style.overflow = '';
        }

        closeModalBtn.addEventListener('click', closeCaseStudy);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeCaseStudy();
        });

        // --- CV Modal Logic ---
        const cvModal = document.getElementById('cv-modal');
        const closeCvBtn = document.getElementById('close-cv-btn');

        function openCvModal() {
            cvModal.classList.remove('hidden');
            cvModal.classList.add('flex');
            document.body.style.overflow = 'hidden';
            lucide.createIcons();
        }

        function closeCvModal() {
            cvModal.classList.add('hidden');
            cvModal.classList.remove('flex');
            document.body.style.overflow = '';
        }

        closeCvBtn.addEventListener('click', closeCvModal);
        cvModal.addEventListener('click', (e) => {
            if (e.target === cvModal) closeCvModal();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                if (!modal.classList.contains('hidden')) closeCaseStudy();
                if (!cvModal.classList.contains('hidden')) closeCvModal();
            }
        });
