export const profile = {
  name: 'Jayant Kurekar',
  role: 'AI & Software Engineer',
  email: 'jayantkurekar1@gmail.com',
  resume: '/Jayant_Kurekar_Software_Engineer.pdf',
  github: 'Iam-jayant',
  links: {
    github: 'https://github.com/Iam-jayant',
    linkedin: 'https://linkedin.com/in/jayant-kurekar',
    x: 'https://x.com/0xjayantxyz',
    telegram: 'https://t.me/staticmelon',
  },
}

export const highlights = [
  { value: '$5,000+', label: 'from hackathons and grants' },
  { value: '8 wins', label: 'across 15+ hackathons' },
  { value: '2 grants', label: 'Fhenix and Aleo' },
]

export const experience = [
  {
    role: 'Software Engineer',
    company: 'Lemken India · Contract',
    period: 'Jun 2026 – Nov 2026',
    points: [
      'Built an energy monitoring system and maintenance tools for the maintenance department.',
      'Shipped Android and iOS apps in React Native (Expo) and a Next.js web dashboard with role-based access.',
      'Built a local AI pipeline that continuously checks for errors and alerts supervisors with suggested fixes.',
      'Added a chatbot that answers questions about consumption data.',
      'Ran the whole system in-house, on the company\'s own servers and database.',
    ],
  },
  {
    role: 'Full Stack Engineer',
    company: 'Stealth Startup · AI agents · Remote',
    period: 'May 2025 – Apr 2026',
    points: [
      'Joined at the idea stage and took the product to MVP, then scaled it for users and made it market-ready.',
      'Owned tech stack decisions and system design, building both the web app and the mobile app.',
      'Built AI agents and WhatsApp automation that ran routine conversations with no human handoff.',
      'Built a testing bridge that logs beta users\' reports automatically and generates fixes for developers.',
      'Shipped weekly releases across React, REST APIs and Python/FastAPI.',
    ],
  },
  {
    role: 'AI & Cloud Trainee',
    company: 'Edunet Foundation × Microsoft',
    period: 'Apr 2025 – May 2025',
    points: [
      'Built an AI system with Azure AI and the OpenAI API.',
      'Took scikit-learn models from data pipeline to a live cloud endpoint.',
    ],
  },
]

export const featuredProjects = [
  {
    title: 'InfrGate',
    kind: 'Multi-tenant LLM API gateway',
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Docker'],
    problem: 'Apps tied to one LLM provider go down with it and have no control over spend.',
    build: 'An OpenAI-compatible gateway with token-bucket rate limiting, sliding-window circuit breakers on Redis and a SKIP LOCKED background worker.',
    outcome: 'Client apps switch providers with no code changes, with automatic failover, spend caps and usage metering.',
    repo: 'https://github.com/Iam-jayant/Infrgate',
    live: 'https://infrgate.vercel.app',
    demo: 'https://youtu.be/lwKa4GkQdFY',
  },
  {
    title: 'Walnut',
    kind: 'Confidential lending protocol',
    badge: 'Fhenix grant',
    tags: ['Solidity', 'Fhenix CoFHE', 'TypeScript', 'React', 'Hardhat'],
    problem: 'On-chain lending exposes every position, which invites liquidation sniping and MEV.',
    build: 'Collateral, debt and health factor stay encrypted with FHE. Moved decryption from push-callback to client-pull during security reviews.',
    outcome: 'Risk checks run directly on ciphertext. Backed by a Fhenix grant.',
    repo: 'https://github.com/Iam-jayant/walnut',
    live: 'https://walnut-finance.vercel.app/',
    demo: 'https://youtu.be/L2aauu-dveU',
  },
  {
    title: 'IEMAS',
    kind: 'Industrial IoT energy monitoring · Lemken India',
    tags: ['FastAPI', 'Next.js', 'React Native', 'Expo', 'PostgreSQL', 'Modbus'],
    problem: 'Energy meter readings across industrial sites need to reach one place, live and historical.',
    build: 'Energy meters feed edge devices into an async FastAPI backend, with the servers, database and AI all running in-house.',
    outcome: 'Delivered as web, Android and iOS apps, with role-based access, local AI alerts to supervisors, and a chatbot for consumption data.',
    repo: 'https://github.com/Iam-jayant/IEMAS',
  },
  {
    title: 'Tele-Shell',
    kind: 'Autonomous SysOps agent',
    tags: ['Python', 'ReAct agent', 'Gemini', 'ChromaDB'],
    problem: 'Letting an agent operate a real system is risky without guardrails.',
    build: 'A ReAct loop turns plain-language intent into terminal commands, with undo and a safety layer (Sentinel) that blocks destructive ones.',
    outcome: 'Adaptive operating modes and end-to-end encrypted P2P terminal sharing.',
    repo: 'https://github.com/Iam-jayant/tele-shell',
  },
]

export const moreProjects = [
  { title: 'Cendra', description: 'Confidential lending on Solana. Balances and debt stay encrypted, and risk checks run inside Arcium multi-party computation.', tags: ['Rust', 'Solana', 'Anchor', 'Arcium'], repo: 'https://github.com/Iam-jayant/cendra', live: 'https://cendrahq.vercel.app' },
  { title: 'ProofOS', badge: 'ETHMumbai winner', description: 'Privacy-preserving crypto income and tax proofs for India, without exposing full transaction history.', tags: ['EVM', 'ZK'], repo: 'https://github.com/Iam-jayant/ProofOS', live: 'https://proofos-theta.vercel.app/' },
  { title: 'Bliss', badge: 'Aleo grant', description: 'Privacy-first dating platform with user-controlled identity and access permissions.', tags: ['Aleo', 'AI'], repo: 'https://github.com/Iam-jayant/bliss-dating-app', live: 'https://bliss-dating.vercel.app/' },
  { title: 'Untouched', description: 'Spend projected USYC yield as instant credit while the USDC principal stays untouched. Powers AI agent micropayments.', tags: ['USDC', 'Circle Gateway', 'AI agents'], repo: 'https://github.com/Iam-jayant/untouched', live: 'https://untouchedd.vercel.app/landing' },
  { title: 'SAAD', description: 'Agent that monitors X and Reddit for brand mentions, scores sentiment and sends Slack and email alerts.', tags: ['AI/ML', 'Python', 'Node.js'], repo: 'https://github.com/Iam-jayant/Agent-Saad' },
  { title: 'Blitzboard', description: 'Real-time on-chain leaderboard and voting for hackathons, with AI agents evaluating projects.', tags: ['Monad', 'Solidity'], repo: 'https://github.com/Iam-jayant/blitzboard', live: 'https://blitzboard.vercel.app/' },
  { title: 'Code Vault', description: 'Marketplace for premium code and developer bounties with x402 payments.', tags: ['Move', 'TypeScript'], live: 'https://codevault-asyncawait.netlify.app/' },
  { title: 'Jeevan Setu', description: 'Role-based platform connecting organ donors and recipients through verified doctors and hospitals.', tags: ['Supabase', 'Node.js'], repo: 'https://github.com/Iam-jayant/Jeevan-Setu' },
  { title: 'EraseIt', description: 'Drive wiper with multi-pass secure deletion based on NIST SP 800-88.', tags: ['Java', 'JavaFX'], repo: 'https://github.com/Iam-jayant/EraseIt' },
]

const certificates = 'https://github.com/Iam-jayant/Certificates/blob'

export const hackathons = [
  { name: 'ETHMumbai', org: 'ProofOS · ENS track', won: true, url: 'https://proofos-theta.vercel.app/' },
  { name: 'Fhenix Buildathon', org: 'Walnut', won: true, url: 'https://walnut-finance.vercel.app/' },
  { name: 'Aleo Buildathon', org: 'Bliss', won: true, url: 'https://bliss-dating.vercel.app/' },
  { name: 'Web3 Hackathon', org: 'IIIT Nagpur', won: true, url: `${certificates}/61b0d91300168a44c4be6b2f15dfae1c27fa3d67/Hackathon/IIIT%20Nagpur%20Web3%20Hackathon.pdf` },
  { name: 'Krutiverse', org: 'TGP Nagpur', won: true, url: `${certificates}/a8770f82b4972122a549eef912fd7491ab5a0c92/TGP%20krutiverese%20Hackathon.pdf` },
  { name: 'Hack On', org: 'GDG on Campus GCOEN', won: true, url: `${certificates}/a8770f82b4972122a549eef912fd7491ab5a0c92/Hack%20On%20GCOEN.pdf` },
  { name: 'Healthcare Management System Hackathon', org: 'FLUXUS, IIT Indore', url: `${certificates}/a8770f82b4972122a549eef912fd7491ab5a0c92/iit%20indore.pdf` },
  { name: 'Code Of Phoenix', org: 'IIIT Naya Raipur', url: `${certificates}/a8770f82b4972122a549eef912fd7491ab5a0c92/code%20of%20phoenix.pdf` },
  { name: 'CIH 2.0', org: 'Suryodaya College Nagpur', url: `${certificates}/bb6c686d9ca212529ada114c12730cc3cfcd0bfe/cih%202.0%20certificate.pdf` },
  { name: 'ETHGlobal New Delhi', org: 'ETHGlobal', url: `${certificates}/61b0d91300168a44c4be6b2f15dfae1c27fa3d67/Hackathon/Ethglobal%20New%20Delhi%202025.pdf` },
  { name: 'Devcraft', org: 'IIT Indore', url: `${certificates}/61b0d91300168a44c4be6b2f15dfae1c27fa3d67/Hackathon/Devcraft%20Esummit%20IIT%20Indore.pdf` },
  { name: 'DSU Devhack 2.0', org: 'DSU Bengaluru', url: `${certificates}/61b0d91300168a44c4be6b2f15dfae1c27fa3d67/Hackathon/DSU%20Devhack%202.0.pdf` },
  { name: 'Ecothon 4.0', org: 'Sipna College', url: `${certificates}/61b0d91300168a44c4be6b2f15dfae1c27fa3d67/Hackathon/ecothon%204.0%20certificate%20jayant.pdf` },
  { name: 'Gradio Agents & MCP Hackathon', org: 'Gradio & Hugging Face', url: `${certificates}/c27e53ac7355c016b58a05abe1a6eac48e7c5675/Certificate-AgentsMCP-Hackathon-1753275644066_6550.pdf` },
]

export const stack = [
  { category: 'Languages', color: 'blue', items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'Java', 'Solidity', 'Rust', 'C++'] },
  { category: 'AI Engineering', color: 'pink', items: ['LLM APIs (Claude, OpenAI, Gemini)', 'Tool-using agents (ReAct)', 'MCP', 'RAG', 'Vector search (ChromaDB)', 'Guardrails', 'Hugging Face Transformers', 'scikit-learn'] },
  { category: 'Backend & Data', color: 'green', items: ['FastAPI', 'Node.js', 'REST APIs', 'WebSockets', 'PostgreSQL', 'Redis', 'SQLAlchemy', 'Supabase'] },
  { category: 'Cloud & DevOps', color: 'yellow', items: ['AWS', 'Azure AI', 'Google Cloud', 'Vercel', 'Render', 'Docker', 'GitHub Actions', 'Prometheus', 'Git'] },
  { category: 'Frontend & Mobile', color: 'blue', items: ['React', 'Next.js', 'Tailwind CSS', 'React Native', 'Expo'] },
  { category: 'Web3', color: 'lavender', items: ['EVM', 'Hardhat', 'Ethers.js', 'FHE (Fhenix CoFHE)', 'Solana', 'Anchor', 'Arcium (MPC)'] },
]

// Repos with public pull requests by Iam-jayant, checked 13 Dec 2026
export const contributions = [
  { repo: 'memgraph/memgraph', description: 'Graph database in C++: query correctness and Bolt metadata' },
  { repo: 'ethereum/consensus-specs', description: 'Ethereum consensus layer specification' },
  { repo: 'ethereum/execution-apis', description: 'Ethereum execution client API specification' },
  { repo: 'ethereum/EIPs', description: 'Ethereum Improvement Proposals' },
  { repo: 'firecrawl/firecrawl', description: 'Web data API for AI agents' },
  { repo: 'mcp-use/mcp-use', description: 'Framework for MCP agents and servers' },
  { repo: 'traceroot-ai/traceroot', description: 'Open-source platform for improving AI agents' },
  { repo: 'deepchem/deepchem', description: 'Deep learning for science' },
  { repo: 'mesa/mesa', description: 'Agent-based modeling in Python' },
  { repo: 'conductor-oss/conductor', description: 'Workflow orchestration engine' },
  { repo: 'CodeLabsAI29/Inbox_OS', description: 'AI email system: security scanning pipeline' },
  { repo: 'AOSSIE-Org/Rein', description: 'Cross-platform remote desktop tool' },
  { repo: 'Nutlope/hallmark', description: 'Design skill for coding agents' },
]
