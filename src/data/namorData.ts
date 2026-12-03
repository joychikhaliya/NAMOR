export type PageRoute =
  | '/'
  | '/about'
  | '/expertise'
  | '/services'
  | '/work'
  | '/approach'
  | '/team'
  | '/insights'
  | `/insights/${string}`
  | '/contact';

export interface HomeServiceTile {
  num: string;
  id: string;
  title: string;
  shortLabel: string;
  summary: string;
  accent: 'red' | 'blue' | 'burgundy' | 'navy';
  enquiryType: string;
}

export const HOME_SERVICE_TILES: HomeServiceTile[] = [
  {
    num: '01',
    id: 'game-testing',
    title: 'GAME TESTING',
    shortLabel: 'Game Testing & Playtesting',
    summary: 'Playtesting, gameplay evaluation and player feedback.',
    accent: 'red',
    enquiryType: 'Game Testing & Playtesting',
  },
  {
    num: '02',
    id: 'marketing',
    title: 'MARKETING',
    shortLabel: 'Marketing Solutions',
    summary: 'Campaigns, social media and promotional strategies.',
    accent: 'blue',
    enquiryType: 'Marketing Solutions',
  },
  {
    num: '03',
    id: 'community',
    title: 'COMMUNITY',
    shortLabel: 'Community Solutions',
    summary: 'Community building, management and engagement.',
    accent: 'burgundy',
    enquiryType: 'Community Management',
  },
  {
    num: '04',
    id: 'esports',
    title: 'ESPORTS',
    shortLabel: 'Esports Operations',
    summary: 'Tournament operations and competitive activations.',
    accent: 'navy',
    enquiryType: 'Esports Operations',
  },
  {
    num: '05',
    id: 'creator-network',
    title: 'CREATOR NETWORK',
    shortLabel: 'Creator Collaborations',
    summary: 'Influencer collaborations and creator campaigns.',
    accent: 'red',
    enquiryType: 'Creator Collaborations',
  },
];

export interface ExpertiseArea {
  num: string;
  title: string;
  description: string;
  capabilities: string[];
  accent: 'red' | 'blue' | 'burgundy' | 'navy';
}

export const EXPERTISE_AREAS: ExpertiseArea[] = [
  {
    num: '01',
    title: 'PLAYER UNDERSTANDING',
    description:
      'We focus on real-player insights and gameplay feedback to support better gaming experiences.',
    capabilities: [
      'Gameplay testing and evaluation.',
      'Player experience feedback.',
      'Gameplay mechanics assessment.',
      'Usability observations.',
    ],
    accent: 'red',
  },
  {
    num: '02',
    title: 'COMMUNITY DEVELOPMENT',
    description:
      'We help connect games with their audiences and support the development of engaged player communities.',
    capabilities: [
      'Community building.',
      'Discord management.',
      'Community moderation.',
      'Player engagement.',
      'Feedback collection.',
    ],
    accent: 'blue',
  },
  {
    num: '03',
    title: 'STRATEGIC VISIBILITY',
    description:
      'We support gaming brands in creating awareness through gaming-focused marketing and promotional initiatives.',
    capabilities: [
      'Social media strategy.',
      'Gaming content.',
      'Creative campaigns.',
      'Game promotion.',
      'Digital marketing initiatives.',
    ],
    accent: 'burgundy',
  },
  {
    num: '04',
    title: 'COMPETITIVE ENGAGEMENT',
    description:
      'We bring players together through esports, tournaments and gaming activations.',
    capabilities: [
      'Online and offline tournaments.',
      'Competitive gaming activations.',
      'Player and team engagement.',
      'Community tournaments.',
      'Esports campaigns.',
    ],
    accent: 'navy',
  },
];

export interface DetailedService {
  num: string;
  id: string;
  category: string;
  headlineLines: string[];
  description: string;
  services: string[];
  accent: 'red' | 'blue' | 'burgundy' | 'navy';
  enquiryType: string;
}

export const DETAILED_SERVICES: DetailedService[] = [
  {
    num: '01',
    id: 'game-testing',
    category: 'GAME TESTING & PLAYTESTING',
    headlineLines: [
      'BUILT BY DEVELOPERS.',
      'EXPERIENCED BY PLAYERS.',
      'IMPROVED THROUGH FEEDBACK.',
    ],
    description:
      'We connect game development teams with real players to gather practical gameplay insights and identify opportunities for improvement.',
    services: [
      'Gameplay Testing & Evaluation.',
      'Player Experience Feedback.',
      'Gameplay Mechanics Assessment.',
      'Bug & Issue Identification.',
      'Usability Observations.',
      'Structured Feedback Reports.',
    ],
    accent: 'red',
    enquiryType: 'Game Testing & Playtesting',
  },
  {
    num: '02',
    id: 'marketing',
    category: 'MARKETING SOLUTIONS',
    headlineLines: ['FROM FIRST IMPRESSION', 'TO LASTING COMMUNITY.'],
    description:
      'We craft gaming-native promotional strategies, content campaigns and social initiatives built around how modern players discover and share games.',
    services: [
      'Social Media Strategy & Management.',
      'Gaming Content & Creative Campaigns.',
      'Game Promotion & Awareness.',
      'Digital Marketing Initiatives.',
      'Campaign Execution.',
    ],
    accent: 'blue',
    enquiryType: 'Marketing Solutions',
  },
  {
    num: '03',
    id: 'community',
    category: 'COMMUNITY SOLUTIONS',
    headlineLines: ['BUILD CONNECTIONS.', 'STRENGTHEN COMMUNITIES.'],
    description:
      'We nurture active player spaces, structure moderation systems and keep communication flowing between communities and development teams.',
    services: [
      'Discord Community Management.',
      'Community Moderation.',
      'Player Engagement Activities.',
      'Community Growth Strategies.',
      'Feedback Collection & Communication.',
    ],
    accent: 'burgundy',
    enquiryType: 'Community Management',
  },
  {
    num: '04',
    id: 'esports',
    category: 'ESPORTS OPERATIONS',
    headlineLines: ['WHERE COMPETITION', 'MEETS CONNECTION.'],
    description:
      'We coordinate structured online and offline tournament operations and competitive activations designed to energise players and audiences.',
    services: [
      'Online & Offline Tournament Management.',
      'Competitive Gaming Activations.',
      'Player & Team Engagement.',
      'Community Tournaments.',
      'Esports Campaigns.',
    ],
    accent: 'navy',
    enquiryType: 'Esports Operations',
  },
  {
    num: '05',
    id: 'creator-collaborations',
    category: 'CREATOR COLLABORATIONS',
    headlineLines: ['CONNECT YOUR GAME', 'WITH INFLUENTIAL VOICES.'],
    description:
      'We align your title with authentic gaming voices and content creators to drive genuine discovery across streaming and video platforms.',
    services: [
      'Gaming Influencer Campaigns.',
      'Content Creator Partnerships.',
      'Promotional Collaborations.',
      'Creator-Led Game Awareness.',
      'Gaming Content Distribution.',
    ],
    accent: 'red',
    enquiryType: 'Creator Collaborations',
  },
];

export interface ProjectReference {
  slug: string;
  index: string;
  title: string;
  genreLabel: string;
  referenceStatus: string;
  summary: string;
  editableScopeNote: string;
  focusAreas: string[];
  accentColor: string;
  secondaryColor: string;
}

export const PROJECT_REFERENCES: ProjectReference[] = [
  {
    slug: 'block-blast',
    index: '01',
    title: 'Block Blast',
    genreLabel: 'Casual Puzzle Reference',
    referenceStatus: 'Company Profile Reference · Scope Placeholder',
    summary:
      'Featured in the Namor Global company profile as an industry reference point for accessible puzzle engagement and broad-audience mobile play dynamics.',
    editableScopeNote:
      'Editable project description placeholder: Detailed involvement notes, approved visual artwork, and confirmed scope parameters can be inserted here once permissions and deliverables are finalised.',
    focusAreas: [
      'Player accessibility & session loop observation',
      'Broad-audience community dynamics',
      'Mobile-first user experience context',
    ],
    accentColor: '#004ba8',
    secondaryColor: '#0e2e54',
  },
  {
    slug: 'indus',
    index: '02',
    title: 'Indus',
    genreLabel: 'South Asian Battle Royale Reference',
    referenceStatus: 'Company Profile Reference · Scope Placeholder',
    summary:
      'Referenced in the Namor Global profile within the context of South Asian gaming culture, competitive shooter communities, and regional player engagement.',
    editableScopeNote:
      'Editable project description placeholder: Specific playtesting context, community touchpoints, and official visual assets will be populated upon formal confirmation.',
    focusAreas: [
      'South Asian gaming community understanding',
      'Competitive player ecosystem context',
      'Regional creator & audience resonance',
    ],
    accentColor: '#b10100',
    secondaryColor: '#7f011f',
  },
  {
    slug: 'lila-project-black',
    index: '03',
    title: 'Lila Project Black',
    genreLabel: 'Tactical Action Reference',
    referenceStatus: 'Company Profile Reference · Scope Placeholder',
    summary:
      'Included in the Namor Global profile representing high-intensity shooter mechanics, iterative gameplay evaluation, and player-centric testing workflows.',
    editableScopeNote:
      'Editable project description placeholder: Confirmed project scope, permitted media stills, and non-confidential testing notes are reserved for verified documentation.',
    focusAreas: [
      'Core mechanics & combat feel assessment',
      'Structured player feedback workflows',
      'Competitive community alignment',
    ],
    accentColor: '#7f011f',
    secondaryColor: '#1a1a1a',
  },
  {
    slug: 'mukti',
    index: '04',
    title: 'Mukti',
    genreLabel: 'Narrative Adventure Reference',
    referenceStatus: 'Company Profile Reference · Scope Placeholder',
    summary:
      'Featured in the Namor Global profile highlighting story-driven South Asian game development, usability observation, and narrative player immersion.',
    editableScopeNote:
      'Editable project description placeholder: Narrative testing context, approved press imagery, and confirmed collaboration details will appear here once cleared for publication.',
    focusAreas: [
      'Player immersion & pacing observation',
      'Usability and narrative clarity feedback',
      'Regional storytelling audience insight',
    ],
    accentColor: '#0e2e54',
    secondaryColor: '#b10100',
  },
];

export const EXPERIENCE_BRINGS = [
  'Understanding of gaming audiences.',
  'Practical playtesting exposure.',
  'Experience with gaming communities.',
  'Familiarity with competitive gaming ecosystems.',
  'Understanding of gaming-focused execution.',
];

export interface ApproachStage {
  num: string;
  title: string;
  description: string;
  focusTag: string;
}

export const APPROACH_STAGES: ApproachStage[] = [
  {
    num: '01',
    title: 'DISCOVER',
    description:
      'We begin by understanding your game, brand, target audience, requirements and project objectives.',
    focusTag: 'Alignment & Context',
  },
  {
    num: '02',
    title: 'STRATEGISE',
    description:
      'We identify the relevant services, define the scope of work and establish an execution plan.',
    focusTag: 'Scope & Blueprint',
  },
  {
    num: '03',
    title: 'EXECUTE',
    description:
      'Our team works on the agreed activities, whether they involve playtesting, marketing, community management, esports or creator collaborations.',
    focusTag: 'Ecosystem Delivery',
  },
  {
    num: '04',
    title: 'EVALUATE',
    description:
      'We review execution, gather relevant feedback and assess the observations against the agreed objectives.',
    focusTag: 'Player & Channel Review',
  },
  {
    num: '05',
    title: 'OPTIMISE',
    description:
      'We identify opportunities for improvement and refine the approach based on project feedback and requirements.',
    focusTag: 'Iterative Refinement',
  },
];

export interface TeamMember {
  name: string;
  role: string;
  initials: string;
  accent: 'red' | 'blue' | 'burgundy';
  photoUrl: string;
  photoPosition: string;
  linkedin?: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'AYUSH KUMAR',
    role: 'Founder',
    initials: 'AK',
    accent: 'red',
    photoUrl: '/assets/aistudio/file_00000000f08c81f4b41c11feb4b7746a_33d5d3d9.png',
    photoPosition: '50% 62%',
  },
  {
    name: 'MEHUL PAREEK',
    role: 'Co-Founder',
    initials: 'MP',
    accent: 'blue',
    photoUrl: '/assets/aistudio/IMG20261101164842_fa0c5ffe.jpg',
    photoPosition: '52% 28%',
  },
  {
    name: 'RITIKA GUPTA',
    role: 'Marketing & Creative Lead',
    initials: 'RG',
    accent: 'burgundy',
    photoUrl: '/assets/aistudio/IMG20261031175439_f08807ea.jpg',
    photoPosition: '50% 46%',
  },
  {
    name: 'ATHARVA SINGH',
    role: 'Community & Social Media Associate',
    initials: 'AS',
    accent: 'red',
    photoUrl: '/assets/aistudio/enhanced_4K_a8e337be.png',
    photoPosition: '50% 18%',
  },
  {
    name: 'JOY CHIKHALIYA',
    role: 'Technical Operations Associate',
    initials: 'JC',
    accent: 'blue',
    photoUrl: '/assets/aistudio/1000092899_1e7bfd80.jpg',
    photoPosition: '52% 20%',
  },
];

export const INSIGHT_CATEGORIES = [
  'All Topics',
  'Gaming Industry Insights',
  'Game Development & Playtesting',
  'Community & Marketing',
  'Esports & Competitive Gaming',
  'Namor Global Updates',
] as const;

export type InsightCategory = (typeof INSIGHT_CATEGORIES)[number];

export interface InsightTopic {
  slug: string;
  index: string;
  title: string;
  category: Exclude<InsightCategory, 'All Topics'>;
  statusLabel: string;
  readTimeEstimate: string;
  summary: string;
  editorialOutline: {
    heading: string;
    body: string;
  }[];
  keyQuestions: string[];
}

export const INSIGHT_TOPICS: InsightTopic[] = [
  {
    slug: 'why-player-feedback-matters-in-game-development',
    index: '01',
    title: 'Why Player Feedback Matters in Game Development',
    category: 'Game Development & Playtesting',
    statusLabel: 'Proposed Editorial Topic',
    readTimeEstimate: 'Editorial Brief',
    summary:
      'Exploring how structured observation and real-player perspectives help development teams spot friction early and strengthen core gameplay loops.',
    editorialOutline: [
      {
        heading: 'Closing the Gap Between Builder Assumptions and Player Reality',
        body: 'Developers live inside their mechanics for months or years. Bringing fresh players into structured playtesting sessions reveals where onboarding, pacing, or visual clarity diverge from design intent.',
      },
      {
        heading: 'Turning Qualitative Impressions into Actionable Signals',
        body: 'Raw reactions alone are noisy. Organising observations across usability, mechanics feel, and progression clarity turns player commentary into practical guidance for studio teams.',
      },
      {
        heading: 'Continuous Validation Across Milestones',
        body: 'Integrating player feedback iteratively—from early vertical slices through pre-launch builds—reduces late-stage surprises and supports stronger player retention.',
      },
    ],
    keyQuestions: [
      'When should external players first experience an early build?',
      'How do studios separate isolated preferences from systemic usability issues?',
      'What makes a feedback report genuinely useful for designers and engineers?',
    ],
  },
  {
    slug: 'building-gaming-communities-that-keep-players-engaged',
    index: '02',
    title: 'Building Gaming Communities That Keep Players Engaged',
    category: 'Community & Marketing',
    statusLabel: 'Proposed Editorial Topic',
    readTimeEstimate: 'Editorial Brief',
    summary:
      'Examining the foundations of healthy player spaces, consistent moderation, and meaningful two-way communication between studios and fans.',
    editorialOutline: [
      {
        heading: 'Beyond Announcement Channels',
        body: 'Player communities thrive when spaces feel participatory rather than purely promotional. Structured Discord architecture and clear community rituals invite sustained conversation.',
      },
      {
        heading: 'Moderation as Ecosystem Stewardship',
        body: 'Safe, welcoming environments require thoughtful rules, responsive moderation, and fair escalation pathways so competitive energy stays constructive.',
      },
      {
        heading: 'Listening Loops That Build Trust',
        body: 'Collecting community sentiment and closing the loop transparently shows players their voice matters—strengthening advocacy before and after launch.',
      },
    ],
    keyQuestions: [
      'How do you keep a Discord server active between major game updates?',
      'What separates healthy community moderation from over-policing?',
      'How should player feedback be surfaced back to studio stakeholders?',
    ],
  },
  {
    slug: 'the-role-of-playtesting-in-improving-player-experience',
    index: '03',
    title: 'The Role of Playtesting in Improving Player Experience',
    category: 'Game Development & Playtesting',
    statusLabel: 'Proposed Editorial Topic',
    readTimeEstimate: 'Editorial Brief',
    summary:
      'A closer look at gameplay mechanics assessment, usability observations, and how disciplined playtesting refines player experience.',
    editorialOutline: [
      {
        heading: 'Evaluating Mechanics Under Real Play Conditions',
        body: 'Controlled internal QA verifies stability, while dedicated playtesting examines how real players interpret controls, UI cues, and risk-reward loops.',
      },
      {
        heading: 'Spotting Friction Before Public Launch',
        body: 'Observing hesitation points, misunderstood objectives, and difficulty spikes enables targeted tuning before wider audiences form first impressions.',
      },
      {
        heading: 'Aligning Testing Goals With Game Genre',
        body: 'A mobile puzzle title demands different observation protocols than a tactical shooter or narrative adventure—tailoring sessions to genre expectations is critical.',
      },
    ],
    keyQuestions: [
      'What distinguishes functional bug hunting from player experience playtesting?',
      'How should playtest cohorts reflect the target regional audience?',
      'Which gameplay friction points most often go unnoticed internally?',
    ],
  },
  {
    slug: 'how-gaming-brands-can-build-meaningful-visibility',
    index: '04',
    title: 'How Gaming Brands Can Build Meaningful Visibility',
    category: 'Gaming Industry Insights',
    statusLabel: 'Proposed Editorial Topic',
    readTimeEstimate: 'Editorial Brief',
    summary:
      'Understanding why gaming audiences respond to authenticity, creator alignment, and culturally grounded storytelling over generic ad templates.',
    editorialOutline: [
      {
        heading: 'Speaking the Language of Players',
        body: 'Gaming audiences quickly tune out generic corporate messaging. Campaigns grounded in real gameplay moments and community culture earn genuine attention.',
      },
      {
        heading: 'Integrating Social, Content, and Creator Voices',
        body: 'Visibility compounds when owned social channels, creative assets, and trusted content creators reinforce a coherent identity.',
      },
      {
        heading: 'Sustaining Momentum Beyond Launch Week',
        body: 'Long-term brand presence comes from consistent storytelling, community activations, and adapting creative formats to evolving platform habits.',
      },
    ],
    keyQuestions: [
      'Why do traditional non-gaming ad playbooks often underperform with players?',
      'How can emerging studios balance organic community growth with creator collaborations?',
      'What role does regional cultural context play in South Asian gaming campaigns?',
    ],
  },
  {
    slug: 'the-growing-connection-between-esports-and-gaming-communities',
    index: '05',
    title: 'The Growing Connection Between Esports and Gaming Communities',
    category: 'Esports & Competitive Gaming',
    statusLabel: 'Proposed Editorial Topic',
    readTimeEstimate: 'Editorial Brief',
    summary:
      'Analysing how grassroots tournaments, competitive activations, and team engagement unite everyday players and dedicated competitors.',
    editorialOutline: [
      {
        heading: 'Grassroots Competition as Community Catalyst',
        body: 'Well-run community tournaments give everyday players a reason to squad up, practice together, and rally around shared milestones.',
      },
      {
        heading: 'Connecting Online Qualifiers and Live Experiences',
        body: 'Thoughtful tournament operations bridge accessible online brackets with memorable offline activations that deepen player loyalty.',
      },
      {
        heading: 'Sustaining Competitive Ecosystems Responsibly',
        body: 'Clear rulesets, responsive administration, and fair communication turn one-off events into recurring pillars of a game’s community calendar.',
      },
    ],
    keyQuestions: [
      'How can community tournaments support titles outside traditional tier-one esports?',
      'What operational details make or break a player’s tournament experience?',
      'How do esports activations feed back into long-term community retention?',
    ],
  },
];

export const ENQUIRY_OPTIONS = [
  'Game Testing & Playtesting',
  'Marketing Solutions',
  'Community Management',
  'Esports Operations',
  'Creator Collaborations',
  'Business Partnerships',
] as const;

export const WHATSAPP_NUMBER_E164 = '918949328142';
export const WHATSAPP_DISPLAY_NUMBER = '+91 894 932 8142';

export function buildWhatsAppUrl(text?: string): string {
  if (!text) return `https://wa.me/${WHATSAPP_NUMBER_E164}`;
  return `https://wa.me/${WHATSAPP_NUMBER_E164}?text=${encodeURIComponent(text)}`;
}

