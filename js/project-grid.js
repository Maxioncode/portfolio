// --- 3. Render Projects Grid ---
        const projectsGrid = document.getElementById('projects-grid');
        const filterButtons = document.querySelectorAll('.filter-btn');

        function renderProjects(filter = 'all') {
            if (filter === 'ui') {
                projectsGrid.innerHTML = getUiuxProjectCards();
                if (window.lucide) window.lucide.createIcons();
                return;
            }

            const filtered = filter === 'all'
                ? projectsData
                : projectsData.filter(p => p.category === filter);

            projectsGrid.innerHTML = filtered.map(project => project.placeholder ? `
                <article class="min-h-72 flex flex-col items-center justify-center text-center rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700 bg-white/40 dark:bg-zinc-900/30 p-8">
                    <span class="px-2.5 py-1 rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 font-mono text-[11px] text-zinc-500">
                        ${project.categoryLabel}
                    </span>
                    <h3 class="mt-5 text-xl font-semibold text-zinc-950 dark:text-zinc-50">${project.title}</h3>
                    <p class="mt-2 max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">${project.summary}</p>
                    <span class="mt-5 font-mono text-xs text-zinc-400">${project.year}</span>
                </article>
            ` : `
                <article class="group flex flex-col justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 hover:border-zinc-400 dark:hover:border-zinc-600 transition-all duration-300 overflow-hidden shadow-2xs hover:shadow-md">
                    <div>
                        <!-- Wireframe Architectural Preview -->
                        <div class="relative border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/80 dark:bg-zinc-950/60 p-4 overflow-hidden">
                            <div class="flex items-center justify-between mb-1">
                                <span class="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400">
                                    ${project.categoryLabel}
                                </span>
                                ${project.status
                                    ? `<span class="rounded-full border border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 px-2.5 py-1 font-mono text-[10px] text-zinc-600 dark:text-zinc-300">${project.status}</span>`
                                    : `<span class="font-mono text-[11px] text-zinc-400">${project.year}</span>`}
                            </div>
                            <div class="group-hover:scale-[1.02] transition-transform duration-300">
                                    ${project.image
                                        ? `<img src="${project.image}" alt="${project.imageAlt}" class="h-36 w-full object-cover">`
                                        : getWireframeSVG(project.wireframeType)}
                                </div>
                        </div>

                        <!-- Card Content -->
                        <div class="p-6 space-y-3">
                            <h3 class="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 group-hover:text-zinc-700 dark:group-hover:text-zinc-200 transition-colors">
                                ${project.title}
                            </h3>
                            <p class="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                ${project.summary}
                            </p>
                        </div>
                    </div>

                    <!-- Footer: Tech Stack Pills & Case Study Trigger -->
                    <div class="px-6 pb-6 pt-2 space-y-4">
                        <div class="flex flex-wrap gap-1.5">
                            ${project.stack.slice(0, 4).map(tech => `
                                <span class="px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800/80 font-mono text-[11px] text-zinc-700 dark:text-zinc-300">
                                    ${tech}
                                </span>
                            `).join('')}
                        </div>

                        ${project.category === 'academic'
                            ? (project.repositoryUrl
                                ? `<a href="${project.repositoryUrl}" target="_blank" rel="noopener noreferrer" aria-label="View source code for ${project.title}" class="inline-flex w-full items-center justify-between rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 px-4 py-2.5 text-xs font-mono font-medium text-zinc-800 dark:text-zinc-200 transition-all hover:border-zinc-900 hover:bg-zinc-900 hover:text-zinc-50 dark:hover:border-zinc-100 dark:hover:bg-zinc-100 dark:hover:text-zinc-950">
                                    <span>View Source Code</span>
                                    <i data-lucide="external-link" class="h-3.5 w-3.5"></i>
                                </a>`
                                : '')
                            : `<button onclick="openCaseStudy('${project.id}')" class="w-full py-2.5 px-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 hover:bg-zinc-900 hover:text-zinc-50 hover:border-zinc-900 dark:hover:bg-zinc-100 dark:hover:text-zinc-950 dark:hover:border-zinc-100 text-xs font-mono font-medium text-zinc-800 dark:text-zinc-200 flex items-center justify-between transition-all">
                                <span>Inspect Case Study</span>
                                <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
                            </button>`}
                    </div>
                </article>
            `).join('');
            if (filter === 'all') {
                projectsGrid.innerHTML = projectsGrid.innerHTML + getUiuxProjectCards();
            }

            // Re-initialize Lucide icons for newly injected DOM nodes
            lucide.createIcons();
        }

        // Category Filter Event Listeners
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                filterButtons.forEach(b => {
                    b.classList.remove('active', 'bg-white', 'dark:bg-zinc-800', 'text-zinc-950', 'dark:text-zinc-50', 'shadow-xs');
                    b.classList.add('text-zinc-600', 'dark:text-zinc-400');
                });
                btn.classList.add('active', 'bg-white', 'dark:bg-zinc-800', 'text-zinc-950', 'dark:text-zinc-50', 'shadow-xs');
                btn.classList.remove('text-zinc-600', 'dark:text-zinc-400');

                renderProjects(btn.dataset.filter);
            });
        });
