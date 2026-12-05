export const PHONE = '917306075880'
export const PHONE_DISPLAY = '+91 7306075880'
export const EMAIL = 'samrudhkotian07@gmail.com'
export const FOUNDER = 'Samrudh Kotian'

export const CATEGORIES = ['All', 'Websites & Apps', 'AI & Ongoing', 'Consulting']

export const services = [
  { id: 'landing', name: 'Simple Landing Page', category: 'Websites & Apps', min: 5000, max: 15000, unit: '',
    summary: 'Single-page site for a service, product or campaign.',
    deliverables: ['Responsive design', 'Key information sections', 'Contact and WhatsApp CTA'],
    fit: 'Campaigns, single offers and new local services.' },
  { id: 'portfolio', name: 'Portfolio Website', category: 'Websites & Apps', min: 5000, max: 15000, unit: '',
    summary: 'Personal brand site with bio, skills, projects and contact links.',
    deliverables: ['Bio and skills', 'Projects and work samples', 'Contact links'],
    fit: 'Freelancers, creators and professionals.' },
  { id: 'business', name: 'Business Website (5-7 pages)', category: 'Websites & Apps', min: 10000, max: 25000, unit: '',
    summary: 'Home, About, Services, Gallery/Projects, Contact and related pages.',
    deliverables: ['5-7 mobile-friendly pages', 'Basic SEO setup', 'Contact options'],
    fit: 'Local businesses and small teams going online.' },
  { id: 'react', name: 'React Website', category: 'Websites & Apps', min: 20000, max: 50000, unit: '',
    summary: 'Interactive, component-based website with reusable UI and easier growth.',
    deliverables: ['Component-based architecture', 'Reusable UI', 'Interactive features'],
    fit: 'Complex interfaces and sites that will grow. React adds value for maintainability; simple sites may cost less with vanilla code.' },
  { id: 'premium', name: 'Premium Business Website', category: 'Websites & Apps', min: 35000, max: 60000, unit: '',
    summary: 'Custom visual design, richer sections and refined interactions.',
    deliverables: ['Custom visual design', 'Enquiry flow', 'Analytics and SEO foundations'],
    fit: 'Brands that want a distinctive online presence.' },
  { id: 'fullstack', name: 'Full-Stack Web Application', category: 'Websites & Apps', min: 50000, max: 100000, unit: '',
    summary: 'Frontend, backend and database for custom workflows.',
    deliverables: ['Dashboards, booking, inventory or portals', 'Backend and database', 'Custom workflows'],
    fit: 'Businesses replacing manual processes with software.' },
  { id: 'ai', name: 'AI Integration', category: 'AI & Ongoing', min: 10000, max: 50000, plus: true, unit: '',
    summary: 'AI chat assistants, document and FAQ bots, workflow automation, text or voice features.',
    deliverables: ['Chat assistant or FAQ bot', 'Workflow automation', 'Text or voice features'],
    fit: 'Teams automating support and repetitive work. API and usage fees are extra.' },
  { id: 'ptdev', name: 'Part-Time Full-Stack Developer', category: 'AI & Ongoing', min: 10000, max: 15000, unit: '/month',
    summary: 'Ongoing part-time development, bug fixes and planned feature updates.',
    deliverables: ['Bug fixes', 'Planned feature updates', 'Work within agreed hours and monthly scope'],
    fit: 'Startups needing steady development support.' },
  { id: 'smm', name: 'Social Media Marketing', category: 'AI & Ongoing', min: 5000, max: 20000, unit: '/month',
    summary: 'Content planning, posts and reels, captions, scheduling and basic reporting.',
    deliverables: ['Content planning', 'Posts, reels and captions', 'Scheduling and basic reporting'],
    fit: 'Brands building a consistent social presence. Deliverables depend on the monthly plan.' },
  { id: 'consult', name: 'Business & IT Consulting', category: 'Consulting', min: 1000, max: 2500, unit: '/session',
    summary: 'Guidance on digital strategy, technology choices, feasibility and workflows.',
    deliverables: ['Digital strategy', 'Technology choices', 'Project feasibility and practical next steps'],
    fit: 'Founders deciding what to build and which tools to use.' },
]

export const terms = [
  ['Billed separately', 'Domain, hosting or server, paid plugins, premium assets and third-party or API usage are client-paid or billed separately.'],
  ['Content from you', 'Client supplies business content, logo and images unless otherwise agreed.'],
  ['Quote and scope', 'The project quote confirms timeline, deliverables, revision rounds and support.'],
  ['Indicative prices', 'All prices are indicative INR ranges, not fixed quotes. A confirmed written scope determines the final price.'],
]

export const payment = [
  ['40%', 'Advance', 'On scope confirmation'],
  ['30%', 'Milestone', 'Mid-project review'],
  ['30%', 'Before handover', 'Prior to live deployment'],
]

export const inr = (n) => 'INR ' + n.toLocaleString('en-IN')
export const rangeLabel = (s) => `${inr(s.min)} - ${s.max.toLocaleString('en-IN')}${s.plus ? '+' : ''}${s.unit}`
export const waLink = (text) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`
export const mailLink = (subject, body) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
