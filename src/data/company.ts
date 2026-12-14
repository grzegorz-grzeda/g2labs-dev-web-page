export const company = {
    name: 'G2Labs',
    tagline: 'Firmware for connected devices on Nordic nRF and ESP32: new development, migration from the nRF5 SDK, and CRA-ready security.',
    location: 'Based in Poland, working with teams across Europe.',
    description:
        'G2Labs is the independent engineering practice of Grzegorz Grzeda: firmware for connected devices on Nordic nRF and ESP32, migration from the legacy nRF5 SDK to the nRF Connect SDK, and device security for the EU Cyber Resilience Act.',
    longBio:
        'Since 2010, Grzegorz has worked across embedded firmware, wireless systems, electronics, FPGA, GUI applications, backend integrations, and education-oriented open-source work. The core stack today is Nordic nRF54 and nRF52 with Zephyr RTOS: Thread and BLE networking, CoAP and DTLS, MCUboot-based updates, and device security, designed end to end from the radio to the service behind it. The wider range covers ESP32, STM32, AVR, BLE, MQTT, and the software around the device, built with an agentic, AI-assisted workflow that keeps every engineering decision reviewable.',
    contactIntro:
        'Email me directly or use the form. A short note on the product stage, the hardware, and what is blocking you is enough to start.',
    email: 'grzegorz.grzeda@g2labs.pl',
    site: 'https://g2labs.pl'
};

export const links = [
    {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/grzegorzgrzeda/'
    },
    {
        label: 'GitHub',
        href: 'https://github.com/grzegorz-grzeda'
    },
    {
        label: 'Facebook',
        href: 'https://www.facebook.com/g2labs.grzegorz.grzeda'
    },
    {
        label: 'CEIDG registry',
        href: 'https://aplikacja.ceidg.gov.pl/ceidg/ceidg.public.ui/SearchDetails.aspx?Id=cc1e7a0d-2beb-453a-90b5-d439a501fd99'
    }
];

// Short list for the "primary stack" field in contact forms.
export const stackAreas = [
    'Nordic nRF / Zephyr',
    'Thread, BLE, or other wireless',
    'ESP32',
    'STM32 or other MCU',
    'Device-to-cloud / backend integration',
    'Desktop or developer tooling',
    'Other'
];

// Three service areas the practice is positioned around. Shown on the home
// page and /work, offered in the contact form, and exported to JSON-LD/llms.
export const services = [
    {
        title: 'nRF and ESP32 firmware development',
        format: 'Build',
        description:
            'New firmware or the next feature for a connected device: Nordic nRF52 and nRF54 on Zephyr and the nRF Connect SDK, or ESP32. BLE, Thread (OpenThread), BLE Mesh, or Wi-Fi on the radio side, secure CoAP or MQTT towards the backend, and MCUboot or FOTA updates in the field.',
        outcome:
            'Best when you need device firmware that works and stays maintainable, delivered as a project or as fixed-price milestones.',
        deliverables: [
            'Implementation in C and C++ on Zephyr, the nRF Connect SDK, or ESP32',
            'Connectivity: BLE, Thread, BLE Mesh, Wi-Fi, with DTLS or TLS to your backend',
            'Field updates with MCUboot or FOTA, and handover notes your team can keep building on'
        ]
    },
    {
        title: 'Migration from the nRF5 SDK and nRF52',
        format: 'Migrate',
        description:
            'Move a product off the legacy nRF5 SDK, which Nordic keeps in maintenance mode, onto the nRF Connect SDK, and from nRF52 to nRF54L where it pays off. That means choosing between Zephyr and the Bare Metal option, porting the BLE application, and replacing the old bootloader and DFU path with MCUboot without stranding devices already in the field.',
        outcome:
            'Best when the product works today, but new features, new silicon, or long-term security fixes need the newer SDK.',
        deliverables: [
            'Experience on both sides: nRF5 SDK with the SoftDevice on nRF51 and nRF52, including BLE Mesh, and Zephyr with the nRF Connect SDK on nRF52 and nRF54',
            'A migration plan ordered by risk: bootloader and DFU compatibility, BLE behavior, power budget, flash layout',
            'Hands-on porting, or support for your own team while it ports'
        ]
    },
    {
        title: 'CRA-ready device firmware',
        format: 'Secure',
        description:
            'Under the EU Cyber Resilience Act, manufacturers must report actively exploited vulnerabilities from 11 September 2026, and the main product requirements apply from 11 December 2027. I take the firmware side: secure boot and signed images, a safe update path, key storage, debug-port protection, an SBOM from the build, and a way to ship security fixes to devices already in the field.',
        outcome:
            'Best alongside your compliance advisor: they own the conformity process, I make the device firmware able to meet it.',
        deliverables: [
            'A gap review of the firmware against the product security requirements of the CRA',
            'Implementation of what is missing: MCUboot and image signing, rollback protection, encrypted transport, locked debug access',
            'SBOM generation and a documented path for shipping security fixes'
        ]
    }
];

// Fixed-scope packages: small, clearly bounded engagements that are easy to
// buy as a first step. Shown on /work and offered in the contact form.
export const packages = [
    {
        title: 'nRF5 SDK migration assessment',
        format: 'Fixed scope · 1–2 weeks',
        tagline: 'Know the cost and the risks of leaving the nRF5 SDK before you commit a team to it.',
        description:
            'A review of your current nRF5 SDK or nRF52 firmware and a concrete path to the nRF Connect SDK and, if it fits, to nRF54L.',
        checks: [
            'What the firmware uses today (SDK modules, SoftDevice features, custom drivers) and what replaces each part',
            'Zephyr or the Bare Metal option: a recommendation for your product',
            'Bootloader and DFU: how devices already in the field move to the new firmware'
        ],
        deliverable:
            'A written migration plan with an effort estimate and a risk list, plus a one-hour walkthrough. If you go ahead, the migration itself can be quoted as a fixed-price project.',
        price: 'From €1,900 net'
    },
    {
        title: 'CRA firmware gap review',
        format: 'Fixed scope · 2–3 weeks',
        tagline: 'Find out what your device firmware is missing before December 2027.',
        description:
            'A structured review of a connected device on Nordic nRF (Zephyr or the nRF Connect SDK) or ESP32 against the product security requirements of the CRA.',
        checks: [
            'Secure boot, image signing, rollback protection, and key storage',
            'The update path: can you ship a security fix to every device in the field, safely?',
            'Attack surface: debug ports, default credentials, transport security (DTLS / TLS), SBOM'
        ],
        deliverable:
            'A written report with gaps ranked by severity and a fix plan, plus a one-hour walkthrough with your team. Engineering findings, not legal advice.',
        price: 'From €1,900 net'
    }
];

// How work is contracted after (or instead of) a package. Shown on /work.
export const engagementModels = [
    {
        title: 'Fixed-price project',
        description:
            'A defined scope split into milestones, each with a fixed price and a working result you can test.'
    },
    {
        title: 'Hours as needed',
        description:
            'Time and materials for work whose scope is still moving, with a short written update every week.'
    },
    {
        title: 'Monthly expert block',
        description:
            '10 or 20 hours a month for code review, architecture, and the hard Zephyr, BLE, or Thread problems. From €800 net per month; unused hours do not roll over.'
    }
];

export const projects = [
    {
        name: 'Secure low-power wireless device (under NDA)',
        category: 'Low-power wireless and device security',
        summary: 'End-to-end architecture and firmware for a connected low-power device, covering mesh networking, secured device-to-service communication, and the service side. Client and product details are under NDA.',
        impact: 'The kind of work where radio behavior, transport security, and the service on the other side have to be designed as one system.'
    },
    {
        name: 'Medical robotics software stack',
        category: 'Embedded systems and product integration',
        summary: 'Worked on embedded software for medical robotics at M2MTeam, where device behavior, product constraints, and reliable integration all had to stay aligned.',
        impact: 'Useful in situations where hardware-adjacent software has to stay understandable and dependable as the product matures.'
    },
    {
        name: 'Connected weighing product on ESP32 with Wi-Fi and FOTA',
        category: 'Connected embedded product delivery',
        summary: 'Built intelligent weighing-product firmware around ESP32, Wi-Fi connectivity, and firmware update behavior that had to work reliably in the field.',
        impact: 'This is the kind of work where device behavior, connectivity, and update safety all need to hold together in a real shipped product.'
    },
    {
        name: 'Roku client firmware for LATAM',
        category: 'Platform software and media delivery',
        summary: 'Built Roku client software and related legacy embedded integrations for a platform serving a multi-million subscriber base in LATAM.',
        impact: 'The useful lesson there was keeping product-facing behavior dependable when scale and client constraints are both unforgiving.'
    },
    {
        name: 'MicrOS open embedded OS',
        category: 'Open source and technical education',
        summary: 'Started MicrOS in 2025 as a minimal MIT-licensed embedded operating system built to stay simple, open, and educational while still running on real hardware and QEMU.',
        impact: 'It reflects the same preference G2Labs brings to client work: understandable systems, lean architecture, and embedded software that is easier to learn from, debug, port, and extend.'
    }
];

// Most important public GitHub repositories, in display order.
export const githubProfile = 'https://github.com/grzegorz-grzeda';

export const repos = [
    {
        name: 'nodbeat',
        href: 'https://github.com/grzegorz-grzeda/nodbeat',
        language: 'TypeScript',
        summary:
            "A heartbeat for every service and device: a small self-hosted dead-man's switch. Cron jobs, Raspberry Pis, ESP32 sensors, and web services ping a secret URL, and nodbeat alerts when they go quiet. Push-only, so devices behind NAT just work.",
        tags: ['monitoring', 'self-hosted', 'IoT', 'cron']
    },
    {
        name: 'g2labs-node',
        href: 'https://github.com/grzegorz-grzeda/g2labs-node',
        language: 'C · Zephyr',
        summary:
            'Zephyr firmware for always-powered home IoT nodes on ESP32-C6 and ESP32-S3: Wi-Fi failover, passive BLE scanning, MQTT, mDNS, and MCUboot updates over SMP. Ships with the TypeScript hub that turns BLE sightings into Home Assistant sensors.',
        tags: ['Zephyr RTOS', 'MCUboot', 'BLE', 'MQTT']
    },
    {
        name: 'MicrOS',
        href: 'https://github.com/microsproject/micros',
        language: 'C',
        summary:
            'A lightweight open-source real-time operating system for microcontrollers, inspired by Zephyr and FreeRTOS but kept tiny, transparent, and hackable.',
        tags: ['RTOS', 'ARM Cortex-M', 'QEMU']
    },
    {
        name: 'HomeCore',
        href: 'https://github.com/grzegorz-grzeda/home-core',
        language: 'C',
        summary:
            'A tiny personal computer for STM32 microcontrollers in the spirit of 1980s home computers: switch it on and get a shell, files, and BASIC. Runs on real boards and in QEMU.',
        tags: ['STM32', 'retro computing', 'QEMU']
    },
    {
        name: 'G2Basic',
        href: 'https://github.com/grzegorz-grzeda/g2basic',
        language: 'C',
        summary:
            'A small BASIC interpreter for microcontrollers and other embedded hosts, fed one line at a time, with custom C functions callable from BASIC.',
        tags: ['interpreter', 'embedded C']
    },
    {
        name: 'pstryk',
        href: 'https://github.com/grzegorz-grzeda/pstryk',
        language: 'JavaScript',
        summary:
            'A flick of a switch: a small self-hosted service that turns token-protected webhooks into MQTT messages, for phones, scripts, and Home Assistant.',
        tags: ['MQTT', 'webhooks', 'self-hosted']
    },
    {
        name: 'g2labs-sensor-bridge',
        href: 'https://github.com/grzegorz-grzeda/g2labs-sensor-bridge',
        language: 'Python',
        summary:
            'A daemon that collects home sensor readings over BLE and RTL-SDR and publishes them to Home Assistant over MQTT with discovery, so devices appear automatically.',
        tags: ['BLE', 'RTL-SDR', 'Home Assistant']
    },
    {
        name: 'devtoolsforme',
        href: 'https://github.com/grzegorz-grzeda/devtoolsforme',
        language: 'TypeScript',
        summary:
            'Browser-first developer utilities, with a strong embedded set: CRC, register and bitmask helpers, UART and timer calculators, Intel HEX and S-record inspectors.',
        tags: ['developer tools', 'embedded']
    },
    {
        name: 'vt100logging',
        href: 'https://github.com/g2labs-grzegorz-grzeda/vt100logging',
        language: 'Python',
        summary:
            "Colored console logs on top of Python's standard logging module, published on PyPI.",
        tags: ['logging', 'PyPI']
    }
];

export const products = [
    {
        slug: 'nodbeat',
        name: 'nodbeat',
        label: 'Self-hosted monitoring service',
        href: 'https://nodbeat.g2labs.pl',
        repo: 'https://github.com/grzegorz-grzeda/nodbeat',
        tagline: 'A heartbeat for every service and device.',
        summary:
            "A small, self-hosted dead-man's switch: cron jobs, servers, Raspberry Pis, and ESP32 sensors ping a secret Heartbeat URL, and nodbeat alerts on Telegram, a Webhook, or ntfy when one goes silent or fails.",
        story:
            'nodbeat came from the same problem on both sides of my work: backups, scripts, home servers, and battery-powered sensors that fail quietly. Heartbeats are push-only, so nodbeat never connects to what it watches and devices behind NAT work without any port forwarding. It runs live at nodbeat.g2labs.pl (invite-only for now), and the code is public under the MIT licence.',
        audience: [
            'Developers and operators who need to know when a cron job, backup, or script stopped running',
            'IoT and embedded builders whose devices sit behind NAT and can only make outgoing HTTP requests',
            'Small teams and homelabs that want monitoring they can self-host instead of another SaaS account'
        ],
        stats: [
            { value: 'Push-only', label: 'works behind NAT' },
            { value: '30 s – 7 d', label: 'interval or cron schedule' },
            { value: '3 channels', label: 'Telegram, Webhook, ntfy' },
            { value: 'MIT', label: 'open source' }
        ],
        pillars: [
            {
                title: 'Anything that can make an HTTP request',
                description:
                    'A cron job, a systemd timer, a Raspberry Pi, or an ESP32 with Wi-Fi: a GET or POST to the Heartbeat URL is all the integration it takes.'
            },
            {
                title: 'Interval or schedule',
                description:
                    'Expect a Heartbeat every few minutes, or at 02:00 on weekdays in a chosen time zone, with a grace period before a Monitor counts as Down.'
            },
            {
                title: 'Alerts that carry context',
                description:
                    'Down and recovery alerts include the last message a job sent, such as "battery 3.7V" or a failure reason, with reminders while a Monitor stays Down.'
            }
        ],
        categories: ['TypeScript', 'Fastify', 'MongoDB', 'Monitoring', 'IoT', 'Self-hosted', 'Open source'],
        featuredTools: [
            'Start and Fail signals, so a failed run is Down at once and run time is measured',
            'Max run time: a job that starts but hangs goes Down',
            'Last message and change alerts, e.g. when "door=open" turns into "door=closed"',
            'Reminders every 1, 6, or 24 hours while a Monitor stays Down',
            '7-day uptime and incident history per Monitor, with paused time left out',
            'JSON API and dashboard data for scripts and integrations'
        ],
        miniature: {
            helperLabel: 'Heartbeat monitoring',
            nav: ['Dashboard', 'Monitors', 'API'],
            searchLabel: 'Heartbeat URL',
            summaryStats: ['push-only', 'MIT', 'self-hosted'],
            categoryPreview: ['Cron', 'Servers', 'IoT', 'Alerts'],
            toolPreview: [
                { category: 'Monitor', name: 'Nightly backup' },
                { category: 'Monitor', name: 'Greenhouse sensor' },
                { category: 'Alert', name: 'Telegram' }
            ]
        },
        proof: [
            'A complete web product built and run end to end: backend, dashboard, alerting, API docs, Docker deployment, and a live instance',
            'Designed around real device constraints: push-only heartbeats that work from behind NAT and from ESP32-class hardware',
            'Developed in public with ADRs, a glossary, a changelog, and tests, the same discipline applied to client work'
        ]
    },
    {
        slug: 'micros',
        name: 'MicrOS',
        label: 'Open-source product',
        href: 'https://microsproject.dev/',
        repo: 'https://github.com/microsproject/micros',
        docs: 'https://microsproject.dev/index.php/getting-started/',
        tagline: 'Simple, open, embedded.',
        summary:
            'A lightweight open-source real-time operating system for microcontrollers and small systems, designed to stay tiny, transparent, and hackable.',
        story:
            'MicrOS is a public embedded-systems project built to make low-level operating-system concepts easier to inspect, explain, port, and extend without hiding them behind unnecessary weight.',
        audience: [
            'Engineers learning RTOS building blocks such as startup flow, scheduling, and drivers',
            'Embedded developers who want a small public codebase they can actually read end to end',
            'Teams interested in the engineering taste behind G2Labs delivery work: clarity, portability, and lean build systems'
        ],
        stats: [
            { value: 'MIT', label: 'licensed' },
            { value: 'QEMU + HW', label: 'execution path' },
            { value: 'CMake + Ninja', label: 'build flow' },
            { value: 'ARM / POSIX / RISC-V', label: 'portability direction' }
        ],
        pillars: [
            {
                title: 'Clarity-first architecture',
                description:
                    'The project is intentionally shaped to keep startup code, linker flow, kernel surfaces, and board support understandable rather than hidden behind layers of framework machinery.'
            },
            {
                title: 'Educational in public',
                description:
                    'MicrOS is meant to be learnable in the open, with documentation, samples, and governance visible to contributors and readers instead of buried in private notes.'
            },
            {
                title: 'Real embedded constraints',
                description:
                    'It is not a toy detached from practice: the project is built around real toolchains, board configuration, linker scripts, QEMU execution, and hardware-oriented bring-up.'
            }
        ],
        categories: [
            'RTOS',
            'ARM Cortex-M',
            'QEMU',
            'CMake',
            'Ninja',
            'Open source',
            'Education'
        ],
        featuredTools: [
            'Minimal kernel surfaces including startup and initialization flow',
            'Board-oriented build configuration with CMake toolchain routing',
            'QEMU-backed sample execution for fast iteration',
            'Driver-model and concurrency documentation for contributors',
            'Public roadmap, contribution guidelines, and security process'
        ],
        miniature: {
            helperLabel: 'Embedded OS in public',
            nav: ['Docs', 'Boards', 'Samples'],
            searchLabel: 'Explore MicrOS',
            summaryStats: ['MIT licensed', 'QEMU + hardware', 'CMake + Ninja'],
            categoryPreview: ['Kernel', 'Drivers', 'Boards', 'Docs', 'Samples'],
            toolPreview: [
                { category: 'Kernel', name: 'Context switching' },
                { category: 'Boards', name: 'LM3S6965 EVB' },
                { category: 'Docs', name: 'Getting Started' }
            ]
        },
        proof: [
            'Shows practical low-level engineering taste: understandable startup flow, linker configuration, and kernel boundaries',
            'Demonstrates public technical communication, not only implementation, through docs, roadmap, and contributor-facing material',
            'Acts as a strong signal for embedded clients who value portability, transparency, and direct engineering judgment'
        ]
    },
    {
        slug: 'devtoolsforme',
        name: 'DevToolsForMe',
        label: 'Product showcase',
        href: 'https://devtoolsforme.com/',
        tagline: 'Quick browser tools for developer workflows.',
        summary:
            'A browser-first collection of practical developer utilities built to remove the small repetitive tasks that slow down bigger engineering work.',
        story:
            'The product is shaped around a simple rule: many useful developer tools should open instantly, run locally in the browser, and avoid pushing users toward heavyweight apps or backend services for small daily tasks.',
        audience: [
            'Developers who need quick utility tools without leaving the tab',
            'Embedded engineers who regularly move between bytes, registers, protocols, and timing calculations',
            'Product and platform teams who want private-by-default helpers for common technical workflows'
        ],
        stats: [
            { value: '53', label: 'browser tools live' },
            { value: '25', label: 'embedded-focused utilities' },
            { value: '100%', label: 'client-side for most tools' },
            { value: 'opt-in', label: 'analytics model' }
        ],
        pillars: [
            {
                title: 'Browser-first delivery',
                description:
                    'Search, open, and use a tool immediately without installs, extensions, or account-heavy setup.'
            },
            {
                title: 'Privacy-conscious by design',
                description:
                    'Most tools run entirely on the user device, with analytics enabled only when explicitly accepted.'
            },
            {
                title: 'Strong embedded coverage',
                description:
                    'A large share of the catalog is built around embedded workflows such as CRCs, register math, timing, binary data, and firmware file inspection.'
            }
        ],
        categories: [
            'Embedded',
            'Encoding',
            'Data',
            'Network',
            'Security',
            'Text',
            'Reference',
            'Design'
        ],
        featuredTools: [
            'Bitmask Calculator for register inspection and manipulation',
            'CRC Calculator for payload checks and embedded debugging',
            'Struct Padding Visualizer for C layout and alignment checks',
            'MQTT Client for browser-based topic inspection over WebSockets',
            'JSON Diff for fast structural comparison',
            'Certificate Inspector for readable PEM and SAN inspection'
        ],
        miniature: {
            helperLabel: 'Browser-first developer utilities',
            nav: ['All tools', 'My tools', 'About'],
            searchLabel: 'Search tools',
            summaryStats: ['53 tools', '25 embedded', 'client-side only'],
            categoryPreview: ['All', 'Embedded', 'Data', 'Security', 'Text'],
            toolPreview: [
                { category: 'Embedded', name: 'Bitmask Calculator' },
                { category: 'Data', name: 'JSON Formatter' },
                { category: 'Security', name: 'Certificate Inspector' }
            ]
        },
        proof: [
            'Shows product thinking around information architecture, tool discovery, and low-friction task completion',
            'Demonstrates practical browser-side implementation for technical utilities, not only brochure-style frontend work',
            'Reflects G2Labs strengths in embedded workflows, utility software, and delivery of small but genuinely useful engineering surfaces'
        ]
    },
    {
        slug: 'knowledgebase',
        name: 'G2Labs Knowledge Base',
        label: 'Personal engineering resource',
        href: 'https://g2labsknowledgebase.netlify.app/',
        tagline: 'Datasheets and working notes in one lean index.',
        summary:
            'A lightweight, searchable library for the technical documents and practical notes used in day-to-day embedded engineering work.',
        story:
            'The knowledgebase keeps frequently used component references close at hand without turning personal documentation into a heavyweight platform. Resources are organized by category, enriched with working notes and tags, and searchable from a single focused interface.',
        audience: [
            'Embedded engineers who regularly move between component datasheets, boards, and implementation notes',
            'Makers and developers who want a quick reference for common sensors, MCUs, displays, and power components',
            'Anyone interested in a lean, maintainable pattern for curating a personal technical library'
        ],
        stats: [
            { value: '14', label: 'resources indexed' },
            { value: '5', label: 'technical categories' },
            { value: '1', label: 'searchable index' },
            { value: 'Lean', label: 'delivery model' }
        ],
        pillars: [
            {
                title: 'Fast retrieval',
                description:
                    'Full-library search across titles, tags, notes, and vendors makes a useful reference easier to recover during active engineering work.'
            },
            {
                title: 'Curated context',
                description:
                    'Datasheets sit alongside working notes and structured metadata, keeping practical context closer to the original technical source.'
            },
            {
                title: 'Deliberately lean',
                description:
                    'A small static interface and folder-based resource model keep the library easy to host, inspect, and extend without platform overhead.'
            }
        ],
        categories: [
            'Datasheets',
            'Working notes',
            'MCUs',
            'Development kits',
            'Sensors',
            'Displays',
            'Power'
        ],
        featuredTools: [
            'Search across resource titles, tags, notes, and vendors',
            'Category filters for quickly narrowing the library',
            'Curated references for STM32, Nordic, AVR, and 8051 devices',
            'Resources covering sensors, displays, and power-management parts',
            'Folder-based metadata that keeps new entries simple to add'
        ],
        proof: [
            'Shows how small internal information systems can remove friction from repeated engineering work',
            'Demonstrates practical information architecture around real embedded hardware references',
            'Reflects a preference for focused tools that stay easy to own and evolve'
        ]
    },
    {
        slug: 'vt100logging',
        name: 'vt100logging',
        label: 'Python tooling product',
        href: 'https://pypi.org/project/vt100logging/',
        repo: 'https://github.com/g2labs-grzegorz-grzeda/vt100logging',
        tagline: 'A small Python logging product built for readable terminal output.',
        summary:
            'A lightweight Python utility that makes terminal logs easier to scan by adding VT100-colored output on top of the standard logging module.',
        story:
            'vt100logging started as a narrow internal-quality problem worth solving properly: developers and operators read terminal logs constantly, so log severity should be visible immediately without setting up a heavy logging stack. The result is a small public product with a clear install path, a thin API surface, and packaging disciplined enough for reuse.',
        audience: [
            'Python developers who want cleaner console logs without first building custom formatter infrastructure',
            'Engineers shipping scripts, internal tools, or small services where terminal readability matters every day',
            'Teams who value compact public utilities that remove repetitive setup without adding framework weight'
        ],
        stats: [
            { value: 'PyPI', label: 'published package' },
            { value: 'MIT', label: 'licensed' },
            { value: 'Win11 + Ubuntu', label: 'tested OS targets' },
            { value: 'console + file', label: 'logging modes' }
        ],
        pillars: [
            {
                title: 'Low-friction setup',
                description:
                    'The package is designed to be installed and initialized quickly through a small API instead of forcing a full custom logging configuration for common cases.'
            },
            {
                title: 'Readable terminal output',
                description:
                    'Colored VT100 levels make debug, info, warning, and error messages easier to separate visually in real terminal output where developers need to spot issues fast.'
            },
            {
                title: 'Practical utility scope',
                description:
                    'It stays focused on a narrow but genuinely useful problem: shipping a better logging experience for scripts, tools, services, and internal developer workflows.'
            }
        ],
        categories: [
            'Python',
            'Logging',
            'CLI tooling',
            'Developer utilities',
            'Open source',
            'PyPI'
        ],
        featuredTools: [
            'Simple `vt100logging_init()` entry point for module-level setup',
            'Colored VT100 formatting for debug, info, warning, and error levels',
            'Convenience helpers such as `D`, `I`, `W`, `E`, and `EX`',
            'Optional sidecar file logging for persistent local logs',
            'Minimal package surface suitable for scripts and internal tools'
        ],
        miniature: {
            helperLabel: 'Python logging helper',
            nav: ['PyPI', 'GitHub', 'Usage'],
            searchLabel: 'Install vt100logging',
            summaryStats: ['PyPI package', 'MIT', 'colored output'],
            categoryPreview: ['Python', 'Logging', 'CLI', 'Utilities'],
            toolPreview: [
                { category: 'Init', name: 'vt100logging_init' },
                { category: 'Levels', name: 'D / I / W / E' },
                { category: 'Exceptions', name: 'EX helper' }
            ]
        },
        proof: [
            'Shows product judgment around small but high-frequency developer pain points, not only larger public-facing apps',
            'Demonstrates packaging, distribution, and maintenance discipline through a Python utility shipped publicly on PyPI',
            'Fits the same G2Labs pattern as other tools: narrow scope, clear value, and pragmatic implementation over unnecessary framework weight'
        ]
    }
];

export const clients = [
    'Sigma Software Group',
    'Baracoda',
    'DisplayLink',
    'SeaChange',
    'SiDLY',
    'JM-Tronik',
    'M2MTeam'
];

export const experience = [
    {
        period: '2025-present',
        company: 'MicrOS Project',
        role: 'Creator & Maintainer',
        summary:
            'Designed and launched MicrOS as a lightweight open-source real-time operating system for microcontrollers and small systems, built around clarity, public learning, and practical experimentation.',
        highlights: [
            'MIT-licensed project with public docs, contribution flow, and governance pages',
            'Build flow centered on CMake, Ninja, QEMU, and board-oriented configuration',
            'Growing toward scheduler, drivers, multitasking demos, and broader ARM Cortex-M, POSIX, and RISC-V support'
        ]
    },
    {
        period: '2023-present',
        company: 'Sigma Software Group',
        role: 'Senior Software Developer',
        summary:
            'Client-facing embedded product delivery for connected low-power devices, from firmware to end-to-end architecture. Project details are under NDA.',
        highlights: [
            'Firmware for low-power wireless devices on a modern RTOS',
            'Secure device-to-service communication',
            'End-to-end architecture work with an agentic, AI-assisted development workflow'
        ]
    },
    {
        period: '2018-present',
        company: 'G2Labs Grzegorz Grzęda',
        role: 'Independent Business Owner',
        summary:
            'Runs G2Labs as an independent engineering practice delivering embedded systems, IoT solutions, utility software, and software planning for client work.',
        highlights: [
            'Complete embedded software solutions for client products including medical robotics work',
            'Software project management, planning, and practical delivery support',
            'Embedded, desktop, and utility software in C, C++, Qt, and adjacent tooling'
        ]
    },
    {
        period: '2021-2023',
        company: 'Baracoda Group (Alsoft)',
        role: 'Senior Embedded Software Engineer',
        summary:
            'Connected embedded product delivery for Baracoda through Alsoft, a Baracoda company, focused on dependable device behavior, Wi-Fi connectivity, and safe field updates.',
        highlights: [
            'ESP32 firmware for an intelligent weight scale with Wi-Fi connectivity',
            'FOTA update paths tied to real device behavior in the field',
            'Embedded delivery tied to broader product behavior and field reliability'
        ]
    },
    {
        period: '2020-2021',
        company: 'Softwarely',
        role: 'Senior Embedded Software Engineer, then Team Leader',
        summary:
            'Started as a senior embedded engineer and moved into leading the embedded team while delivering BLE Mesh sensoring solutions.',
        highlights: [
            'Embedded team leadership with hands-on technical ownership',
            'Delivery ownership for BLE Mesh sensoring work',
            'Wireless and sensor-oriented embedded implementation'
        ]
    },
    {
        period: '2020-2021',
        company: 'SeaChange Poland',
        role: 'Client Legacy Embedded Engineer, then Client Roku Developer',
        summary:
            'Developed client software for legacy Motorola set-top-box platforms, then Roku client applications for a production media platform serving large subscriber bases.',
        highlights: [
            'Client application development in C for legacy embedded platforms',
            'Roku client software in BrightScript under live product expectations',
            'Python utility software around product delivery'
        ]
    },
    {
        period: '2019-2020',
        company: 'DisplayLink',
        role: 'Senior Embedded Development Engineer',
        summary:
            'Senior embedded development inside an established specialist product organization.',
        highlights: [
            'Senior embedded development role',
            'Experience inside an established embedded engineering organization',
            'Worked in a specialist product-development environment'
        ]
    },
    {
        period: '2018-2019',
        company: 'M2MTeam Sp. z o.o.',
        role: 'Senior Software Developer',
        summary:
            'Led teams and delivered software solutions for the medical field, including medical robotics and sensing-related systems.',
        highlights: [
            'Custom embedded solutions for medical robotics',
            'Environment sensing and data collection through a web application',
            'Human and equipment indoor localization work'
        ]
    },
    {
        period: '2017-2018',
        company: 'JM-TRONIK',
        role: 'Software Developer',
        summary:
            'Developed embedded software and related support systems for smart-grid solutions.',
        highlights: [
            'Low-level embedded drivers in an RT environment',
            'Backend server work for user web accessibility',
            'Qt-based utility software around the embedded product'
        ]
    },
    {
        period: '2017-2017',
        company: 'M2MTeam Sp. z o.o.',
        role: 'Embedded Software Developer',
        summary:
            'Worked on embedded environmental measurement solutions with BLE and LoRa connectivity.',
        highlights: [
            'Architectural work for BLE temperature and humidity sensors',
            'Custom communication protocol for low-throughput links',
            'Custom bootloader and OTAU solutions'
        ]
    },
    {
        period: '2015-2017',
        company: 'Military University of Technology',
        role: 'Scientific Researcher',
        summary:
            'Conducted lab classes and research around picosecond-precision time measurements, FPGA systems, and measurement-device software.',
        highlights: [
            'Teaching materials for integrated-circuit lab classes',
            'GUI software for dedicated time-measurement devices',
            'Precise time-measurement sensors implemented in Xilinx FPGAs'
        ]
    },
    {
        period: '2015-2015',
        company: 'SiDLY sp. z o.o.',
        role: 'Embedded Software Developer',
        summary:
            'Worked on an embedded BLE platform with communication, RTOS-oriented refactoring, and production programming support.',
        highlights: [
            'BLE communication link between host and onboard MCU',
            'Software architecture refactoring for RTOS adoption',
            'Custom bootloader and production-bench software support'
        ]
    },
    {
        period: '2011-2011',
        company: 'E3 Technology sp. z o. o.',
        role: 'Embedded Measurement Systems Designer',
        summary:
            'Designed and updated software and PCB designs for embedded measurement systems using analog and mixed-signal acquisition paths.',
        highlights: [
            'Embedded measurement-system design',
            'Software and PCB updates in the same engineering scope',
            'Analog and mixed-signal measurement channels with basic DSP'
        ]
    }
];

export const caseStudies = [
    {
        title: 'Secure low-power wireless device, from radio to service',
        embedded: true,
        client: 'Sigma Software Group',
        period: '2023-present',
        context:
            'Client-facing connected-device delivery where low-power mesh networking, secure transport, and the service behind the device had to be designed together. Client and product details are under NDA.',
        challenge:
            'Network behavior, transport security, and the end-to-end architecture all affect each other, so none of them could be designed in isolation or handed between separate teams.',
        ownership:
            'Owned firmware and end-to-end architecture work, including the secured communication path between the device and the backend.',
        work: [
            'Firmware for a low-power wireless device on a modern RTOS',
            'Secured device-to-service communication',
            'End-to-end architecture spanning device, network, and service, delivered with an agentic, AI-assisted workflow under human review'
        ],
        proofPoints: [
            'Relevant for products built on low-power mesh networking',
            'Shows ownership of transport security, not only application firmware',
            'Useful when teams need one engineer who keeps the device, the network, and the service in the same design'
        ],
        stack: ['low-power wireless', 'mesh networking', 'device security', 'under NDA'],
        outcome:
            'A connected-device architecture where radio, security, and service decisions are made together instead of being reconciled late.'
    },
    {
        title: 'Connected weighing product with ESP32, Wi-Fi, and FOTA',
        embedded: true,
        client: 'Baracoda',
        period: '2022-2023',
        context:
            'A connected product where device behavior, network behavior, and safe field updates all had to hold together in one shipped system.',
        challenge:
            'The product surface extended beyond the device itself, so wireless architecture and field-ready update behavior had to be dependable from the start.',
        ownership:
            'Built firmware around ESP32 and Wi-Fi connectivity, with direct responsibility for update behavior and product-side reliability at the device boundary.',
        work: [
            'Built firmware for an intelligent weight scale around ESP32 and Wi-Fi connectivity',
            'Implemented FOTA update paths tied to real device behavior',
            'Worked through the boundary between low-level firmware decisions and product-level reliability'
        ],
        proofPoints: [
            'Shows practical ownership of Wi-Fi connected embedded behavior, not just isolated firmware features',
            'Relevant for products that need dependable FOTA paths and predictable field behavior',
            'Useful when the hard part is integration quality, not only low-level code correctness'
        ],
        stack: ['ESP32', 'Wi-Fi', 'FOTA updates', 'embedded firmware'],
        outcome:
            'Strengthened the path from embedded architecture to connected-product behavior that could survive real deployment conditions.'
    },
    {
        title: 'Consumer-facing client delivery for large LATAM media platforms',
        embedded: false,
        client: 'SeaChange',
        period: '2020-2021',
        context:
            'A production subscriber platform where client software quality was visible immediately and scale made regressions expensive.',
        challenge:
            'Client software had to stay dependable in production while integrating with existing systems and serving a large subscriber base.',
        ownership:
            'Delivered Roku client software and adjacent integration work in a live product environment where client constraints and platform behavior both mattered.',
        work: [
            'Delivered Roku client software and related legacy embedded integrations',
            'Worked on product-facing behavior where scale and client constraints both mattered',
            'Connected implementation details to the realities of a live subscriber platform'
        ],
        proofPoints: [
            'Relevant for teams that care about stable product-facing behavior under production pressure',
            'Shows experience with legacy constraints and live-platform integration, not only greenfield work',
            'Useful where consumer-visible regressions carry immediate product cost'
        ],
        stack: ['Roku client software', 'HLS streaming', 'backend connectivity'],
        outcome:
            'Helped keep product-facing software reliable in an environment where regressions were visible immediately and scale amplified every mistake.'
    },
    {
        title: 'Python logging utility turned into a reusable public product',
        embedded: false,
        client: 'G2Labs',
        period: '2026-present',
        context:
            'A repeated internal tooling problem: console logs were useful but slower to scan than they should be during development, debugging, and small-service work.',
        challenge:
            'The goal was to improve day-to-day Python logging without creating another heavyweight abstraction or private one-off helper that would be hard to reuse later.',
        ownership:
            'Defined the package scope, shaped the thin API, implemented the formatter and helper layer, and published the result as a reusable Python package with public documentation and distribution.',
        work: [
            'Designed the package around the standard logging module instead of replacing it wholesale',
            'Implemented VT100-colored console formatting, convenience helpers, and optional file logging',
            'Published the package to PyPI and backed it with a public GitHub repository for inspection and reuse'
        ],
        proofPoints: [
            'Useful for clients who need small internal tools and utilities treated with product discipline rather than left as disposable scripts',
            'Shows that G2Labs can package and publish practical Python tooling, not only firmware and browser-side utilities',
            'Relevant when the right answer is a thin, well-shaped developer product instead of a larger platform investment'
        ],
        stack: ['Python', 'logging', 'PyPI packaging', 'developer tooling'],
        outcome:
            'Turned a recurring engineering pain point into a small public product that is installable, inspectable, and reusable across future tooling work.'
    }
];

export const techStack = [
    {
        area: 'Embedded targets and firmware',
        summary:
            'Used in embedded delivery, device bring-up, firmware implementation, RTOS-oriented work, and hardware-adjacent product development.',
        items: ['C', 'C++', 'Zephyr RTOS', 'nRF54', 'nRF52', 'ESP32', 'STM32', 'AVR', 'MSP430', 'MCUboot', 'RTOS kernels', 'bootloaders', 'FOTA', 'FPGA'],
        examples: [
            'Baracoda: ESP32 firmware and field update behavior for an intelligent weight scale',
            'M2MTeam: embedded software in medical robotics work',
            'MicrOS: lightweight RTOS work across startup code, linker flow, kernel surfaces, and board bring-up',
            'Military University of Technology: picosecond time measurement in Xilinx FPGAs'
        ]
    },
    {
        area: 'Connectivity and product integration',
        summary:
            'Used where device behavior has to connect reliably to the rest of the product and survive real deployment conditions.',
        items: ['OpenThread', 'Thread', 'BLE', 'BLE Mesh', 'Wi-Fi', 'CoAP', 'DTLS', 'MQTT', 'UART', 'SPI', 'I2C', 'REST APIs', 'device-to-cloud integration'],
        examples: [
            'Baracoda: Wi-Fi connectivity and update flows around the product boundary',
            'Connected-product consulting: firmware, payloads, tooling, and backend touchpoints kept in one thread',
            'Softwarely: BLE Mesh sensoring solutions'
        ]
    },
    {
        area: 'Software, tooling, and data',
        summary:
            'Used for backend integrations, internal tools, delivery support software, web integrations, and product-facing utilities around the device.',
        items: ['Python', 'Node.js', 'MongoDB', 'desktop tooling', 'web tooling', 'automation scripts', 'WordPress', 'cloud services', 'Qt', 'QEMU'],
        examples: [
            'G2Labs delivery work: utility software and web-adjacent tooling around embedded products',
            'SeaChange: software around a production media platform with integration constraints',
            'Internal and client tooling: Python and Node.js where they shortened delivery loops',
            'MicrOS: simulator-backed iteration and sample execution through QEMU'
        ]
    },
    {
        area: 'Workflow and engineering environment',
        summary:
            'Used in daily delivery, debugging, collaboration, and implementation flow across client, product, and open-source work.',
        items: ['GitHub', 'GitLab', 'VS Code', 'Eclipse', 'CMake', 'Ninja', 'west', 'Linux (Ubuntu)', 'CI workflows', 'agentic coding (Claude Code)'],
        examples: [
            'Client delivery across established teams: GitHub and GitLab workflows',
            'Embedded development: VS Code, Eclipse, and Linux (Ubuntu) in day-to-day implementation',
            'Consulting and product work: CI-backed iteration and handover support',
            'MicrOS: public build flow and contributor-facing tooling around CMake and Ninja',
            'Agentic coding: AI agents for implementation, review, and documentation, with every change still reviewed and owned by an engineer'
        ]
    }
];

export const education = [
    {
        institution: 'Military University of Technology in Warsaw',
        degree: 'Doctor of Philosophy [paused], Electronics',
        period: '2015-2017'
    },
    {
        institution: 'Military University of Technology in Warsaw',
        degree: 'Master of Science in Electronics, Telecommunication Systems',
        period: '2014-2015'
    },
    {
        institution: 'Military University of Technology in Warsaw',
        degree: 'Electronics Engineer, Electronics and Telecommunication',
        period: '2010-2014'
    }
];

export const awards = [
    'Rector’s Award of the Military University of Technology for the ZTC WEL team',
    'Diploma for the best thesis',
    'Recognition diploma for distinction in the Dean’s competition for the best thesis',
    'Recognition diploma for academic achievement'
];

export const publications = [
    'Diagnostic and control software for an interpolating time counter in a programmable device',
    'Interpolating time counter with multi-edge coding',
    'Time interval measurement module implemented in SoC FPGA device',
    'Microcontroller based impedance meter with host computer control',
    'Direct time-to-digital converter with multi-edge coding'
];

export const business = {
    companyName: 'G2Labs Grzegorz Grzęda',
    proprietor: 'Grzegorz Grzęda',
    country: 'Poland',
    started: '2018-04-10',
    nip: '7151887016',
    regon: '369928503',
    registryLabel: 'CEIDG registry',
    registryUrl:
        'https://aplikacja.ceidg.gov.pl/ceidg/ceidg.public.ui/SearchDetails.aspx?Id=cc1e7a0d-2beb-453a-90b5-d439a501fd99',
    responseWindow: 'Usually within 2 business days',
    engagementModes: [
        'Remote-first from Poland, B2B',
        'Hands-on implementation and delivery support',
        'Useful for rescue work, integration work, and focused MVP delivery'
    ]
};
