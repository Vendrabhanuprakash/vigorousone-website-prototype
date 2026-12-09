/**
 * Verbatim original content extracted from https://vigorousone.com/ and https://www.vigorousone.com/careers
 * Strictly preserved without rewriting, summarizing, or inventing business claims.
 */

export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface StatItem {
  value: string;
  numericTarget: number;
  suffix: string;
  label: string;
}

export interface CapabilityItem {
  id: string;
  title: string;
  description: string;
  iconName: 'puzzle' | 'users' | 'compass' | 'trending-up';
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconName: 'globe' | 'shield-check' | 'cpu' | 'lightbulb' | 'scale';
  approachFocus: string[];
  engagementContext: string;
}

export interface WorkflowStep {
  stepNumber: number;
  label: string;
  description: string;
  consultingFocus: string;
}

export interface EcosystemNode {
  id: string;
  label: string;
  roleSummary: string;
  interactionModel: string;
}

export interface SolvePillar {
  number: string;
  title: string;
  description: string;
  iconName: 'target' | 'layers' | 'handshake';
}

export interface InsightItem {
  id: string;
  category: 'Strategy' | 'Expertise' | 'Delivery' | 'Outcomes';
  title: string;
  excerpt: string;
  readTime: string;
  editorialOverview: string[];
}

export interface CareerListing {
  id: string;
  type: 'Internship' | 'Job';
  department: string;
  title: string;
  description: string;
  applyEmail: string;
  mailtoHref: string;
}

export const BRAND_IDENTITY = {
  name: 'VigorousONE',
  tagline: 'One-Stop Solution for Complex Business Challenges',
  email: 'connect@vigorousone.com',
  careersEmail: 'hr@vigorousone.com',
  linkedInUrl: 'https://linkedin.com',
  copyrightYear: 2026,
  copyrightText: '© 2026 VigorousONE. All rights reserved.',
} as const;

export const NAV_LINKS: NavItem[] = [
  { label: 'Home', href: '#top', sectionId: 'top' },
  { label: 'About', href: '#about', sectionId: 'about' },
  { label: 'Services', href: '#services', sectionId: 'services' },
  { label: 'Approach', href: '#approach', sectionId: 'approach' },
  { label: 'Insights', href: '#insights', sectionId: 'insights' },
  { label: 'Careers', href: '#careers', sectionId: 'careers' },
  { label: 'Contact', href: '#contact', sectionId: 'contact' },
];

export const HERO_CONTENT = {
  eyebrow: 'One-Stop Solution for Complex Business Challenges',
  headline: 'Your One-Stop Solution Provider for Complex Business Challenges',
  description:
    "VigorousONE solves complex business challenges across sectors and geographies by leveraging curated experts, proven solutions, and relevant use cases — with an outcome-oriented approach so clients don't need to navigate through evaluating multiple solutions or engaging several consulting, software, or system integration teams.",
  primaryCta: 'Start a Conversation',
  secondaryCta: 'Submit a Challenge or Outcome',
  microTags: [
    'Curated Experts',
    'Outcome-Oriented',
    'Cross-Sector',
    'Consulting-Led Delivery',
    'Global Reach',
  ],
} as const;

export const COMPANY_STATS: StatItem[] = [
  { value: '50+', numericTarget: 50, suffix: '+', label: 'Transformation Engagements' },
  { value: '12', numericTarget: 12, suffix: '', label: 'Industry Sectors' },
  { value: '8+', numericTarget: 8, suffix: '+', label: 'Countries Served' },
  { value: '95%', numericTarget: 95, suffix: '%', label: 'Outcome Achievement Rate' },
];

export const ABOUT_CONTENT = {
  eyebrow: 'Who We Are',
  headline: 'One Partner. Every Solution. Better Outcomes.',
  description:
    "VigorousONE is the one-stop solution provider for complex business challenges across sectors and geographies. By leveraging curated experts, proven solutions, and relevant use cases with an outcome-oriented approach, we ensure clients don't need to navigate through evaluating several solutions or engage multiple teams.",
} as const;

export const ABOUT_CARDS: CapabilityItem[] = [
  {
    id: 'one-stop-solution',
    title: 'One-Stop Solution',
    description:
      'A single partner for complex business challenges across sectors and geographies — eliminating the need to evaluate and coordinate multiple consulting, software, or system integration teams.',
    iconName: 'puzzle',
  },
  {
    id: 'curated-expertise',
    title: 'Curated Expertise',
    description:
      "Leveraging curated experts, proven solutions, and relevant use cases so clients don't navigate the solution landscape alone — we bring the right expertise to every engagement.",
    iconName: 'users',
  },
  {
    id: 'consulting-led-delivery',
    title: 'Consulting-Led Delivery',
    description:
      'Solutions are strategized, architected, and arrived through a consulting-led delivery approach — led by Industry Leaders and a core team of experts for the best outcomes.',
    iconName: 'compass',
  },
  {
    id: 'outcome-oriented-value',
    title: 'Outcome-Oriented Value',
    description:
      'Every engagement is anchored to measurable outcomes at reasonable commercials — ensuring clients receive the best value without the overhead of traditional consulting models.',
    iconName: 'trending-up',
  },
];

export const SERVICES_HEADER = {
  eyebrow: 'What We Do',
  headline: 'Comprehensive Solutions, Delivered Differently',
  description:
    'Our services span the full transformation lifecycle — strategized, architected, and delivered through a consulting-led approach by Industry Leaders and core experts, at reasonable commercials.',
} as const;

export const SERVICE_CARDS: ServiceItem[] = [
  {
    id: 'cross-sector-business-solutions',
    number: '01',
    title: 'Cross-Sector Business Solutions',
    description:
      "Delivering integrated solutions across industries and geographies — from strategy through execution — so clients don't need to engage multiple vendors for complex, multi-dimensional challenges.",
    iconName: 'globe',
    approachFocus: [
      'Unified accountability from initial strategy through full execution',
      'Cross-sector experience applied across diverse regulatory and regional landscapes',
      'Elimination of fragmented multi-vendor handoffs',
    ],
    engagementContext:
      'Designed for organizations addressing multi-dimensional operational or market challenges spanning multiple geographies or business units.',
  },
  {
    id: 'program-execution-outcome-assurance',
    number: '02',
    title: 'Program Execution & Outcome Assurance',
    description:
      'Ensuring complex programs deliver their intended outcomes through disciplined governance, risk management, and continuous alignment between strategy and execution.',
    iconName: 'shield-check',
    approachFocus: [
      'Disciplined program governance led by Industry Leaders',
      'Proactive enterprise risk management across delivery milestones',
      'Continuous alignment between strategic goals and operational execution',
    ],
    engagementContext:
      'Structured for high-stakes initiatives where fragmented execution or shifting scope threatens intended business outcomes.',
  },
  {
    id: 'digital-ai-enabled-modernization',
    number: '03',
    title: 'Digital & AI-Enabled Modernization',
    description:
      'Accelerating modernization through curated digital platforms, data intelligence, and AI capabilities — architected and delivered by domain experts with proven use cases.',
    iconName: 'cpu',
    approachFocus: [
      'Curated digital platforms matched to proven use cases',
      'Data intelligence and AI capabilities architected by domain experts',
      'Pragmatic modernization anchored to measurable outcomes',
    ],
    engagementContext:
      'Built for enterprises modernizing legacy workflows without spending months evaluating competing software and AI vendors.',
  },
  {
    id: 'collaborative-innovation-solution-building',
    number: '04',
    title: 'Collaborative Innovation & Solution Building',
    description:
      'Co-creating solutions by bringing together curated experts, emerging technologies, and proven methodologies — ensuring clients benefit from the best thinking without the burden of evaluation.',
    iconName: 'lightbulb',
    approachFocus: [
      'Direct collaboration between Industry Leaders, innovators, and client teams',
      'Integration of emerging technologies with proven delivery methodologies',
      'Solution co-creation without vendor evaluation overhead',
    ],
    engagementContext:
      'Tailored for complex problems requiring tailored solution architecture rather than off-the-shelf templates.',
  },
  {
    id: 'governance-risk-compliance',
    number: '05',
    title: 'Governance, Risk & Compliance',
    description:
      'Establishing robust governance frameworks and managing enterprise risk across transformation initiatives — delivered through a consulting-led approach by Industry Leaders.',
    iconName: 'scale',
    approachFocus: [
      'Enterprise-grade governance frameworks across transformation lifecycles',
      'Risk oversight embedded into consulting-led execution',
      'Industry Leader guidance aligned to sector compliance realities',
    ],
    engagementContext:
      'Essential for regulated organizations and public-sector transformations demanding transparent controls and accountability.',
  },
];

export const APPROACH_CONTENT = {
  eyebrow: 'Our Approach',
  headline: 'Consulting-Led Delivery, Outcome-Oriented Results',
  description:
    'Solutions are strategized, architected, and arrived through a consulting-led delivery approach — led by Industry Leaders and a core team of experts to give the best outcomes at much reasonable commercials.',
  submitCard: {
    title: 'Submit Your Challenge',
    paragraphs: [
      "Have a complex business challenge or a desired outcome? Share it with us. We'll leverage our curated experts, proven solutions, and relevant use cases to deliver the right outcome — so you don't need to navigate through evaluating several solutions or engage multiple teams.",
      "Whether it's a governance transformation, digital modernization, or a strategic program requiring multi-stakeholder coordination — our consulting-led approach ensures the solution is strategized, architected, and delivered by Industry Leaders.",
    ],
  },
  collaborateCard: {
    title: 'Collaborate With Us',
    description:
      'We work with a curated ecosystem of Industry Leaders, domain experts, and strategic partners who bring specialized knowledge and proven use cases. Join our network.',
  },
  journeyTitle: 'Our Consulting-Led Delivery Approach',
  ctaLabel: 'Submit Challenge or Outcome',
} as const;

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    stepNumber: 1,
    label: 'Understand',
    description: 'Define the challenge or desired outcome',
    consultingFocus:
      'Challenge framing establishes clear problem boundaries, stakeholder alignment, and target business outcomes before any technology or vendor selection occurs.',
  },
  {
    stepNumber: 2,
    label: 'Curate',
    description: 'Select the right experts, solutions & use cases',
    consultingFocus:
      'Drawing from a vetted network of Industry Leaders, domain experts, and proven use cases so clients do not navigate solution evaluation alone.',
  },
  {
    stepNumber: 3,
    label: 'Strategize',
    description: 'Architect the solution approach',
    consultingFocus:
      'Industry Leaders and a core team of experts architect an integrated blueprint balancing governance, technical feasibility, and commercial discipline.',
  },
  {
    stepNumber: 4,
    label: 'Deliver',
    description: 'Execute with consulting-led discipline',
    consultingFocus:
      'Single-partner program execution with rigorous risk management, continuous alignment, and transparent accountability across workstreams.',
  },
  {
    stepNumber: 5,
    label: 'Outcome',
    description: 'Achieve the desired business result',
    consultingFocus:
      'Engagement success is measured directly against the intended business outcome at reasonable commercials rather than open-ended billing.',
  },
];

export const ECOSYSTEM_NODES: EcosystemNode[] = [
  {
    id: 'enterprise-clients',
    label: 'Enterprise Clients',
    roleSummary:
      'Organizations facing complex multi-sector or cross-geography challenges seeking one accountable partner.',
    interactionModel:
      'Define the business challenge or desired outcome and engage directly with a unified consulting-led delivery team.',
  },
  {
    id: 'industry-leaders-experts',
    label: 'Industry Leaders & Experts',
    roleSummary:
      'Senior practitioners and domain specialists who bring deep sector authority and proven use cases.',
    interactionModel:
      'Lead challenge framing, solution architecture, and disciplined consulting-led execution for each engagement.',
  },
  {
    id: 'solution-partners',
    label: 'Solution Partners',
    roleSummary:
      'Established technology platforms and implementation specialists vetted for real-world transformation readiness.',
    interactionModel:
      'Curated and integrated into unified delivery architectures so clients avoid multi-vendor coordination overhead.',
  },
  {
    id: 'startups-innovators',
    label: 'Startups & Innovators',
    roleSummary:
      'Focused builders delivering emerging digital, data, and AI-enabled capabilities.',
    interactionModel:
      'Collaborate through VigorousONE to apply targeted innovation safely within enterprise governance standards.',
  },
  {
    id: 'strategic-advisors',
    label: 'Strategic Advisors',
    roleSummary:
      'Cross-sector advisors providing regional insight, policy alignment, and institutional oversight.',
    interactionModel:
      'Strengthen program governance and ensure sustained alignment between executive strategy and execution.',
  },
];

export const HOW_WE_SOLVE_CONTENT = {
  eyebrow: 'How We Solve',
  headline: 'From Challenge to Outcome — One Partner',
  description:
    'We eliminate the complexity of navigating multiple vendors and solutions. Our consulting-led approach ensures every challenge is met with the right expertise, strategy, and execution — all from one partner.',
  pillars: [
    {
      number: '01',
      title: 'Challenge Framing',
      description:
        'We begin by understanding the complexity of your challenge — defining the problem, identifying desired outcomes, and mapping the landscape before proposing any solution.',
      iconName: 'target',
    },
    {
      number: '02',
      title: 'Expert Curation',
      description:
        "We leverage a curated network of Industry Leaders and domain experts, matching the right expertise and proven use cases to your specific challenge — so you don't have to evaluate multiple options.",
      iconName: 'layers',
    },
    {
      number: '03',
      title: 'Consulting-Led Execution',
      description:
        'Solutions are strategized, architected, and delivered through our consulting-led approach — ensuring disciplined execution, governance, and measurable outcomes at reasonable commercials.',
      iconName: 'handshake',
    },
  ] as SolvePillar[],
};

export const INSIGHTS_HEADER = {
  eyebrow: 'Thought Leadership',
  headline: 'Insights & Perspectives',
  description:
    'Expert perspectives on one-stop solution delivery, curated expertise, consulting-led approaches, and outcome-oriented engagement models.',
} as const;

export const INSIGHT_CARDS: InsightItem[] = [
  {
    id: 'one-stop-solutions',
    category: 'Strategy',
    title: 'Why One-Stop Solutions Win in Complex Transformation',
    excerpt:
      'Organizations navigating complex challenges no longer need to coordinate across multiple consulting, software, and SI teams. A unified approach delivers better outcomes at lower cost.',
    readTime: '6 min read',
    editorialOverview: [
      'Complex business transformations often stall not from a lack of technical capability, but from coordination friction across disconnected advisory firms, software vendors, and system integrators.',
      'A one-stop solution model consolidates challenge framing, curated expert assembly, solution architecture, and execution accountability under one partner — reducing handoff risk and commercial overhead.',
    ],
  },
  {
    id: 'curated-experts',
    category: 'Expertise',
    title: 'The Power of Curated Experts Over Generalist Teams',
    excerpt:
      'Leveraging curated experts with relevant use cases accelerates problem-solving and ensures clients benefit from proven approaches rather than reinventing the wheel.',
    readTime: '8 min read',
    editorialOverview: [
      'Generalist delivery pyramids spend critical early engagement weeks learning domain nuances that experienced practitioners already know.',
      'By curating Industry Leaders and domain specialists matched directly to proven use cases, transformation programs move straight from challenge definition to tested architectural decisions.',
    ],
  },
  {
    id: 'consulting-led-delivery',
    category: 'Delivery',
    title: 'Consulting-Led Delivery: Bridging Strategy and Execution',
    excerpt:
      'When solutions are strategized, architected, and delivered through a consulting-led approach led by Industry Leaders, outcomes are more predictable and commercially reasonable.',
    readTime: '5 min read',
    editorialOverview: [
      'Traditional advisory often separates strategy design from operational implementation, leaving organizations with slide decks that fail under real-world constraints.',
      'Consulting-led delivery keeps the strategists and architects accountable through execution, maintaining governance discipline and measurable alignment.',
    ],
  },
  {
    id: 'outcome-oriented-engagement',
    category: 'Outcomes',
    title: 'Outcome-Oriented Engagement: A New Commercial Model',
    excerpt:
      'Shifting from time-and-materials to outcome-oriented commercials aligns incentives and ensures clients receive the best outcomes without traditional consulting overhead.',
    readTime: '7 min read',
    editorialOverview: [
      'Open-ended time-and-materials contracts reward effort duration rather than problem resolution.',
      'Outcome-oriented engagement models align commercial structure with defined business results — delivering enterprise expertise at reasonable commercials.',
    ],
  },
];

export const CAREERS_CONTENT = {
  eyebrow: 'Careers & Internships',
  headline: 'Build what matters with us',
  description:
    'Join a team of curated experts solving complex business challenges across sectors and geographies.',
  applyEmail: 'hr@vigorousone.com',
} as const;

export const CAREER_LISTINGS: CareerListing[] = [
  {
    id: 'digital-marketing-intern',
    type: 'Internship',
    department: 'Marketing',
    title: 'Digital Marketing Intern',
    description:
      'Support social media, content creation, and campaigns while helping grow our online presence and brand awareness.',
    applyEmail: 'hr@vigorousone.com',
    mailtoHref: 'mailto:hr@vigorousone.com?subject=Application%3A%20Digital%20Marketing%20Intern',
  },
  {
    id: 'sales-business-development-intern',
    type: 'Internship',
    department: 'Sales & Business Development',
    title: 'Sales & Business Development Intern',
    description:
      'Research prospects, support outreach, and help build client relationships while learning lead generation and sales.',
    applyEmail: 'hr@vigorousone.com',
    mailtoHref:
      'mailto:hr@vigorousone.com?subject=Application%3A%20Sales%20%26%20Business%20Development%20Intern',
  },
  {
    id: 'mobile-app-dev-intern',
    type: 'Internship',
    department: 'Technology',
    title: 'Mobile Application Development Intern',
    description:
      'Help build and improve mobile apps by contributing to development tasks, testing features, and refining user experiences.',
    applyEmail: 'hr@vigorousone.com',
    mailtoHref:
      'mailto:hr@vigorousone.com?subject=Application%3A%20Mobile%20Application%20Development%20Intern',
  },
  {
    id: 'hr-intern',
    type: 'Internship',
    department: 'Human Resources',
    title: 'HR Intern',
    description:
      'Assist with recruitment coordination, candidate communication, and people operations across the employee lifecycle.',
    applyEmail: 'hr@vigorousone.com',
    mailtoHref: 'mailto:hr@vigorousone.com?subject=Application%3A%20HR%20Intern',
  },
  {
    id: 'startup-investment-fundraising-intern',
    type: 'Internship',
    department: 'Finance & Strategy',
    title: 'Startup Investment Planning & Fundraising Intern',
    description:
      'Research investors, prepare pitch materials, and support fundraising strategy and investment planning.',
    applyEmail: 'hr@vigorousone.com',
    mailtoHref:
      'mailto:hr@vigorousone.com?subject=Application%3A%20Startup%20Investment%20Planning%20%26%20Fundraising%20Intern',
  },
  {
    id: 'full-stack-web-dev-intern',
    type: 'Internship',
    department: 'Technology',
    title: 'Full Stack Web Application Development Intern',
    description:
      'Contribute to frontend and backend features, connect APIs and databases, and test web applications.',
    applyEmail: 'hr@vigorousone.com',
    mailtoHref:
      'mailto:hr@vigorousone.com?subject=Application%3A%20Full%20Stack%20Web%20Application%20Development%20Intern',
  },
  {
    id: 'voice-ai-intern',
    type: 'Internship',
    department: 'Technology',
    title: 'Voice AI Intern',
    description:
      'Help develop voice-enabled AI experiences through speech technology, conversational workflows, and product testing.',
    applyEmail: 'hr@vigorousone.com',
    mailtoHref: 'mailto:hr@vigorousone.com?subject=Application%3A%20Voice%20AI%20Intern',
  },
  {
    id: 'egovernance-intern',
    type: 'Internship',
    department: 'Governance',
    title: 'eGovernance Intern',
    description:
      'Support digital governance initiatives through research, coordination, and work that helps improve public service delivery.',
    applyEmail: 'hr@vigorousone.com',
    mailtoHref: 'mailto:hr@vigorousone.com?subject=Application%3A%20eGovernance%20Intern',
  },
  {
    id: 'education-policy-research-intern',
    type: 'Internship',
    department: 'Policy & Research',
    title: 'Education Policy & Research Intern',
    description:
      'Contribute to education research and policy analysis, helping turn evidence and insights into practical recommendations.',
    applyEmail: 'hr@vigorousone.com',
    mailtoHref:
      'mailto:hr@vigorousone.com?subject=Application%3A%20Education%20Policy%20%26%20Research%20Intern',
  },
];

export const BOTTOM_CTA_CONTENT = {
  headline: 'One Partner. Better Outcomes. Reasonable Commercials.',
  description:
    "Whether you're facing a complex business challenge, need curated expertise, or want a consulting-led delivery approach — VigorousONE is your one-stop solution provider. No need to navigate multiple vendors. We deliver outcomes.",
  primaryCta: 'Start a Conversation',
  secondaryCta: 'Submit a Challenge or Outcome',
} as const;

export const SECTORS: string[] = [
  'Technology',
  'Finance',
  'Healthcare',
  'Government',
  'Education',
  'Energy',
  'Manufacturing',
  'Retail',
  'Other',
];

export const FOOTER_CONTENT = {
  description:
    'The one-stop solution provider for complex business challenges across sectors and geographies. Leveraging curated experts, proven solutions, and consulting-led delivery for the best outcomes at reasonable commercials.',
  quickLinks: [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Approach', href: '#approach' },
    { label: 'Insights', href: '#insights' },
    { label: 'Careers', href: '#careers' },
    { label: 'Contact', href: '#contact' },
  ],
  serviceLinks: [
    'Cross-Sector Business Solutions',
    'Program Execution & Outcome Assurance',
    'Digital & AI-Enabled Modernization',
    'Collaborative Innovation & Solution Building',
    'Governance, Risk & Compliance',
  ],
} as const;
