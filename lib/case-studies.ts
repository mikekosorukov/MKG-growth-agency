export interface StudyMeta {
  slug: string;
  headline: string;
  /** Comma-separated labels; rendered as chips matching the home Outcomes section. */
  homepageTagLine: string;
  company: string;
  role: string;
  dateRange: string;
  cardDescription?: string;
  cardImage?: string;
  /** Tailwind object-position utility for the card crop. Defaults to object-top. */
  imageObjectPosition?: string;
  tags: string[];
  logo?: string;
  website?: string;
  companyType?: string;
  companyStage?: string;
  /** Shown after “Founded” value (defaults to US in layout if omitted). */
  companyStageSuffix?: string;
  teamSize?: string;
  engagement?: string;
  funding?: string;
  skills?: string[];
  /** No public write-up. The card states that insights and references are available on request. */
  ongoing?: boolean;
}

const caseStudies: StudyMeta[] = [
  {
    slug: 'aqua-cloud',
    headline: '$1.2M in net-new qualified pipeline in 2.5 months',
    homepageTagLine: 'Growth-stage, GTM, Engineering',
    company: 'aqua cloud',
    role: 'Growth Advisor',
    dateRange: '2024, 8 months',
    cardDescription:
      'An audit revealed the product delivered strong value for a specific segment, but GTM wasn\'t built around it. Refocusing positioning, the website, and sales workflows generated $1.2M in net-new qualified pipeline in 2.5 months.',
    tags: ['B2B SaaS', 'Product-Led Sales', 'Pipeline Generation'],
    logo: '/case-studies/aqua-cloud/logo.png',
    website: 'aquacloud.io',
    companyType: 'B2B SaaS',
    companyStage: 'Early growth',
    teamSize: '10–50',
    engagement: 'Growth Advisor',
    skills: ['B2B SaaS', 'Product-Led Sales', 'Pipeline Generation'],
  },
  {
    slug: 'jet-admin',
    headline: '$150k to $2M ARR Growth in 18 Months',
    homepageTagLine: 'Early-stage, Product-led, PLS',
    company: 'Jet',
    role: 'Growth Advisor',
    dateRange: '2020–2022',
    cardDescription:
      'Revenue wasn\'t keeping pace with strong product signals — ICP, positioning, and the path from website to first value all needed work. Aligning GTM with product onboarding drove ARR growth from $150k to $2M in 1.5 years.',
    tags: ['Marketplace', 'Churn Reduction', 'Customer Success'],
    logo: '/jetlogo2.png',
    website: 'jetadmin.io',
    companyType: 'AI & B2B SaaS',
    companyStage: '2019, US',
    teamSize: '12',
    engagement: 'Growth Lead',
    funding: 'Seed, Y Combinator',
    skills: ['Churn Reduction', 'Customer Success', 'Marketplace Growth'],
  },
  {
    slug: 'noclick',
    headline: 'GTM clarity from in-depth diagnostic',
    homepageTagLine: 'B2B SaaS, GTM, Diagnostic',
    company: 'B2B SaaS',
    role: 'Growth Advisor',
    dateRange: '2026, 1 month',
    cardDescription:
      'An in-depth diagnostic surfaced the core GTM constraints holding growth back. The output was a clear, prioritized action plan ready to execute.',
    cardImage: '/noclickhome.png',
    tags: ['B2B SaaS', 'GTM', 'Diagnostic'],
    logo: '/noclickcolor.png',
    website: 'noclick.com',
    companyType: 'B2B SaaS',
    companyStage: '2025, US',
    teamSize: '3',
    engagement: 'GTM Diagnostic',
    funding: 'Bootstrapped',
    skills: ['GTM Strategy', 'Positioning', 'Diagnostic'],
  },
  {
    slug: 'rent-ready',
    headline: 'Customer churn reduced by 30%',
    homepageTagLine: 'B2B Marketplace, Scale-up, Sales-led',
    company: 'B2B SaaS',
    role: 'Growth Advisor',
    dateRange: '2024, 8 months',
    cardDescription:
      'High early churn traced back to inconsistent supplier quality degrading the customer experience. Rebuilding the quality loop improved the leading churn metric by 40× and reduced churn by 30% in three months.',
    cardImage: '/RRhome.png',
    tags: ['B2B SaaS', 'Product-led', 'Churn Reduction'],
    logo: '/rrlogo.png',
    website: 'rentready.com',
    companyType: 'B2B Marketplace',
    companyStage: '2014, US',
    funding: 'Series A',
    teamSize: '116',
    engagement: 'Product Growth Lead',
    skills: ['Churn Reduction', 'Product-led growth', 'Customer Experience'],
  },
  {
    slug: 'terrapin',
    headline: 'Ongoing engagement with Terrapin',
    homepageTagLine: 'Ongoing, B2B, SaaS',
    company: 'Terrapin',
    role: 'Growth Advisor',
    dateRange: 'Ongoing',
    cardDescription:
      'This engagement is ongoing. I share insights and references on request.',
    cardImage: '/terrapinhome.png',
    imageObjectPosition: 'object-left-top',
    tags: ['Ongoing', 'B2B SaaS'],
    logo: '/terrapin_logo.png',
    website: 'tryterrapin.com',
    companyType: 'B2B SaaS',
    engagement: 'Ongoing',
    ongoing: true,
  },
  {
    slug: 'procesio',
    headline: 'Ongoing engagement with PROCESIO',
    homepageTagLine: 'Ongoing, Enterprise, Automation',
    company: 'PROCESIO',
    role: 'Growth Advisor',
    dateRange: 'Ongoing',
    cardDescription:
      'This engagement is ongoing. I share insights and references on request.',
    cardImage: '/procesiohome.png',
    tags: ['Ongoing', 'Enterprise', 'Automation'],
    logo: '/procesio_logo.png',
    website: 'procesio.com',
    companyType: 'Enterprise software',
    engagement: 'Ongoing',
    ongoing: true,
  },
];

export function getAllCaseStudies(): StudyMeta[] {
  return caseStudies;
}

export function getCaseStudyBySlug(slug: string): StudyMeta {
  const study = caseStudies.find((s) => s.slug === slug);
  if (!study) throw new Error(`Case study not found: ${slug}`);
  return study;
}
