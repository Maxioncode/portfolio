// --- 1. Nasser Maxion's Portfolio Project Data ---
        const projectsData = [
            {
                id: 'commerspace',
                title: 'CommerSpace — Commercial Space, Tenant, and Event Management System',
                subtitle: 'Ongoing Academic Capstone Project • Full-Stack Laravel & PostgreSQL Platform',
                category: 'capstone',
                categoryLabel: 'Capstone & Enterprise',
                year: 'Ongoing Capstone',
                summary: 'CommerSpace is an integrated commercial space, tenant, and event management system designed to streamline commercial property operations, long-term occupancy records, and event coordination.',
                problem: 'Commercial property administrators needed a centralized, structured platform to manage stall/space allocations, tenant lease records, and public event applications without manual spreadsheet conflicts.',
                solution: 'Architected a full-stack Laravel MVC web application backed by a normalized PostgreSQL relational database, with structured module organization and source code version control via Git and GitHub.',
                image: 'public/images/capstone-enterprise/commerspace.png',
                imageAlt: 'CommerSpace commercial space management system',
                features: [
                    'Commercial Space & Stall Inventory module tracking unit availability, dimensions, and leasing status.',
                    'Tenant & Lease Agreement Management with structured occupant profiles and contract lifecycles.',
                    'Event Application & Scheduling workflow for commercial venue bookings and approvals.',
                    'Relational PostgreSQL database architecture with modular Laravel controllers and Git/GitHub version control.'
                ],
                stack: ['Laravel', 'PHP', 'JavaScript', 'PostgreSQL', 'Git & GitHub'],
                repoUrl: 'https://github.com/Maxioncode',
                wireframeType: 'architecture'
            },
            {
                id: 'ccsearch',
                title: 'CCSearch',
                subtitle: 'Academic Project',
                category: 'academic',
                categoryLabel: 'Academic Builds',
                year: 'Academic Project',
                summary: 'CCSearch is an academic project focused on developing a search-oriented application. It demonstrates the application of programming concepts, interface design, and information retrieval through a software development project. The project is currently not deployed and is available through its GitHub repository.',
                stack: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap'],
                image: 'public/images/academic-builds/ccsearch.png',
                imageAlt: 'CCSearch academic search application',
                status: 'Not Deployed',
                repositoryUrl: 'https://github.com/Maxioncode/CCSearch'
            }
        ];

        // --- 2. Generate Architectural SVG Mockups per Project ---
        function getWireframeSVG(type) {
            const commonClasses = "w-full h-36 text-zinc-400 dark:text-zinc-600";
            switch (type) {
                case 'architecture':
                    return `
                        <svg viewBox="0 0 320 120" fill="none" class="${commonClasses}">
                            <rect x="16" y="20" width="76" height="32" rx="4" stroke="currentColor" stroke-width="1.2"/>
                            <text x="54" y="40" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono" font-size="8">SPACES</text>
                            <rect x="16" y="68" width="76" height="32" rx="4" stroke="currentColor" stroke-width="1.2"/>
                            <text x="54" y="88" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono" font-size="8">TENANTS</text>
                            <path d="M92 36 H124 V60 H136" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3 3"/>
                            <path d="M92 84 H124 V60" stroke="currentColor" stroke-width="1.2"/>
                            <rect x="136" y="38" width="84" height="44" rx="4" stroke="currentColor" stroke-width="1.5"/>
                            <text x="178" y="63" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono" font-size="8">LARAVEL MVC</text>
                            <path d="M220 60 H244" stroke="currentColor" stroke-width="1.2"/>
                            <rect x="244" y="28" width="60" height="64" rx="4" stroke="currentColor" stroke-width="1.2"/>
                            <text x="274" y="44" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono" font-size="7">POSTGRES</text>
                            <line x1="252" y1="54" x2="296" y2="54" stroke="currentColor" stroke-width="1.2"/>
                            <line x1="252" y1="66" x2="288" y2="66" stroke="currentColor" stroke-width="1.2"/>
                            <line x1="252" y1="78" x2="292" y2="78" stroke="currentColor" stroke-width="1.2"/>
                        </svg>`;
                case 'tokens':
                    return `
                        <svg viewBox="0 0 320 120" fill="none" class="${commonClasses}">
                            <rect x="20" y="18" width="88" height="84" rx="6" stroke="currentColor" stroke-width="1.2"/>
                            <rect x="30" y="28" width="68" height="16" rx="3" stroke="currentColor" stroke-width="1"/>
                            <rect x="30" y="52" width="30" height="38" rx="3" stroke="currentColor" stroke-width="1"/>
                            <rect x="68" y="52" width="30" height="38" rx="3" stroke="currentColor" stroke-width="1"/>
                            <rect x="124" y="18" width="176" height="38" rx="6" stroke="currentColor" stroke-width="1.2"/>
                            <circle cx="144" cy="37" r="8" stroke="currentColor" stroke-width="1.2"/>
                            <line x1="162" y1="33" x2="240" y2="33" stroke="currentColor" stroke-width="1.5"/>
                            <line x1="162" y1="41" x2="210" y2="41" stroke="currentColor" stroke-width="1"/>
                            <rect x="124" y="64" width="84" height="38" rx="6" stroke="currentColor" stroke-width="1.2"/>
                            <rect x="216" y="64" width="84" height="38" rx="6" stroke="currentColor" stroke-width="1.2"/>
                        </svg>`;
                case 'sync':
                    return `
                        <svg viewBox="0 0 320 120" fill="none" class="${commonClasses}">
                            <rect x="28" y="24" width="64" height="72" rx="8" stroke="currentColor" stroke-width="1.4"/>
                            <line x1="48" y1="32" x2="72" y2="32" stroke="currentColor" stroke-width="1.2"/>
                            <rect x="38" y="44" width="44" height="36" rx="2" stroke="currentColor" stroke-width="1"/>
                            <path d="M104 48 H216" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 4"/>
                            <path d="M216 72 H104" stroke="currentColor" stroke-width="1.2"/>
                            <text x="160" y="40" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono" font-size="8">PHP / PDO LEDGER</text>
                            <rect x="228" y="24" width="64" height="72" rx="6" stroke="currentColor" stroke-width="1.4"/>
                            <ellipse cx="260" cy="44" rx="18" ry="6" stroke="currentColor" stroke-width="1.2"/>
                            <path d="M242 44 V74 C242 77.3 250 80 260 80 C270 80 278 77.3 278 74 V44" stroke="currentColor" stroke-width="1.2"/>
                        </svg>`;
                default:
                    return `
                        <svg viewBox="0 0 320 120" fill="none" class="${commonClasses}">
                            <circle cx="48" cy="60" r="14" stroke="currentColor" stroke-width="1.5"/>
                            <path d="M62 60 L118 32" stroke="currentColor" stroke-width="1.2"/>
                            <path d="M62 60 L118 88" stroke="currentColor" stroke-width="1.2"/>
                            <circle cx="132" cy="32" r="14" stroke="currentColor" stroke-width="1.5"/>
                            <circle cx="132" cy="88" r="14" stroke="currentColor" stroke-width="1.5"/>
                            <path d="M146 32 L202 60" stroke="currentColor" stroke-width="1.2"/>
                            <path d="M146 88 L202 60" stroke="currentColor" stroke-width="1.2"/>
                            <circle cx="216" cy="60" r="14" stroke="currentColor" stroke-width="1.5"/>
                            <path d="M230 60 H264" stroke="currentColor" stroke-width="1.2"/>
                            <rect x="264" y="46" width="28" height="28" rx="4" stroke="currentColor" stroke-width="1.5"/>
                        </svg>`;
            }
        }
