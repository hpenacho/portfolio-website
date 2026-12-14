export const person = {
  name:           'Hugo Penacho',
  initials:       'HP',
  role:           'Senior Technical Consultant',
  location:       'Portugal, Europe · Remote-first',
  email:          'workwithme@hugopenacho.com',
  github:         'https://github.com/hpenacho',
  linkedin:       'https://linkedin.com/in/hugopenacho',
  cvUrl:          '/hugo-penacho-cv.pdf',
  available:      true,
  availableLabel: 'Available now',
  openToRoles:    ['Solutions Engineering', 'Technical Consulting', 'AI Solutions & Automation'],
  roleLine:       'Senior Technical Consultant · Solutions Engineer',
  valueProp:      'I turn complex technical requirements into reliable solutions, integrations and intelligent automations.',
  tagline:        `Protecting your deadline by asking the hard questions two weeks early`,
  about: [
    "I work at the intersection of enterprise technology, customer needs and implementation. I started in software development at Siemens, building internal applications, before moving into technical consultancy at Textkernel (later acquired by Bullhorn), where I delivered SaaS implementations and integrations for enterprise customers.",

    "I'm particularly interested in simplifying complex processes through automation. I'm now building on my enterprise experience with hands-on work in AI agents, LLM integrations and intelligent workflow automation.",

    "Outside work, you'll find me surfing, scuba diving, practising yoga, or getting lost in a good book. I'm naturally curious and enjoy challenging myself, both in and out of work."
  ],
  heroQuote: {
    text:       'Hugo is a sharp and energetic consultant who brings structure and clarity to every task and project. He is the one to ask the right questions early, and makes sure expectations of stakeholders are aligned. [...] Beyond his technical skills, he is reliable and a great team-player.',
    author:     'Tonio Kellner',
    authorRole: 'Software Engineer, Textkernel',
  },
};

export const FeaturedContent = {
  replacedCredentialTitle: 'n8n Quickstart',
  sectionEyebrow: 'Credentials & Training',
  sectionHeading: 'Professional Development',
  sectionSummary: 'Selected course completions and technical training across AI, automation and integrations.',
  archiveHeading: 'Courses & Certificates',
  archiveSummary: 'A collection of course completions and technical training across AI, integrations and workflow automation.',
  featureAriaLabel: 'Featured n8n course and pathway achievements',
  badgeListAriaLabel: 'n8n course and pathway badges',
  eyebrow: 'Featured Training',
  heading: 'n8n Workflow Automation & AI',
  summary: 'Training across workflow design, API integrations, AI agents, testing and production-ready automation.',
  dateRange: 'November–December 2026',
  badgeCountLabel: 'badges',
  interactionHint: 'Select a badge to view details',
  completedLabel: 'Completed',
  verifyLabel: 'Verify on Accredible',
  missingUrlHint: 'Add this badge’s public Accredible URL in data/content.js',
  modalDismissHint: 'Click or swipe anywhere to return to the badges',
  badges: [
    {
      id: 'foundations',
      label: 'Foundations',
      typeLabel: 'Pathway',
      buttonLabel: 'View course details: Foundations Pathway',
      title: 'Foundations Pathway',
      kind: 'Pathway completion',
      completed: '28 November 2026',
      image: '/badges/n8n_FoundationsPathway.png',
      accredibleUrl: 'https://badges.n8n.io/56cd78b5-d514-4a6e-a2b0-1829bb3feabf',
      introduction: 'Pathway certification confirming full completion of all three n8n Foundations courses (Essentials, Integrations, In Practice). Validates the entire lifecycle of production-ready workflow orchestration:',
      sections: [
        {
          heading: 'Core & data',
          items: ['Data mapping, triggers, expressions, JSON, binary data, pagination, and Data Tables.'],
        },
        {
          heading: 'Integration',
          items: ['API integration, HTTP requests, webhooks, auth, conditional logic, and sub-workflows.'],
        },
        {
          heading: 'AI & reliability',
          items: ['AI Agents, testing, debugging, error handling, and monitoring.'],
        },
      ],
    },
    {
      id: 'quickstart',
      label: 'Quickstart',
      buttonLabel: 'View course details: Quickstart',
      title: 'n8n Quickstart (QS101)',
      kind: 'Course completion',
      completed: '19 November 2026',
      image: '/badges/n8n_Quickstart.png',
      accredibleUrl: 'https://badges.n8n.io/d2233eed-f50d-4bae-a8b7-e3327e48d6ca#acc.ZDlK21iy',
      introduction: 'Hands-on n8n certification in workflow automation. Core competencies validated:',
      sections: [
        {
          heading: 'Automation',
          items: ['Triggers, scheduling, HTTP requests, API integration, and API credentials.'],
        },
        {
          heading: 'Data',
          items: ['JSON transformation, splitting, merging, filtering, summarizing, and Data Tables.'],
        },
        {
          heading: 'Resilience',
          items: ['Error handling and error workflows.'],
        },
        {
          heading: 'AI agent development',
          items: ['Chat models, memory, tool connections, and system prompts.'],
        },
      ],
    },
    {
      id: 'essentials',
      label: 'Essentials',
      buttonLabel: 'View course details: Essentials',
      title: 'n8n101 — Essentials: Your First Workflows',
      kind: 'Course completion',
      completed: '21 November 2026',
      image: '/badges/n8n_Essentials.png',
      accredibleUrl: 'https://badges.n8n.io/88dad208-dd70-4bb5-8d58-78c79b8ee1ae',
      introduction: 'Built workflows in n8n and developed a practical understanding of how data moves between nodes. Learned to use triggers, expressions, data transformation and credentials to automate real-world tasks, establishing a foundation for building more advanced workflows and automation solutions.',
      sections: [],
    },
    {
      id: 'integrations',
      label: 'Integrations',
      buttonLabel: 'View course details: Integrations',
      title: 'n8n102 — Integrations: APIs & Connected Workflows',
      kind: 'Course completion',
      completed: '26 November 2026',
      image: '/badges/n8n_Integrations.png',
      accredibleUrl: 'https://badges.n8n.io/20f270d5-4684-486b-a64f-cb223d661721',
      introduction: 'Core competencies validated:',
      sections: [
        {
          heading: 'API & security',
          items: ['REST APIs, HTTP methods, OAuth2/Bearer Auth, and pagination.'],
        },
        {
          heading: 'Control flow',
          items: ['IF/Switch routing, Loop batching, modular Sub-workflows, and Error Triggers.'],
        },
        {
          heading: 'Data processing',
          items: ['Merging, aggregating, splitting, and transforming complex datasets.'],
        },
        {
          heading: 'Custom logic',
          items: ['Webhook-driven integrations and custom JavaScript/Python via the Code node.'],
        },
        {
          heading: 'Architecture',
          items: ['Secure credential management and persistent data storage with Data Tables.'],
        },
      ],
    },

    {
      id: 'in-practice',
      label: 'In Practice',
      buttonLabel: 'View course details: In Practice',
      title: 'n8n103 — In Practice: AI, Testing & Best Practices',
      kind: 'Course completion',
      completed: '28 November 2026',
      image: '/badges/n8n_InPracticeAI.png',
      accredibleUrl: 'https://badges.n8n.io/dba7d6e8-99c4-4942-bc4b-b7885dcf5209',
      introduction: 'Advanced n8n certification in AI-powered workflow design, systematic testing, and production architecture.',
      sections: [
        {
          heading: 'AI agents',
          items: ['Configuring Agent nodes, memory, tools, chains vs. agents, and context-aware prompt design.'],
        },
        {
          heading: 'Testing & debugging',
          items: ['Pinned/mock data, execution log inspection, Try/Catch error handling, and Error Workflows.'],
        },
        {
          heading: 'Production readiness',
          items: ['Modular sub-workflows, folders/tags, naming conventions, documentation, publishing, scheduling, version control, and monitoring/recovery.'],
        },
      ],
    },
    {
      id: 'agents',
      label: 'Introduction to Agents',
      buttonLabel: 'View course details: Introduction to Agents',
      title: 'n8n AI201: Introduction to Agents',
      kind: 'Course completion',
      completed: '1 December 2026',
      image: '/badges/n8n_IntroductionToAgents.png',
      accredibleUrl: 'https://badges.n8n.io/dba7d6e8-99c4-4942-bc4b-b7885dcf5209',
      introduction: 'End-to-end build of a production-ready AI agent using n8n.',
      sections: [
        {
          heading: 'Agent architecture',
          items: ['Workflows vs. autonomous agents.', 'Prompt engineering, system instructions, and skill creation.'],
        },
        {
          heading: 'Tools & integrations',
          items: ['Tools and MCP (Model Context Protocol) server integration.', 'Slack and Telegram agent integration.'],
        },
        {
          heading: 'Safety & operations',
          items: ['Human-in-the-Loop (HITL) approvals for destructive actions.', 'Agent debugging via session trace analysis.', 'Credential security and version rollback management.'],
        },
      ],
    },
  ],
};

export const credentials = [
    {
    title: 'AI Agents Course',
    issuer: 'Hugging Face',
    year: '2026',
    category: 'AI agents',
    description: 'Hands-on training in agent architecture, tool calling, LangGraph and agent evaluation.',
    mark: '🤗',
    certificateImage: '/certificateThumbnails/hugging-face-agents.webp',
    certificateUrl: 'https://huggingface.co/datasets/agents-course/certificates/resolve/main/certificates/spearhead-flow/2026-10-06.png',
  },
  {
    title: 'Introduction to MCP',
    issuer: 'Claude Academy by Anthropic',
    year: '2026',
    category: 'AI integrations',
    description: 'Model Context Protocol concepts, architecture and tool integrations.',
    mark: 'AI',
    certificateImage: '/certificateThumbnails/claude-mcp.webp',
    certificateUrl: 'https://academy.claude.com/verify/817f84da5cf62281330a56af997fe225',
  },
];
export const metrics = [
  { value: '100+',      label: 'Enterprise Clients',        icon: 'building',     detail: 'Including 8 Fortune 500 companies and 5 government agencies' },
  { value: '300+',      label: 'Customer Deliveries',       icon: 'package',      detail: 'AI-powered product rollouts and functionality updates' },
  { value: '70%', qualifier: 'Up to', label: 'Fewer Provisioning Errors', icon: 'shield-check', detail: 'Through validation tools and process automation' },
  { value: '30%', qualifier: 'Up to', label: 'Faster Delivery', icon: 'timer', detail: 'Through Jenkins automation and process improvements' },
];

export const experience = [
  {
    period:  'Jun 2024 - Jan 2026',
    role:    'Senior Technical Consultant',
    company: 'Bullhorn',
    logo:    '/logos/bullhorn_lightmode.svg',
    logoDark: '/logos/bullhorn_darkmode.svg',
    location:'Remote · Amsterdam, Netherlands',
    desc:    `𝐏𝐨𝐬𝐭-𝐉𝐮𝐧 𝟐𝟎𝟐𝟒 𝐚𝐜𝐪𝐮𝐢𝐬𝐢𝐭𝐢𝐨𝐧 𝐨𝐟 𝐓𝐞𝐱𝐭𝐤𝐞𝐫𝐧𝐞𝐥 𝐛𝐲 𝐁𝐮𝐥𝐥𝐡𝐨𝐫𝐧
 Continued to provision, configure, troubleshoot and deliver most Textkernel products as pre-acquisition, plus:
• Delivered new Bullhorn products, optimizing candidate matching & talent workflows on unified platform.

𝐇𝐢𝐠𝐡𝐥𝐢𝐠𝐡𝐭𝐬
• Successfully delivered AI-powered recruitment solutions for a portfolio of over 100 enterprise clients (incl. 8 Fortune 500, 16 Global 2000).
• Implemented and delivered tailored AI recruitment solutions for 5 government agencies, addressing unique public sector needs.
• Considerably reduced delivery time by up to 30% for key Textkernel products through improvements in provisioning processes (Jenkins) and cross-department process streamlining.
• Slashed user-made provisioning errors by up to 70% by implementing validation tools that enforce naming conventions and block invalid inputs. 
• Successfully finalized over 500 JIRA issues across internal operational enhancements and key customer requests.
• Completed over 300 customer product deliveries and functionality rollouts.

𝐂𝐨𝐫𝐞 𝐑𝐞𝐬𝐩𝐨𝐧𝐬𝐢𝐛𝐢𝐥𝐢𝐭𝐢𝐞𝐬
• Created parameterized Jenkins jobs for automated, customer-tailored Textkernel product deployments.
• Analyzed external customer systems and determined optimal service connections.
• Created technical designs, extensive documentation and oversaw project implementation.
• Managed communication and collaboration with customers and internal resources, ensuring successful project delivery.
• Troubleshot issues ranging from configuration errors to product issues on both ends.
• Worked collaboratively with cross-functional teams to continuously improve products and processes.
• Supported Pre-Sales and Customer Success teams with technical discovery, integration scoping, and requirements analysis.

`,
    tags:    ['XML', 'Python', 'Jenkins', 'API', 'SOAP', 'AI', 'AWS', 'Kibana', 'Grafana', 'Data Manipulation'],
  },
  {
    period:  'Jun 2022 - Jan 2026',
    role:    'Technical Consultant',
    company: 'Textkernel',
    logo:    '/logos/Textkernel.png',
    logoInvert: true,
    location:'Remote · Amsterdam, Netherlands',
    desc: `Company acquisition by Bullhorn, see above for full role details which remained largely unchanged.`,
    tags:    [],
  },
  {
    period:  'Feb 2021 - May 2022',
    role:    'Web Developer',
    company: 'Siemens',
    logo:    '/logos/Siemens.svg',
    location:'Remote · Lisbon, Portugal',
    desc: `• Developed internal web applications and software tools to support business operations.
• Improved maintainability of internal web apps by refactoring legacy code and resolving persistent bugs, reducing friction for future development
• Provided corrective maintenance on company applications to ensure smooth operations.
• Communicated directly with clients to gather feedback and helped to devise solutions that met their unique needs.
• Continuously developed strong problem-solving abilities and collaborated effectively with team members to ensure timely delivery of high-quality work.`,
    tags:    ['React', 'Node.js', 'Cypress', 'Jest', 'Typescript'],
  },
  {
    period:  'Nov 2020 - Jan 2021',
    role:    'Web Developer - Internship',
    company: 'Siemens',
    logo:    '/logos/Siemens.svg',
    location:'Remote · Lisbon, Portugal',
    desc: `• Successfully completed a 400-hour curricular internship over 3 months, which led to being hired for a full-time position.
• Demonstrated proficiency in Angular, .NET Core, and Microsoft SQL Server.
• Committed to continuous learning and contributed to key projects, demonstrating dedication to the organization's success.
• Communicated effectively with senior team members, providing regular progress updates and seeking feedback to ensure project success.`,
    tags:    ['MS SQL Server', 'Angular', 'Typescript', '.NET Core'],
  },
];

export const education = [
  {
    period:  'Jan 2021 - Dec 2021',
    role:    'Computer Programming',
    company: 'University of Helsinki',
    logo:    '/logos/universityhelsinki.png',
    logoInvert: true,
    location:'Remote · Finland',
    desc:    'M.E.R.N. Stack Course supported and accredited by the University of Helsinki.',
    tags:    ['React', 'Node.js', 'Express', 'MongoDB','Redux', 'Jest'],
  },
  {
    period:  'Sep 2019 - Jan 2021',
    role:    'IT Technologies and Programming Specialist',
    company: 'ATEC - Training Academy',
    logo:    '/logos/atec.png',
    logoInvert: true,
    location:'Portugal',
    desc:    'Completed a 1300-hour theory course + 400-hour internship, building academic projects while gaining hands-on experience in Java, C#, Microsoft SQL Server, networking, OOP, project management and more.',
    tags:    ['Object Oriented Programming', 'Algorithms', 'Java', 'C#','Microsoft SQL Server', 'Javascript', 'Git', 'HTML5', 'CSS3', 'Bootstrap', 'ASP.NET', 'WinForms / WebForms', 'Agile Scrum', 'UML', 'Computer Networking', 'Linux'],
  },
];

export const skills = [
  { category: 'Languages',       items: ['Python', 'Javascript', 'Typescript', 'Java', 'C#', 'SQL'] },
  { category: 'Frontend',        items: ['React', 'Next.js', 'Angular', 'HTML', 'CSS'] },
  { category: 'Backend & APIs',  items: ['REST', 'JSON', 'SOAP', 'Node.js', 'Data Manipulation', 'API Integration'] },
  { category: 'Data & Processing',items: ['Microsoft SQL Server', 'MongoDB', 'Elasticsearch', 'pandas', 'NumPy'] },
  { category: 'Infrastructure & Cloud',  items: ['Jenkins', 'AWS', 'Docker', 'Kubernetes', 'GitHub Actions', 'Vercel', 'CI/CD'] },
  { category: 'Practices',       items: ['Automation', 'SaaS Implementation', 'Data Processing', 'Design Documents', 'Software Implementation', 'Troubleshooting & Logging'] },
];

export const projects = [
  {
    name:     '(Placeholder) Starfield',
    tagline:  '(Placeholder) Open-source observability for small teams',
    desc:     '(Placeholder) A lightweight, self-hosted observability platform for teams tired of paying enterprise prices. Collects metrics, logs, and traces in one place. 1,200 GitHub stars, used by 60+ companies.',
    tags:     ['TypeScript', 'ClickHouse', 'React', 'OpenTelemetry'],
    emoji:    '🔭',
    liveUrl:  '#',
    githubUrl:'#',
    featured: true,
    caseStudy: {
      problem:  '(Placeholder) Small engineering teams get priced out of observability tooling the moment they scale past toy usage. A team of 8 paying $2k/mo for Datadog felt like a solved problem waiting to happen.',
      approach: '(Placeholder) Designed around three constraints: single-binary deploy, ClickHouse as the only dependency for query performance, and a UI that a non-observability engineer could navigate on day one.',
      outcome:  '(Placeholder) Reached 1,200 stars in 4 months, featured in a CNCF newsletter, and is now used by 60+ companies including two YC startups who replaced Datadog with it.',
    },
  },
  {
    name:     '(Placeholder) Noteify',
    tagline:  '(Placeholder) AI-powered writing assistant',
    desc:     '(Placeholder) Minimal note-taking app with semantic search, AI writing suggestions, and auto-tagging. Built in a weekend. Grew to 400 active users through word of mouth.',
    tags:     ['Next.js', 'OpenAI', 'Supabase', 'Vector DB'],
    emoji:    '📝',
    liveUrl:  '#',
    githubUrl:'#',
    featured: false,
  },
  {
    name:     '(Placeholder) GeoFlow',
    tagline:  '(Placeholder) Realtime geolocation stream visualiser',
    desc:     '(Placeholder) Visualise streaming geolocation data on a live map with clustering, heatmaps, and event replay. Built at TechCo, later open-sourced.',
    tags:     ['MapboxGL', 'WebSockets', 'Go', 'React'],
    emoji:    '🌐',
    liveUrl:  '#',
    githubUrl:'#',
    featured: false,
  },
  {
    name:     '(Placeholder) Fluxbot',
    tagline:  '(Placeholder) Slack incident-response assistant',
    desc:     '(Placeholder) Slack bot that triages on-call alerts, drafts incident timelines, and pages the right rotation. Saves ~30 min per incident.',
    tags:     ['Python', 'Slack API', 'PagerDuty', 'LLM'],
    emoji:    '🤖',
    liveUrl:  null,
    githubUrl:'#',
    featured: false,
  },
  {
    name:     '(Placeholder) cargo-diff',
    tagline:  '(Placeholder) Rust dependency auditor CLI',
    desc:     '(Placeholder) CLI tool that analyses Cargo.lock diffs across commits, highlighting breaking changes, license shifts, and known CVEs. 600+ stars on crates.io.',
    tags:     ['Rust', 'CLI', 'OSS', 'Security'],
    emoji:    '📦',
    liveUrl:  null,
    githubUrl:'#',
    featured: false,
  },
];

export const howIWork = [
{
    icon: '🎯',
    title: 'Focus on the "Why"',
    desc: 'I don\'t measure success by how much code I ship, but by how much friction I actually remove. I like to dig into the goal before we start building-sometimes a quick conversation can save us weeks of building the wrong thing.',
  },
  {
    icon: '🛡️',
    title: 'Guardrails, not hurdles',
    desc: 'I believe systems should be designed to catch us when we trip. I focus on building tools that handle the "obvious" mistakes automatically, so we can spend our energy on the interesting problems instead of worrying about common pitfalls.',
  },
  {
    icon: '🧭',
    title: 'Keep us aligned',
    desc: 'I enjoy being the link between what a customer needs and what the code actually does. I make sure everyone is on the same page from the start so we don\'t end up with surprises during Go-Live.',
  },
  {
    icon: '🤝',
    title: 'Strong opinions, loosely held',
    desc: 'I\'ll always bring a clear point of view to the table, but I\'m the first to pivot when I hear a better idea. I\'d much rather be proven wrong quickly than be right slowly, and I think the best work happens when we leave our egos at the door.',
  },
  {
    icon: '⚓',
    title: 'Catch it early',
    desc: 'I\'m a big fan of "boring" production environments. I try to validate ideas and find potential breaking points as early as possible, so that by the time we\'re ready to ship, we can all actually relax.',
  },
  {
    icon: '📜',
    title: 'Leave a trail',
    desc: 'I try to write for the "future me" and the next person who joins the project. Whether it\'s a quick doc or a clear log, I want to make sure my work is easy to follow so the team can keep moving without needing to ask me for directions.',
  }
];

export const recommendations = [
  {
    shortText: "Within a short period of time Hugo turned into a key player in my projects. He is one of my colleagues who makes things happen or get things done. [...] he is able to organize himself, to keep tasks on track, deliverables and milestones. This makes my life way easier.",
    name: 'Hasan Yilmaz',
    role: 'Senior Global Project Manager, Textkernel',
    initials: 'HY',
    color: 'gold',
    linkedinUrl: 'https://www.linkedin.com/in/hugopenacho/',
  },
  {
    shortText: "He has this rare ability to stay calm, ask the right questions, and quickly understand what people actually need - even when they struggle to explain it themselves. [...] Hugo is the kind of colleague who makes work easier, teams stronger, and results better.",
    name: 'Sheyan Sohrabi',
    role: 'Customer Success and AI Specialist, Bullhorn',
    initials: 'SS',
    color: 'coral',
    linkedinUrl: 'https://www.linkedin.com/in/hugopenacho/',
  },
  {
    shortText: "Having gone through that 'trial by fire' together, I can say with certainty that Hugo is as resilient as he is sharp. He has a remarkable ability to process and organize massive amounts of complex information with a meticulous eye for detail. [...] he doesn't just solve their tickets; he cares about their outcomes.",
    name: 'Abdelhamid Echaanani',
    role: 'Senior Technical Consultant, Textkernel',
    initials: 'AE',
    color: 'sage',
    linkedinUrl: 'https://www.linkedin.com/in/hugopenacho/',
  },
  {
    shortText: "Hugo consistently demonstrated great technical expertise, ensuring that every customer project was executed on time. [...] He has an impressive ability to convey complex technical concepts in a clear and understandable manner, making collaboration seamless and productive",
    name: 'Adeline Mani-Rajan',
    role: 'Technical Consultant, Professional Services',
    initials: 'AM',
    color: 'blue',
    linkedinUrl: 'https://www.linkedin.com/in/hugopenacho/',
  },
  {
    shortText: "Hugo is one of those people who really walks the talk - he excels in both his technical knowledge and execution. [...] He is meticulous, thoughtful when crafting solutions, and has a gift for explaining complex topics at all levels of understanding.",
    name: 'Elina Sulaiman',
    role: 'Technical Consultant, Textkernel',
    initials: 'ES',
    color: 'coral',
    linkedinUrl: 'https://www.linkedin.com/in/hugopenacho/',
  },
  {
    shortText: "When he commits to something, you can trust that he will follow through with dedication. Beyond his professional expertise, his warm personality and positive energy make him a really nice colleague. [...] Any team needs a Hugo!",
    name: 'Loes Verloop',
    role: 'Support Engineer, Textkernel',
    initials: 'LV',
    color: 'sage',
    linkedinUrl: 'https://www.linkedin.com/in/hugopenacho/',
  },
];