// ============================================================
// SINGLE SOURCE OF TRUTH — All portfolio data lives here
// Update this file to update the entire website
// ============================================================

export const personal = {
  name: 'Dhruv Mulani',
  tagline: 'I hack systems to secure them.',
  subTagline: 'I explore how systems fail — and how to make them stronger.',
  eyebrow: 'CYBERSECURITY · SECURITY RESEARCH · AUTOMATION',
  bio: `Final-year Computer Engineering student at IITRAM, Ahmedabad (graduating 2027), focused on VAPT, bug bounty, and CTFs. Three hands-on security roles testing web applications and APIs with Burp Suite, Nmap, and OWASP methodology.

Reported a financial tampering vulnerability at SarthiBus, won the Cyber Shadez'26 bug bounty, and placed 4th at Zero Trace CTF 2026. I build Python security tools and automation.`,
  location: 'Ahmedabad, Gujarat, India',
  email: 'dhruvmulani.work@gmail.com',
  phone: '+91 8758821755',
  availability: 'Open to opportunities',
  social: {
    linkedin: 'https://linkedin.com/in/dhruv-mulani',
    github: 'https://github.com/DHRUV-MULANI',
    tryhackme: 'https://tryhackme.com/p/Boss.Hack3r',
    website: 'https://dhruvmulani.com',
  },
  resumeUrl: '/Dhruv_Mulani_Resume.pdf',
  resumePageUrl: '/resume.html',
}

export const education = {
  degree: 'Bachelor of Engineering in Computer Engineering',
  institution: 'Institute of Infrastructure, Technology, Research, and Management (IITRAM)',
  location: 'Ahmedabad, India',
  period: '2023 – 2027 (Expected)',
  coursework: [
    'Operating Systems',
    'Computer Networks',
    'Cryptography',
    'Digital Forensics',
    'Web Security',
  ],
}

export const experience = [
  {
    id: 'cyber-octet',
    company: 'Cyber Octet',
    role: 'VAPT Intern',
    period: 'Nov 2025 – Nov 2026',
    duration: '1 Year',
    location: 'Ahmedabad, Gujarat',
    highlights: [
      'Performed vulnerability assessments and basic penetration tests on web applications and systems to find security weaknesses.',
      'Ran reconnaissance, vulnerability scanning, and analysis with Nmap and Burp Suite, following OWASP testing methodology.',
      'Documented findings and supported remediation guidance for identified vulnerabilities.',
    ],
    tags: ['VAPT', 'Burp Suite', 'Nmap', 'OWASP'],
    current: true,
  },
  {
    id: 'sarthi-bus',
    company: 'SarthiBus',
    role: 'Bug Hunter',
    period: 'Aug 2025 – Dec 2025',
    duration: '5 Months',
    location: 'Surat, Gujarat',
    highlights: [
      'Discovered and reported a financial tampering vulnerability in the platform.',
      'Helped implement the security fixes and recommended security best practices.',
      'Earned a Certificate of Appreciation for the finding.',
    ],
    tags: ['Bug Bounty', 'Financial Tampering', 'Responsible Disclosure'],
    current: false,
  },
  {
    id: 'codtech',
    company: 'CodTech',
    role: 'Cybersecurity and Ethical Hacking Intern',
    period: 'Jan 2025 – Mar 2025',
    duration: '3 Months',
    location: 'Ahmedabad, Gujarat',
    highlights: [
      'Built a file integrity checking system to detect unauthorized modifications.',
      'Conducted penetration tests and API security audits.',
      'Implemented real-time threat detection mechanisms.',
    ],
    tags: ['Ethical Hacking', 'API Security', 'File Integrity', 'Threat Detection'],
    current: false,
  },
]

export const expertise = [
  {
    id: 'offensive',
    title: 'Web & API Security Testing',
    description:
      'VAPT and OWASP testing across web applications and APIs — reconnaissance, vulnerability scanning, and manual analysis with Burp Suite and Nmap.',
    tools: ['Burp Suite', 'Nmap', 'OWASP', 'Metasploit', 'SQLMap', 'Nessus'],
    icon: 'shield-alert',
  },
  {
    id: 'bugbounty',
    title: 'Bug Bounty & Red Teaming',
    description:
      'Independent discovery and responsible disclosure of real-world flaws, including the financial tampering issue reported at SarthiBus, plus red team engagements and CTF exploitation.',
    tools: ['Burp Suite', 'OWASP', 'Wireshark', 'Linux'],
    icon: 'bug',
  },
  {
    id: 'automation',
    title: 'Security Automation & Scripting',
    description:
      'Building Python security tools and automation for reconnaissance, request orchestration, log analysis, and repeatable offensive workflows.',
    tools: ['Python', 'Git', 'Docker', 'Linux'],
    icon: 'terminal',
  },
  {
    id: 'forensics',
    title: 'Digital Forensics & OSINT',
    description:
      'Windows forensics, IMINT, and open-source intelligence gathering. Certified in Belkasoft Windows and Advanced Forensics.',
    tools: ['Belkasoft', 'Wireshark', 'OSINT', 'IMINT'],
    icon: 'search',
  },
  {
    id: 'ai-security',
    title: 'CTFs & Applied Research',
    description:
      'Competitive exploitation across web, pwn, crypto, forensics, and OSINT — 4th at Zero Trace CTF 2026 and Top 3% on TryHackMe.',
    tools: ['Python', 'CTFs', 'Exploit Dev', 'Automation'],
    icon: 'cpu',
  },
]

export const languages = ['Python', 'C', 'C++', 'JavaScript', 'HTML/CSS']

export const projects = [
  {
    id: 'cryptavault',
    number: '01',
    title: 'CryptaVault',
    tagline: 'Adaptive Encrypted Storage System — zero-knowledge by design.',
    description:
      'Built a client-side encrypted storage platform with adaptive cryptographic profiles, chunked AES-256-GCM encryption, secure file sharing, and integrity verification. A zero-knowledge architecture shared across React web, FastAPI coordination, and Flutter mobile clients.',
    tags: ['React', 'FastAPI', 'Python', 'Flutter', 'AES-256-GCM'],
    githubUrl: 'https://github.com/DHRUV-MULANI/CryptaVault',
    liveUrl: 'https://cryptavault.dhruvmulani.com',
    period: 'Jan 2025 – Mar 2025 · Ahmedabad, Gujarat',
    badge: 'ZERO-KNOWLEDGE CRYPTOGRAPHY',
    status: 'LIVE WEB + MOBILE',
    specs: [
      { label: 'ARCHITECTURE:', value: 'React + FastAPI + Flutter · chunked AES-256-GCM' },
      { label: 'SECURITY MODEL:', value: 'Client-side keys, sealed manifests, integrity verification' },
    ],
    preview: {
      title: 'cryptavault // vault-daemon',
      lines: [
        { level: 'comment', text: '# Adaptive cryptographic profile: BALANCED' },
        { level: '', text: '[00:01] OK    Local master key derived (PBKDF2-SHA256)' },
        { level: '', text: '[00:02] OK    Chunked AES-256-GCM encryption complete' },
        { level: '', text: '[00:03] OK    Manifest sealed · SHA-256 integrity hash stored' },
        { level: 'success', text: '[00:04] OK    Ciphertext uploaded. Server sees zero plaintext.' },
        { level: 'prompt', text: '> cryptavault share --expiry 24h --pin' },
        { level: 'text-accent', text: 'Share issued · revocable · integrity: VERIFIED' },
      ],
    },
    featured: true,
  },
  {
    id: 'logify',
    number: '02',
    title: 'LOGify',
    tagline: 'Log Management Platform — CLI agent to cloud dashboard.',
    description:
      'Built a log platform pairing a CLI agent with a cloud dashboard to collect and organize logs, cutting manual monitoring effort and speeding up troubleshooting. Automates log discovery, ingestion, and real-time visibility across servers.',
    tags: ['CLI Agent', 'Cloud Dashboard', 'Python', 'Log Analysis', 'Automation'],
    githubUrl: 'https://github.com/DHRUV-MULANI/LOGify',
    liveUrl: null,
    period: 'Jan 2025 – Mar 2025 · Ahmedabad, Gujarat',
    badge: 'OBSERVABILITY & AUTOMATION',
    status: 'PRODUCTION-READY',
    specs: [
      { label: 'ARCHITECTURE:', value: 'Python CLI agent + cloud dashboard' },
      { label: 'USE CASE:', value: 'Automated collection, organization & faster troubleshooting' },
    ],
    preview: {
      title: 'logify-daemon // stdout',
      lines: [
        { level: 'comment', text: '# LOGify Telemetry Stream v1.0.0' },
        { level: '', text: '[01:04:12] INFO  Collector connected · sources discovered' },
        { level: '', text: '[01:04:13] INFO  Parsed /var/log/auth.log [2,481 events]' },
        { level: 'warn', text: '[01:04:14] WARN  Divergence: repeated failed SSH attempts' },
        { level: 'success', text: '[01:04:15] OK    Alert dispatched to cloud dashboard' },
        { level: 'prompt', text: '> logify status --detailed' },
        { level: 'text-accent', text: 'Active streams: 4 | Latency: 18ms | Integrity: 100%' },
      ],
    },
    featured: true,
  },
  {
    id: 'oob-tunnels',
    number: '03',
    title: 'OOB Tunnels',
    tagline: 'Security Testing Infrastructure — callbacks that survive restarts.',
    description:
      'Built dual-tunnel callback infrastructure (Cloudflare Tunnel for HTTP(S) callbacks, ngrok TCP for raw TCP) for authorized testing. Automates DNS sync, tunnel management, and systemd services so callback endpoints stay stable across restarts.',
    tags: ['Cloudflare Tunnel', 'ngrok', 'systemd', 'Red Teaming', 'Automation'],
    githubUrl: 'https://github.com/DHRUV-MULANI/oob-tunnels',
    liveUrl: null,
    period: 'Jan 2025 – Mar 2025 · Ahmedabad, Gujarat',
    badge: 'RED TEAM INFRASTRUCTURE',
    status: 'AUTHORIZED TESTING ONLY',
    specs: [
      { label: 'HTTP(S) PATH:', value: 'Cloudflare Tunnel → 127.0.0.1:8999' },
      { label: 'RAW TCP PATH:', value: 'ngrok TCP → localhost · automated DNS sync' },
    ],
    preview: {
      title: 'oob-tunnels // callback-listener',
      lines: [
        { level: 'comment', text: '# Dual-tunnel callback infrastructure' },
        { level: '', text: '[OK] cloudflared: https://callback.example.com → :8999' },
        { level: '', text: '[OK] ngrok tcp: tcp.example.com:PORT → :9100' },
        { level: '', text: '[OK] DNS record synchronized (DNS-only CNAME)' },
        { level: 'success', text: '[OK] systemd units enabled · survive restart' },
        { level: 'prompt', text: '> systemctl status cf-http-tunnel ngrok-tcp' },
        { level: 'text-accent', text: 'active (running) | active (running) | callbacks: READY' },
      ],
    },
    featured: true,
  },
]

export const githubProjects = [
  {
    id: 'thm-autoflow',
    title: 'THM-AutoFlow',
    tagline: 'Automated Challenge & Request Orchestration Framework',
    description:
      'Python-based request automation framework for structured challenge interaction, task submission workflows, session management, and API-driven learning environments.',
    tags: ['Python', 'Requests', 'Automation', 'CLI', 'API Testing'],
    language: 'Python',
    githubUrl: 'https://github.com/DHRUV-MULANI/THM-AutoFlow',
    featured: true,
  },
  {
    id: 'zero-trace-writeups',
    title: 'zero-trace-ctf-writeups',
    tagline: 'Zero Trace CTF 2026 — 4th place overall writeups',
    description:
      '18 full exploitation chains with solve scripts and captured flags across web, pwn, crypto, forensics, stego, OSINT, and mobile from Hacklido\'s Zero Trace CTF 2026.',
    tags: ['Python', 'CTF', 'Writeups', 'Exploit Dev'],
    language: 'Python',
    githubUrl: 'https://github.com/DHRUV-MULANI/zero-trace-ctf-writeups',
    featured: true,
  },
  {
    id: 'kpmg-writeups',
    title: 'kpmg-ctf-2026-writeups',
    tagline: 'KPMG CTF 2026 Campus Edition — 610/680 points',
    description:
      '33 walkthroughs across 10 categories including web, API, infra privesc, crypto, incident response, IoT, and reverse engineering, with scripts, evidence, and captured flags.',
    tags: ['HTML', 'CTF', 'Writeups', 'Security Research'],
    language: 'HTML',
    githubUrl: 'https://github.com/DHRUV-MULANI/kpmg-ctf-2026-writeups',
    featured: false,
  },
  {
    id: 'auroch-3d',
    title: 'auroch-3d',
    tagline: 'Interactive 3D Simulation of Auroch (ACM ASIA CCS \'24)',
    description:
      'Algorithmic simulation and 3D visualization of auction-based multipath routing for payment channel networks, modeling concurrent transactions and liquidity rebalancing.',
    tags: ['JavaScript', 'WebGL', 'Payment Channels', 'Algorithms'],
    language: 'JavaScript',
    githubUrl: 'https://github.com/DHRUV-MULANI/auroch-3d',
    featured: false,
  },
  {
    id: 'hashpic',
    title: 'hashpic',
    tagline: 'Cryptographic Hash Digest Pixel-Art Visualizer',
    description:
      'Generates deterministic pixel-art visual fingerprints from cryptographic hash digests (MD5, SHA-512, SHA3-512, BLAKE2b, SHAKE-256) as scalable SVGs and PNGs.',
    tags: ['Python', 'Cryptography', 'Pixel Art', 'SVG Generator'],
    language: 'Python',
    githubUrl: 'https://github.com/DHRUV-MULANI/hashpic',
    featured: false,
  },
]

// ============================================================
// CONSOLIDATED ACHIEVEMENTS & CERTIFICATES (Single Source)
// ============================================================
export const achievementsAndCertificates = {
  // Top CTF & Security Achievements
  achievements: [
    {
      id: 'zero-trace-ctf',
      rank: '4th Place',
      title: 'Zero Trace CTF 2026 — Hacklido',
      subtitle: '4th Place Overall (Team Cyber Devil) · 18 Solves across Web, Pwn, Crypto, Forensics & OSINT',
      issuer: 'Hacklido / HackCTF',
      year: '2026',
      icon: 'trophy',
      highlight: true,
      writeupUrl: 'https://github.com/DHRUV-MULANI/zero-trace-ctf-writeups',
      certUrl: 'https://learn.hacklido.com/ctf-events/41162d1b4b3b8d35/certificate/12caf2bb88b80bc07e2b707bc731d1fb',
      description: 'Secured 4th place overall with 18 full exploitation chains documented with solve scripts, decoy bypasses, and published writeups.',
    },
    {
      id: 'kpmg-ctf',
      rank: '610 / 680 Pts',
      title: 'KPMG CTF 2026 — Campus Edition',
      subtitle: '610 / 680 Points · 33 Full Walkthroughs & 31 Flags Captured',
      issuer: 'KPMG / KICyb3r',
      year: '2026',
      icon: 'award',
      highlight: true,
      writeupUrl: 'https://github.com/DHRUV-MULANI/kpmg-ctf-2026-writeups',
      description: 'High-tier finish scoring 610/680 points across 10 categories including Web, API, Infra Privesc, Incident Response, Crypto, IoT, and Reverse Engineering.',
    },
    {
      id: 'ctf-winner',
      rank: 'Winner',
      title: 'Cyber Shadez’26 National TechFest: Bug Bounty',
      subtitle: '1st Place — National Bug Bounty Challenge',
      issuer: 'Cyber Shadez TechFest',
      year: '2026',
      icon: 'trophy',
      highlight: true,
      writeupUrl: null,
      description: 'Secured 1st place in the national Bug Bounty challenge, uncovering and triaging high-severity vulnerabilities under live time-boxed conditions.',
    },
    {
      id: 'ctf-14th',
      rank: '14th Place',
      title: 'ISEA-ISAP CTF’26 organized by IIT Madras',
      subtitle: 'With 1613 points earned',
      issuer: 'IIT Madras',
      year: '2026',
      icon: 'award',
      highlight: false,
      writeupUrl: null,
      description: 'Finished 14th nationally among premier teams, solving challenging tracks across binary analysis, network forensics, and web penetration.',
    },
    {
      id: 'thm-top3',
      rank: 'Top 3%',
      title: 'TryHackMe Global Standing',
      subtitle: 'Profile: Boss.Hack3r',
      issuer: 'TryHackMe',
      year: 'Live Rank',
      icon: 'zap',
      highlight: false,
      writeupUrl: 'https://tryhackme.com/p/Boss.Hack3r',
      description: 'Maintained top 3% ranking globally across offensive security rooms, active directory exploits, privilege escalation, and network pivots.',
    },
  ],

  // Official Certifications
  certifications: [
    {
      title: 'Belkasoft Windows Forensics',
      issuer: 'Belkasoft',
      type: 'Forensic Certification',
      badge: 'Certified',
    },
    {
      title: 'Belkasoft Advanced Forensics',
      issuer: 'Belkasoft',
      type: 'Advanced Forensics',
      badge: 'Certified',
    },
    {
      title: 'IIT Bombay Technical Workshops',
      issuer: 'IIT Bombay',
      type: 'Technical Workshop',
      badge: 'Completed',
    },
    {
      title: 'TryHackMe — love_at_first_breach',
      issuer: 'TryHackMe',
      type: 'Specialized Track',
      badge: 'Credential',
    },
  ],

  // Formal Recognitions
  appreciation: [
    {
      title: 'Certificate of Appreciation',
      issuer: 'SarthiBus',
      reason: 'Discovered and responsibly reported a major financial tampering vulnerability',
      badge: 'Responsible Disclosure',
    },
  ],

  // CTF Competitions
  competitions: [
    'TryHackMe Hackfinity',
    'VishvaCTF',
    'ASUR CTF',
    'DoomsplayCTF',
    'Hack The Box CTFs',
    'CybershadezCTF',
  ],

  // Hackathons & Sprints
  hackathons: [
    'NeuraCode AI Sprint',
  ],
}

// Backward compatibility aliases if any component imports old names
export const achievements = {
  primary: achievementsAndCertificates.achievements.map((a) => ({
    id: a.id,
    label: a.rank,
    title: a.title,
    subtitle: a.subtitle,
    icon: a.icon,
    highlight: a.highlight,
  })),
  secondary: [
    ...achievementsAndCertificates.hackathons,
    ...achievementsAndCertificates.competitions,
  ],
}

export const certifications = [
  ...achievementsAndCertificates.certifications.map((c) => ({
    title: c.title,
    issuer: c.issuer,
    type: 'certification',
  })),
  ...achievementsAndCertificates.appreciation.map((a) => ({
    title: a.title,
    issuer: a.issuer,
    type: 'recognition',
  })),
]

export const contactConfig = {
  protocol: 'DIRECT_MAIL',
  dispatchService: 'WEB3FORMS_DIRECT_INBOX',
  email: 'dhruvmulani.work@gmail.com',
  // Web3Forms Direct Endpoint & Key:
  formEndpoint: 'https://api.web3forms.com/submit',
  accessKey:
    import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ||
    'c02ec53c-d737-4791-812a-398e6c4f429b',
}

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]
