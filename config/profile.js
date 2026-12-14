/**
 * ============================================================================
 *  PERSONAL WEBSITE & RÉSUMÉ CONFIGURATION
 * ============================================================================
 *  Edit this single file to update your entire website AND printable résumé.
 *  In development (`npm run dev`), saving this file automatically reloads the
 *  Express API — just refresh your browser to see your changes.
 * ============================================================================
 */

const profile = {
  // ── 1. Basics & Hero ──────────────────────────────────────────────────────
  basics: {
    name: 'Timothy Capulong',
    firstName: 'Timothy',
    handle: '@atemmmc_',
    greeting: "Hey, I'm Timothy.",
    headlineLines: ['I build custom web apps', 'software and tools.'],
    bio: 'Software developer focused on clean interfaces, reliable Node.js backends, and practical products. I care about simplicity, fast experiences, and learning something useful every week.',
    roles: ['Developer', 'Builder', 'Lifelong Learner'],
    location: 'Manila, PH',
    availability: 'Open to full-time roles & select collaborations',
    email: 'temcapulong@gmail.com',
    website: 'atem.com',
    primaryCta: 'See my work',
    secondaryCta: 'Say hello',
  },

  // ── 2. Social & External Links ────────────────────────────────────────────
  socials: [
    { label: 'GitHub', href: 'https://github.com/timothy1430', handle: 'github.com/timothy1430' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/timothy-capulong-324289404/', handle: 'linkedin.com/in/timothy-capulong-324289404/' },
    { label: 'X / Twitter', href: 'https://x.com/yourusername', handle: '@yourusername' },
  ],

  // ── 3. Projects ───────────────────────────────────────────────────────────
  projects: [
    {
      id: 'pulse-notes',
      category: 'Web App',
      index: '01',
      title: 'Pulse Notes',
      year: '2026',
      featured: true,
      summary:
        'A keyboard-first personal knowledge workspace with instant full-text search, markdown shortcuts, and offline sync.',
      problem:
        'Most note apps feel bloated when you just want to capture ideas quickly and retrieve them in milliseconds.',
      approach:
        'Built a lightweight React editor backed by an Express REST API with debounced autosave, fuzzy search indexing, and clean keyboard navigation.',
      impact:
        'Sub-40ms local search across 2,000+ notes and used daily as my personal study and project notebook.',
      tech: ['React', 'Node.js', 'Express', 'CSS Variables'],
      liveUrl: 'https://example.com/pulse-notes',
      repoUrl: 'https://github.com/yourusername/pulse-notes',
    },
    {
      id: 'budget-canvas',
      category: 'Full-Stack',
      index: '02',
      title: 'Ledgerlight',
      year: '2025',
      featured: true,
      summary:
        'Minimal personal finance tracker designed around monthly envelopes, clean cash-flow summaries, and CSV export.',
      problem:
        'Spreadsheets work well until entering daily expenses on mobile becomes a chore and trends get hard to spot.',
      approach:
        'Designed a distraction-free expense entry flow with category rules, recurring bills, and clean monthly digests.',
      impact:
        'Cut weekly budget review time from 45 minutes to under 5 minutes with zero third-party ad tracking.',
      tech: ['React', 'Express', 'REST API', 'Recharts'],
      liveUrl: 'https://example.com/ledgerlight',
      repoUrl: 'https://github.com/yourusername/ledgerlight',
    },
    {
      id: 'snippet-shelf',
      category: 'Developer Tool',
      index: '03',
      title: 'Snippet Shelf',
      year: '2025',
      featured: true,
      summary:
        'A clean command-line and web organizer for reusable shell scripts, SQL queries, and API templates.',
      problem:
        'Useful scripts and one-liners constantly got lost across Slack messages, gists, and old repositories.',
      approach:
        'Created a tagged JSON library served over a fast Express API with one-click copy and Ctrl+K command lookup.',
      impact:
        'Shared across a 6-person engineering team, saving hours of repeated setup and onboarding lookups.',
      tech: ['Node.js', 'Express', 'React', 'CLI'],
      liveUrl: 'https://example.com/snippet-shelf',
      repoUrl: 'https://github.com/yourusername/snippet-shelf',
    },
    {
      id: 'habit-journal',
      category: 'Side Project',
      index: '04',
      title: 'Quiet Habit Log',
      year: '2024',
      featured: true,
      summary:
        'Calm daily habit check-in with printable weekly review cards and gentle streak summaries — zero gamified noise.',
      problem:
        'Aggressive streak notifications create guilt instead of sustainable daily consistency.',
      approach:
        'Focused on calm typography, flexible weekly targets, and a clean print view for analog desk planning.',
      impact:
        'Helped maintain consistent reading, running, and coding routines across 40+ consecutive weeks.',
      tech: ['React', 'Vite', 'Express', 'Print CSS'],
      liveUrl: 'https://example.com/quiet-habit-log',
      repoUrl: 'https://github.com/yourusername/quiet-habit-log',
    },
  ],

  // ── 4. Experience ─────────────────────────────────────────────────────────
  experience: [
    {
      id: 'exp-1',
      role: 'Full-Stack Web Developer',
      company: 'Northstar Digital Studio',
      location: 'Remote',
      period: '2024 — Present',
      summary:
        'Building responsive client web applications, internal dashboards, and clean Express/Node.js APIs.',
      highlights: [
        'Architected a reusable React component library that sped up new feature delivery by ~35%.',
        'Designed RESTful Express services handling form workflows, authentication, and third-party webhooks.',
        'Improved Lighthouse performance scores from 68 to 97 across flagship client landing pages.',
      ],
    },
    {
      id: 'exp-2',
      role: 'Junior Frontend Engineer',
      company: 'Harborline Labs',
      location: 'Hybrid',
      period: '2022 — 2024',
      summary:
        'Collaborated with designers and backend engineers to ship accessible SaaS onboarding and reporting flows.',
      highlights: [
        'Rebuilt the account settings and billing views in React, reducing support tickets by 22%.',
        'Implemented keyboard shortcuts, dark mode support, and responsive layouts across desktop and mobile.',
        'Wrote clear technical documentation and mentored two summer engineering interns.',
      ],
    },
    {
      id: 'exp-3',
      role: 'Web Development Intern',
      company: 'Studio Kestrel',
      location: 'On-site',
      period: '2021 — 2022',
      summary:
        'Supported rapid prototyping, portfolio websites, and API integrations for small business clients.',
      highlights: [
        'Built 5 production client sites with semantic HTML, modern CSS, and lightweight JavaScript.',
        'Automated image optimization and deployment scripts using Node.js.',
      ],
    },
  ],

  // ── 5. Education ──────────────────────────────────────────────────────────
  education: [
    {
      id: 'edu-1',
      degree: 'B.S. in Computer Science',
      school: 'State University of Technology',
      period: '2018 — 2022',
      notes: 'Focus on Software Engineering, Human-Computer Interaction, and Web Systems.',
    },
  ],

  // ── 6. Skills ─────────────────────────────────────────────────────────────
  skills: [
    {
      index: '01',
      category: 'Frontend',
      description: 'Crafting calm, accessible, fast user interfaces.',
      items: ['React', 'JavaScript (ES6+)', 'TypeScript', 'HTML5 & Semantic Markup', 'Modern CSS', 'Responsive Design', 'Accessibility (a11y)'],
    },
    {
      index: '02',
      category: 'Backend & APIs',
      description: 'Simple, dependable Node.js services and clean contracts.',
      items: ['Node.js', 'Express.js', 'REST APIs', 'Authentication & JWT', 'SQL Basics', 'Validation & Error Handling'],
    },
    {
      index: '03',
      category: 'Tools & Workflow',
      description: 'Day-to-day utilities for shipping smoothly.',
      items: ['Git & GitHub', 'Vite', 'VS Code', 'Linux / CLI', 'Postman', 'Figma Handoff', 'CI/CD Basics'],
    },
    {
      index: '04',
      category: 'Core Strengths',
      description: 'How I approach teams, craft, and problem solving.',
      items: ['UI Simplicity', 'Clear Writing', 'Systems Thinking', 'Rapid Prototyping', 'Code Reviews', 'Self-Directed Learning'],
    },
  ],

  // ── 7. Hobbies & Outside Work ─────────────────────────────────────────────
  hobbies: [
    {
      id: 'hobby-1',
      title: 'Street & Everyday Photography',
      tag: 'Creative',
      icon: 'camera',
      description:
        'Walking around the city on slow weekends capturing quiet light, architecture, and everyday neighborhood scenes.',
      current: 'Currently shooting with a 35mm prime',
    },
    {
      id: 'hobby-2',
      title: 'Morning Running & Trails',
      tag: 'Outdoors',
      icon: 'compass',
      description:
        'Easy 5K–10K runs before work to clear my head, plus occasional weekend ridge hikes with friends.',
      current: 'Training for a steady sub-50min 10K',
    },
    {
      id: 'hobby-3',
      title: 'Pour-Over Coffee',
      tag: 'Craft',
      icon: 'coffee',
      description:
        'Dialing in light-roast single-origin beans with a V60 — part morning ritual, part tiny chemistry experiment.',
      current: 'Currently brewing washed Ethiopian beans',
    },
    {
      id: 'hobby-4',
      title: 'Reading & Writing Notes',
      tag: 'Learning',
      icon: 'book',
      description:
        'Non-fiction on design, biographies, and occasional sci-fi. I keep short book summaries to revisit good ideas.',
      current: 'Reading "The Design of Everyday Things"',
    },
  ],

  // ── 8. Goals & What's Next ────────────────────────────────────────────────
  goals: [
    {
      id: 'goal-1',
      horizon: 'Now · Short-Term',
      status: 'In progress',
      title: 'Ship 3 useful open-source utilities',
      description:
        'Release small, well-documented React and Node.js tools that solve real daily workflow friction.',
      milestones: [
        'Publish clean starter templates & docs',
        'Write concise build-in-public changelogs',
      ],
    },
    {
      id: 'goal-2',
      horizon: 'This Year · Mid-Term',
      status: 'Planned',
      title: 'Deepen system design & backend architecture',
      description:
        'Strengthen testing, observability, caching, and database modeling to own larger end-to-end systems.',
      milestones: [
        'Build a production-grade full-stack SaaS prototype',
        'Complete automated testing & deployment pipelines',
      ],
    },
    {
      id: 'goal-3',
      horizon: 'Long-Term · Vision',
      status: 'Ongoing',
      title: 'Lead product-minded engineering teams',
      description:
        'Bridge crisp design sensibility with dependable engineering — building software people genuinely enjoy using.',
      milestones: [
        'Mentor junior developers & share practical guides',
        'Stay curious and keep shipping small personal projects',
      ],
    },
  ],

  // ── 9. Closing Callout & Footer ───────────────────────────────────────────
  callout: {
    eyebrow: 'Looking ahead',
    heading: "Let's build something clear and useful.",
    description:
      'Whether you are hiring for a thoughtful developer, collaborating on a side project, or just want to trade notes — my inbox is always open.',
    buttonLabel: 'View printable résumé',
  },

  footer: {
    eyebrow: 'Email Alex',
    heading: "Tell me what you're working on.",
    copyrightName: 'Alex Rivera',
  },
};

export default profile;
