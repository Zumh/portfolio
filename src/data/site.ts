export const site = {
  name: 'Lian Lung Ler',
  initials: 'ZL',
  role: 'Backend Developer, Cybersecurity Researcher, Internet Of Things, Agentic AI',
  location: 'Ontario, Canada',
  email: 'zumhliansang@live.ca',
  github: 'https://github.com/Zumh',
  linkedin: 'https://www.linkedin.com/in/zumhller/',
  resume: `${import.meta.env.BASE_URL.replace(/\/?$/, '/')}resume.pdf`,
  intro: 'I build reliable software and explore the systems that keep it connected.',
  
  about: [

"Hi, I'm Lian! I enjoy building systems and exploring how technology works beneath the surface. I'm a Software Engineering student drawn to the intersection of backend engineering, networking, and security. I take particular interest in understanding complex technical problems and turning ideas into practical solutions, whether that's developing backend services, working with connected devices, or exploring intelligent systems.",
"As part-time Signal Operator in the Canadian Armed Forces (CAF), where I've gained experience in various military comm from HF radios, networking, and information systems. This experience has shaped my approach to teamwork, problem-solving, adaptability, and working under pressure.",
"Outside of technology, I enjoy exploring new ideas, spending time in nature, and biking."

  ],

};

export const experience = [
  {
    period: '2026 — Present',
    title: 'Signal Operator · Part-time',
    organization: 'Canadian Army · Primary Reserve',
    description: 'Add a concise description of your communications, teamwork, operational, and technical responsibilities. Keep details appropriate for public release.'
  },
  {
    period: '2024 — 2027',
    title: 'Software Engineering Technology',
    organization: 'Conestoga College',
    description: 'Add relevant coursework, practical experience, and areas of study.'
  }
];

export const projects = [
  {
    name: 'Backend service',
    description: 'A concise overview of an API or backend system you designed. Explain the problem, architecture, and what you learned.',
    tags: ['Rust', 'REST API', 'PostgreSQL'],
    href: 'https://github.com/yourusername/project-one'
  },
  {
    name: 'Network / security lab',
    description: 'Document a defensive lab, protocol investigation, or security research project. Avoid publishing sensitive operational details.',
    tags: ['Networking', 'Linux', 'Security'],
    href: 'https://github.com/yourusername/project-two'
  },
  {
    name: 'Systems programming',
    description: 'Showcase a systems-level project with a focus on reliability, performance, or low-level problem solving.',
    tags: ['C', 'Systems', 'Testing'],
    href: 'https://github.com/yourusername/project-three'
  }
];

export const writing = [
  { title: 'Notes on reliable backend services', kind: 'Engineering notes', date: 'Coming soon', href: '#' },
  { title: 'A practical look at network security', kind: 'Research notes', date: 'Coming soon', href: '#' }
];
