/** Titles and descriptions for static pages (keyword.md §4). Shared by pages, OG images and agent files. */
export const PAGE_META: Record<string, { title: string; description: string; h?: string }> = {
  '/': {
    title: 'GRYD: Web3 Community of Builders & Educators in India',
    description: 'GRYD (formerly Edgetributor SubDAO) builds open tools, curates Web3 projects and runs hackathons, workshops and meetups across India. Join or build with us.',
  },
  '/events/AH2025/': {
    title: 'Polkadot AssetHub Hackathon 2025 (Goa) | GRYD',
    description: 'The AssetHub Hackathon we co-organised with MontaQ Labs: tracks, $3,000 prizes, rules, five city meetups, mentors, judges and the Goa finale.',
  },
  '/contribute/': {
    title: 'Join GRYD: Contribute to Web3 Projects in India',
    description: 'Start contributing to open-source Web3: code, events, content and research. Learn by building with the GRYD collective in India.',
  },
  '/delegate/': {
    title: 'Delegate Your Web3 Project to GRYD (India)',
    description: 'Need Web3 expertise? GRYD helps with architecture, grant and OpenGov proposals, audit coordination, events and launches. Tell us what you are building.',
  },
  '/ethos/': {
    title: "GRYD Ethos: What We Stand For (and Don't)",
    description: 'How GRYD works: open public goods, transparent funding and teaching as part of the build. No hype. Just the work. See how to take part.',
  },
  '/builders/': {
    title: 'Builders: Web3 Tools & Products by GRYD',
    description: 'Tools we built with ecosystems, tools we maintain and products we launched: the Substrate faucet, AgentDOT, scure-sr25519, PlugPort, Tychee and more.',
  },
  '/builders/ecosystem-collaborations/': {
    title: 'Grant-Funded Web3 Tools Built with Ecosystems | GRYD',
    description: 'Web3 tools GRYD built with Polkadot and other ecosystems, with the treasury and grant proposals that funded each one.',
  },
  '/builders/maintained/': {
    title: 'Open-Source Web3 Tools We Maintain | GRYD',
    description: 'The libraries and infrastructure GRYD maintains, curates and stewards across ecosystems, including scure-sr25519 and the Substrate faucet.',
  },
  '/builders/products/': {
    title: 'Web3 Products Launched by GRYD: PlugPort & Tychee',
    description: 'PlugPort turns apps into dApps on MonadDB. Tychee tokenizes cards on Stellar Soroban. Explore the independent products from GRYD.',
  },
  '/business/': {
    title: 'Web3 Curation & Technical Reviews | GRYD Business',
    description: "Every project we've curated, including the ones that didn't pass: scure-sr25519 and its audit, ZK SDKs, SolidityScan, Studio 54 and more.",
  },
  '/business/technical-curations/': {
    title: 'Technical Curations: OpenGov & Audits | GRYD',
    description: "Technical projects GRYD curated on Polkadot OpenGov, with outcomes: Paul Miller's scure-sr25519, its Oak Security audit, ZUNNO, ZKAMA, SolidityScan.",
  },
  '/business/non-technical-curations/': {
    title: 'Non-Technical Curations: Brands & Sports | GRYD',
    description: 'Non-technical Web3 proposals GRYD curated, like Studio 54 × Argentinos Juniors on-chain fantasy sports, with their outcomes.',
  },
  '/education/': {
    title: 'Web3 Education in India: Meetups, Workshops & Hackathons',
    description: 'Polkadot India workshops, hackathons, hacker houses and city meetups run by GRYD across India since 2024. See upcoming and past events.',
  },
  '/education/hackathons/': {
    title: 'Web3 Hackathons in India, Hosted by GRYD',
    description: 'From ETHIndia 2024 to the AssetHub Hackathon finale in Goa: the Web3 hackathons GRYD hosts, mentors and judges across India.',
  },
  '/education/workshops/': {
    title: 'Web3 & Polkadot Workshops for Students | GRYD',
    description: 'Two-day, hands-on Web3 workshops at IIT Bombay, IIT Roorkee, NITK Surathkal and MIT Manipal, plus codecamps. Bring one to your college.',
  },
  '/education/meetups/': {
    title: 'Web3 Meetups in Bangalore, Mumbai & Across India',
    description: 'Builder parties, codecamps and Road to DevCon meetups by GRYD in more than 10 Indian cities. Find past and upcoming Web3 events near you.',
  },
  '/education/hacker-houses/': {
    title: 'Web3 Hacker Houses in Bangalore | GRYD',
    description: 'Multi-day build sprints with mentors: the Road to Sub0 hacker house at Zo House and the Stellar × Polkadot HackerHouse BLR.',
  },
  '/blog/': {
    title: 'GRYD Blog: Web3 Building, Hackathons & Education',
    description: 'Field notes from building, curating and teaching Web3 in India: guides, case studies and event recaps from the GRYD collective.',
  },
  '/about/': {
    title: 'About GRYD (formerly Edgetributor SubDAO)',
    description: 'How Edgeware DAO contributors became Edgetributor SubDAO and then GRYD, a Web3 collective of builders, curators and educators from India.',
  },
  '/agents/': {
    title: 'GRYD for AI Agents: llms.txt, Markdown & Data',
    description: 'Machine-readable GRYD: llms.txt, AGENTS.md, markdown copies of every page and JSON data on projects, curations and events.',
  },
  '/contact/': {
    title: 'Contact GRYD',
    description: 'Get in touch with GRYD: collaborations, workshops at your college, hackathon partnerships and project delegation.',
  },
  '/search/': { title: 'Search | GRYD', description: 'Search GRYD projects, curations, events and blog posts.' },
  '/privacy/': { title: 'Privacy | GRYD', description: 'How gryd.wtf handles data: no cookies, no analytics or trackers, and form data used only to reply to you.' },
};
