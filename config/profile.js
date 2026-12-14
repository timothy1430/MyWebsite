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
    name: 'Ariel Capulong',
    firstName: 'Timothy',
    // handle: '@atemmmc_',
    greeting: "Hey, I'm Riel.",
    headlineLines: ['I build custom web app', 'solutions and tools.'],
    bio: 'Web App developer focused on clean interfaces, reliable Node.js backends, and practical products. I care about simplicity, fast experiences, and providing solutions to everyday problems.',
    roles: ['Developer', 'Builder', 'Learner'],
    location: 'Manila, PH',
    availability: 'Open to full-time roles & commissions',
    email: 'temcapulong@gmail.com',
    website: 'atem.com',
    primaryCta: 'Projects',
    secondaryCta: 'Say hello',
  },

  // ── 2. Social & External Links ────────────────────────────────────────────
  socials: [
    { label: 'GitHub', href: 'https://github.com/timothy1430', handle: 'github.com/timothy1430' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/timothy-capulong-324289404/', handle: 'linkedin.com/in/timothy-capulong-324289404/' },
  ],

  // ── 3. Projects ───────────────────────────────────────────────────────────
  projects: [
    {
      id: 'qr-registration-System',
      category: 'Web App',
      index: '01',
      title: 'QR Registration System',
      year: '2026',
      featured: true,
      summary:
        'A Registration System built for events that generates a QR Code that acts as the registrants pass/ticket.',
      problem:
        'Manual registration with pen and paper was too costly and inefficient for the events management company.',
      approach:
        'Built a Registration System that generates QR Codes which gets sent to the attendees emails which acts as a ticket/pass.',
      impact:
        'Improved the flow of registering and checking in to the events handled by the company.',
      tech: ['MySQL','Express', 'Node.js', 'React',],
    },
    {
      id: 'kt-inventory-system',
      category: 'Full-Stack',
      index: '02',
      title: 'KTIS',
      year: '2026',
      featured: true,
      summary:
        'Developed an Inventory System for a restaurant.',
      problem:
        'The restaurant was using legacy excel spreadsheets that were too big to maintain and track.',
      approach:
        'Designed an user-friendly and fast inventory system to modernize business process.',
      impact:
        'Monitoring their inventory process was streamlined and made efficient.',
      tech: ['MySQL','Express', 'Node.js', 'React',],
      // liveUrl: 'https://example.com/ledgerlight',
      // repoUrl: 'https://github.com/yourusername/ledgerlight',
    },
    {
      id: 'e-commerce',
      category: 'Freelance',
      index: '03',
      title: 'Art of Kavius E-Commerce',
      year: '2026',
      featured: true,
      summary:
        'A shopify like e-commerce web app that acts as a online shop and a personal website for a arts and crafts client.',
      problem:
        'Client was using manual encoding through google forms and google sheets and decided to make a website for them.',
      approach:
        'Focused on simplicity and aesthetics while providing essential features to streamline the business process.',
      impact:
        'Streamlined the business process such as putting everything in the web app such as online shop, inventory management, and processing of orders.',
      tech: ['MySQL','Express', 'Node.js', 'React',],

    },
    {
      id: 'thesis1',
      category: 'Thesis',
      index: '04',
      title: 'Docutrack : A Hybrid Cryptographically secured Web-Based Framework',
      year: '2026',
      featured: true,
      summary:
        'An automated, web-based academic document issuance, verification, and duplication detection system engineered',
      problem:
        'Schoolworks are often being copied by one another, sometimes students just download their friends files and instantly submit.',
      approach:
        'Document provenance and non-repudiation are enforced by converting issuance metadata into a deterministic canonical JSON header signed with the instructors private RSA key.',
      impact:
        'Addressed the longstanding challenges of document duplication, tampering, and authenticity verification within academic submission systems.',
      tech: ['Python','FastAPI', 'SQLite', 'React', 'AES-256', 'SHA-256', 'RSA'],

    },
    // {
    //   id: 'thesis2',
    //   category: 'School',
    //   index: '5',
    //   title: 'SaveMe! Real-Time Vehicular Accident Detection',
    //   year: '2026',
    //   featured: true,
    //   summary:
    //     'A shopify like e-commerce web app that acts as a online shop and a personal website for a arts and crafts client.',
    //   problem:
    //     'Client was using manual encoding through google forms and google sheets and decided to make a website for them.',
    //   approach:
    //     'Focused on simplicity and aesthetics while providing essential features to streamline the business process.',
    //   impact:
    //     'Streamlined the business process such as putting everything in the web app such as online shop, inventory management, and processing of orders.',
    //   tech: ['MySQL','Express', 'Node.js', 'React',],

    // },
  ],

  // ── 4. Experience ─────────────────────────────────────────────────────────
  experience: [
    {
      id: 'exp-2',
      role: 'Systems Developer',
      company: 'KaTunyings',
      location: 'Remote • Part-Time',
      period: 'November 2026 — Present',
      summary:
        'Developing custom ERP systems to streamline the business operational proccesses.',
      highlights: [
        'Developing an ERP System that is split into modules.',
        'Improving workflow and modernizing the business process.',
        'Communicated with different department heads in order to align goals.',
      ],
    },
    {
      id: 'exp-1',
      role: 'Full-Stack Web Developer',
      company: 'Outboxmedia Powerhouse Corporations',
      location: 'On-Site • Internship',
      period: 'April 2026 — November 2026',
      summary:
        'Building responsive client web applications, internal dashboards, and clean Express/Node.js APIs.',
      highlights: [
        'Created multiple registration systems to streamline client events.',
        'Designed websites that provides a strong and intended goal.',
        'Participated in client meetings to bridge technical language barriers.',
      ],
    },
  ],

  // ── 5. Education ──────────────────────────────────────────────────────────
  education: [
    {
      id: 'edu-1',
      degree: 'Bachlor of Science in Computer Science',
      school: 'FEU Tech Institute of Technology',
      period: '2020 — 2026',
      notes: 'Focused on Software Engineering, Algorithms, and Web Systems.',
    },
    {
      id: 'edu-2',
      degree: 'Senior High School',
      school: 'Far Eastern University Manila',
      period: '2018 — 2020',
      notes: 'Pursued the Science, Technology, Engineering, and Mathematics (STEM Track).',
    },
    {
      id: 'edu-3',
      degree: 'Preschool to Junior High School',
      school: 'Philippine School Doha',
      period: '2007 — 2018',
      // notes: 'Pursued the Science, Technology, Engineering, and Mathematics (STEM Track).',
    },
  ],

  // ── 6. Skills ─────────────────────────────────────────────────────────────
  skills: [
    {
      index: '01',
      category: 'Frontend',
      description: 'Crafting calm, accessible, fast user interfaces.',
      items: ['React', 'JavaScript', 'TypeScript', 'HTML5 & Semantic Markup', 'Modern CSS', 'Responsive Design', 'Accessibility', 'Libraries and Frameworks'],
    },
    {
      index: '02',
      category: 'Backend & APIs',
      description: 'Simple, dependable Node.js services and clean contracts.',
      items: ['Node.js', 'Express.js', 'Java', 'C++', 'Python', 'PHP', 'CRUD', 'Authentication', 'SQL Basics', 'Validation & Error Handling'],
    },
    {
      index: '03',
      category: 'Tools & Workflow',
      description: 'Day-to-day utilities for shipping smoothly.',
      items: ['Git & GitHub', 'AI Tools', 'VS Code/Antigravity', 'CLI', 'Mailjet', 'Hostinger', 'Gemini', 'Obisidian'],
    },
    {
      index: '04',
      category: 'Core Strengths',
      description: 'How I approach teams, craft, and problem solving.',
      items: ['UI Simplicity', 'Clear Goals', 'Innovative Solutions', 'Rapid Prototyping', 'Code Reviews', 'Modularity'],
    },
  ],

  // ── 7. Hobbies & Outside Work ─────────────────────────────────────────────
  hobbies: [
    {
      id: 'hobby-1',
      title: 'Gaming',
      tag: 'Entertainment',
      icon: 'computer',
      description:
        'Playing computer games in my free time to ease the stress.',
      current: 'Currently rolling on Valorant and Deadlock',
    },
    {
      id: 'hobby-2',
      title: 'Coding',
      tag: 'Programming',
      icon: 'code',
      description:
        'Putting my ideas into life whenever by coding when I am motivated.',
      current: 'Managing clients needs.',
    },
    {
      id: 'hobby-3',
      title: 'Photography',
      tag: 'creative',
      icon: 'Camera',
      description:
        'Capturing the best moments in life and appreciating the beauty of life.',
      current: 'Taking pictures of everyday life.',
    },
    {
      id: 'hobby-4',
      title: 'Exploring',
      tag: 'freewill',
      icon: 'boots',
      description:
        'Exploring and trying out new things in general.',
      current: 'Trying to learn pickleball.',
    },
  ],

  // ── 8. Goals & What's Next ────────────────────────────────────────────────
  goals: [
    {
      id: 'goal-1',
      horizon: 'Now · Mid-Term',
      status: 'Planned',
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
      horizon: 'Now · Short-Term',
      status: 'In progress',
      title: 'Deepen system design & backend architecture',
      description:
        'Strengthen testing, observability, caching, and database modeling to own larger end-to-end systems.',
      milestones: [
        'Build a production-grade full-stack SaaS prototype',
        'Complete automated testing & deployment pipelines',
      ],
    },
    // {
    //   id: 'goal-3',
    //   horizon: 'Long-Term · Vision',
    //   status: 'Ongoing',
    //   title: 'Lead product-minded engineering teams',
    //   description:
    //     'Bridge crisp design sensibility with dependable engineering — building software people genuinely enjoy using.',
    //   milestones: [
    //     'Mentor junior developers & share practical guides',
    //     'Stay curious and keep shipping small personal projects',
    //   ],
    // },
  ],

  // ── 9. Closing Callout & Footer ───────────────────────────────────────────
  callout: {
    eyebrow: 'Looking ahead',
    heading: "Let's build something clear and useful.",
    description:
      'Whether you are hiring for a thoughtful developer, need a web app developed, my inbox is always open.',
    buttonLabel: 'View printable résumé',
  },

  footer: {
    eyebrow: 'Email Alex',
    heading: "Tell me what you're working on.",
    copyrightName: 'Alex Rivera',
  },
};

export default profile;
