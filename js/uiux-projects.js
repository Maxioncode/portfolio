// --- UI/UX Design Portfolio ---
const uiuxProjects = [
    {
        title: 'SKT T1 – Team Website Design',
        category: 'Website UI Design',
        projectType: 'Academic Mini Project',
        tool: 'Figma',
        description: 'A mini school project focused on designing a website inspired by SKT T1, a well-known esports organization.',
        focus: ['Esports visual identity', 'Team and player presentation', 'Navigation and hierarchy'],
        prototypeUrl: 'https://www.figma.com/proto/i5oTuyzCSOE1mNfsfoGHt0/T1-Team--Pre-lim-?node-id=0-1&t=kr8987tbGhS1TTtO-1',
        image: 'public/images/uiux/skt-t1.png',
        imageAlt: 'SKT T1 esports website UI design'
    },
    {
        title: 'One Piece – Website Design',
        category: 'Website UI Design',
        projectType: 'Academic Design Exercise',
        tool: 'Figma',
        description: 'A website design inspired by the One Piece anime franchise, combining recognizable visual themes with an organized web layout.',
        focus: ['Anime-inspired presentation', 'Character and content organization', 'Typography and consistency'],
        prototypeUrl: 'https://www.figma.com/proto/td7PYY0IBRfVt8qDqBEAl4/Quiz-3--Web-Designing-?node-id=318-4&t=kr8987tbGhS1TTtO-1',
        image: 'public/images/uiux/one-piece.png',
        imageAlt: 'One Piece anime-inspired website UI design'
    },
    {
        title: 'Ficto – Pinterest Redesign',
        category: 'UI Redesign',
        projectType: 'Academic Design Exercise',
        tool: 'Figma',
        description: 'An independent concept inspired by Pinterest, exploring a refreshed grid-based experience for discovering and organizing creative ideas.',
        focus: ['Visual redesign', 'Grid-based content', 'Spacing and hierarchy'],
        prototypeUrl: 'https://www.figma.com/proto/sBZLUVw4K0cZ9V0rXhU2F4/Ficto--Pinterest-?node-id=0-1&t=kr8987tbGhS1TTtO-1',
        image: 'public/images/uiux/ficto.png',
        imageAlt: 'Ficto independent Pinterest-inspired UI redesign'
    },
    {
        title: 'Smoothie Business – Company Landing Page',
        category: 'Landing Page Design',
        projectType: 'Academic Design Exercise',
        tool: 'Figma',
        description: 'A landing page concept for a smoothie business, focused on brand identity, product presentation, and clear calls to action.',
        focus: ['Business-oriented layout', 'Product presentation', 'Call-to-action placement'],
        prototypeUrl: 'https://www.figma.com/proto/dV9RRGzeefhd1SshgUcrX5/Quiz-2--Company-Website-?t=kr8987tbGhS1TTtO-1',
        image: 'public/images/uiux/smoothie-business.png',
        imageAlt: 'Smoothie business company landing page UI design'
    }
];

function getUiuxProjectCards() {
    return uiuxProjects.map(project => `
        <article class="group flex min-h-full flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-zinc-400 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-zinc-600">
            <div class="relative h-52 overflow-hidden border-b border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 sm:h-60">
                <img src="${project.image}" alt="${project.imageAlt}" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]">
                <span class="absolute left-4 top-4 rounded-md border border-white/40 bg-zinc-950/70 px-2.5 py-1 font-mono text-[10px] text-white backdrop-blur-sm">
                    Concept preview
                </span>
            </div>
            <div class="flex flex-1 flex-col p-6">
                <div class="flex flex-wrap items-center gap-2">
                    <span class="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-[11px] text-zinc-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400">${project.category}</span>
                    <span class="font-mono text-[11px] text-zinc-400">${project.projectType}</span>
                </div>
                <h3 class="mt-4 text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">${project.title}</h3>
                <p class="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">${project.description}</p>
                <div class="mt-4 flex flex-wrap gap-1.5">
                    ${project.focus.map(item => `<span class="rounded bg-zinc-100 px-2 py-1 font-mono text-[10px] text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">${item}</span>`).join('')}
                </div>
                <div class="mt-auto flex items-center justify-between gap-4 pt-6">
                    <span class="font-mono text-xs text-zinc-500">Tool: ${project.tool}</span>
                    <a href="${project.prototypeUrl}" target="_blank" rel="noopener noreferrer" aria-label="View prototype for ${project.title}"
                        class="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2.5 text-xs font-medium text-zinc-50 transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200">
                        <span>View Prototype</span>
                        <i data-lucide="external-link" class="h-3.5 w-3.5"></i>
                    </a>
                </div>
            </div>
        </article>
    `).join('');
}
