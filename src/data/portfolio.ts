import {
  BriefcaseBusiness,
  Boxes,
  CodeXml,
  Compass,
  Layers,
  Network,
  ShieldCheck,
  Sparkles,
  Target,
  UsersRound,
  Wrench,
  Building,
} from '@lucide/astro';

export const profile = {
  name: 'Amjad Hossain',
  title: 'Engineering Lead',
  description:
    'I design resilient systems, modernize legacy platforms, and lead engineering teams through complex technical changes.',
  github: 'https://github.com/AmjadHossainRahat',
  linkedin: 'https://www.linkedin.com/in/md-amjad-hossain-rahat',
  community: 'https://www.cse-pothik.com/',
};

export const navigation = [
  ['Home', '/'],
  ['Work', '/work/'],
  ['Thinking', '/thinking/'],
  ['Journey', '/journey/'],
  ['Writing', '/writing/'],
  ['About', '/about/'],
] as const;

export const capabilities = [
  ['Problem solving', '/work/', Wrench],
  ['Team leadership', '/thinking/#leadership', UsersRound],
  ['Security & reliability', '/thinking/#security', ShieldCheck],
  ['System design & architecture', '/work/banking-architecture/', Layers],
  ['AI-assisted engineering', '/thinking/#ai', Sparkles],
  ['Modernization & scale', '/work/trading-platform/', Boxes],
  ['Delivery & execution', '/journey/', Target],
] as const;

export const intents = [
  [
    'I’m hiring',
    'Experience, team leadership, and professional background.',
    '/journey/',
    BriefcaseBusiness,
  ],
  [
    'I’m a CTO or engineering leader',
    'Architecture decisions and engineering practices.',
    '/thinking/',
    Network,
  ],
  [
    'I have a business problem',
    'See how I approach migrations, integrations, and platform change.',
    '/work/',
    Building,
  ],
  [
    'I’m a software engineer',
    'Perspectives on architecture, AI, and secure delivery.',
    '/writing/',
    CodeXml,
  ],
] as const;

export const stages = [
  [
    'The Builder',
    'Systems programming, device integration, and performance.',
    CodeXml,
  ],
  [
    'The System Thinker',
    'Architecture, reusable services, and distributed systems.',
    Layers,
  ],
  [
    'The Engineering Lead',
    'Teams, standards, mentoring, and delivery.',
    UsersRound,
  ],
  [
    'The Modernization Architect',
    'Migration, platform change, and architecture advisory.',
    Compass,
  ],
] as const;
