import freeCodeCampCertificate from '../assets/Screenshot 2026-03-22 at 6.08.58 PM.png'
import lpuCertificate from '../assets/Screenshot 2026-03-22 at 6.09.33 PM.png'
import geeksforgeeksLogo from '../assets/GeekForGeek-logo.jpeg'
import leetcodeLogo from '../assets/LeetCode-logo.png'
import textiImage from '../assets/texti-preview.png'
import collaborationToolImage from '../assets/collaboration-tool.jpeg'
import financeTrackerImage from '../assets/finance-tracker.svg'

export const navItems = [
  { label: 'HQ Hub', path: '/', icon: 'Home', badge: 'HQ Base' },
  { label: 'Origin Story', path: '/about', icon: 'User', badge: 'Issue #01' },
  { label: 'Missions', path: '/projects', icon: 'FolderGit2', badge: 'Issue #02' },
  { label: 'Arsenal', path: '/skills', icon: 'Zap', badge: 'Issue #03' },
  { label: 'Comm-Link', path: '/contact', icon: 'Radio', badge: 'Issue #04' },
]

export const quickStats = [
  { label: 'Current CGPA', value: '8.41', subtext: 'Lovely Professional Univ.', badge: 'CSE CORE' },
  { label: 'Featured Builds', value: '3 Missions', subtext: 'C++, React & Real-Time Sync', badge: 'SHIPPED' },
  { label: 'DSA Questions Solved', value: '200+', subtext: '120+ LeetCode • 120+ GFG', badge: 'BATTLE-TESTED' },
  { label: 'Leaderboard Rank', value: 'Top 4K+', subtext: 'Analytical Leaderboard R2', badge: 'TOP 5%' },
]

export const multiverseQuotes = [
  {
    quote: "Anyone can wear the mask. You can wear the mask. If you didn't know that before, I hope you do now.",
    author: "Miles Morales // Earth-1610",
  },
  {
    quote: "With great codebase comes great responsibility. Keep your systems low-latency and your UI vibrant.",
    author: "Preet Singh Rana // Developer Log",
  },
  {
    quote: "I don't believe in consistency models unless they are CRDT-backed and sub-100ms.",
    author: "Hobie Brown // Spider-Punk Earth-138",
  },
  {
    quote: "Every dimension needs software that doesn't crash when the multiverse collapses.",
    author: "Miguel O'Hara // Earth-928",
  },
  {
    quote: "Chai means tea, bro! Would I ask you for a 'coffee coffee' with room for 'cream cream'?! Coding is all about good hair, rhythm, and fearless flow!",
    author: "Pavitr Prabhakar // Spider-Man India Earth-50101",
  },
]

export const codingProfiles = {
  leetcode: {
    label: 'LeetCode',
    username: 'preet-singh-rana-123',
    url: 'https://leetcode.com/u/preet-singh-rana-123/',
    logo: leetcodeLogo,
    badge: '120+ SOLVED',
  },
  geeksforgeeks: {
    label: 'GeeksforGeeks',
    username: 'preetrana1263',
    url: 'https://www.geeksforgeeks.org/profile/preetrana1263?tab=activity',
    logo: geeksforgeeksLogo,
    badge: '120+ SOLVED',
  },
}

export const skills = [
  {
    title: 'Core Languages',
    badge: 'SUPERPOWERS',
    items: [
      { name: 'C++', power: 92, desc: 'C++17, Low-Level Buffer Rendering, Memory Management & DSA' },
      { name: 'JavaScript', power: 94, desc: 'ES6+, Asynchronous Event Loops, Full-Stack Architecture' },
      { name: 'Python', power: 85, desc: 'Scripting, Algorithmic Problem-Solving & Data Pipelines' },
    ],
  },
  {
    title: 'Frameworks & Runtimes',
    badge: 'DIMENSIONAL ENGINES',
    items: [
      { name: 'React.js', power: 94, desc: 'Component Lifecycles, Redux State Machinery, Fast Virtual DOM' },
      { name: 'Node.js & Express.js', power: 88, desc: 'High-Throughput REST APIs, Event Driven Micro-Services' },
      { name: 'TailwindCSS', power: 95, desc: 'Utility-First Comic Aesthetics, Halftone Grids & Responsive UI' },
    ],
  },
  {
    title: 'DevOps, Cloud & Platforms',
    badge: 'MULTIVERSE INFRASTRUCTURE',
    items: [
      { name: 'Docker', power: 84, desc: 'Containerization, Multi-Stage Builds, Isolated Runtimes' },
      { name: 'AWS', power: 80, desc: 'Cloud Deployments, S3, EC2 Instances & Resilient Infrastructure' },
      { name: 'Jenkins', power: 78, desc: 'Automated CI/CD Build Pipelines & Continuous Deployment' },
      { name: 'Git & GitHub', power: 92, desc: 'Distributed Version Control, Collaborative Branching Strategies' },
    ],
  },
  {
    title: 'Tactical Attributes',
    badge: 'HERO MINDSET',
    items: [
      { name: 'Problem-Solving', power: 96, desc: '200+ DSA Solutions Across LeetCode and GeeksForGeeks' },
      { name: 'Inquisitive Depth', power: 94, desc: 'Deconstructing Low-Level POSIX, Memory Buffers & Concurrency' },
      { name: 'Adaptability', power: 92, desc: 'Pivoting Smoothly Between CLI Systems and Cloud Frontends' },
      { name: 'Time Management', power: 90, desc: 'Sprint Cadence, Milestone Tracking & Precision Execution' },
    ],
  },
]

export const projects = [
  {
    id: 'texti-terminal-editor',
    issueNumber: '#01',
    dimension: 'Earth-1610 Terminal Matrix',
    title: 'Texti (Terminal-Based Text Editor)',
    period: "Apr' 2026 – May' 2026",
    category: 'systems',
    summary:
      'A lightning-fast, zero-latency terminal text editor engineered in C++17 to manipulate code buffers directly in the CLI with minimal memory overhead and time-reversal undo/redo mechanics.',
    description:
      'Forged in the raw underbelly of the Linux/Unix terminal grid, Texti was built to banish interface lag across dimensions. Utilizing low-level ncurses buffer rendering, dynamic multi-directional cursor thrusters, and a battle-ready Command Design Pattern with dual-stack time reversal (Undo/Redo), it grants total keyboard-driven mastery over source code files with zero noticeable latency.',
    highlights: [
      'Zero-Latency Buffer Engine: Programmed direct terminal buffer rendering via ncurses, slashing memory overhead and achieving instant frame refreshes across terminal windows.',
      'Multi-Directional Cursor Thrusters: Engineered pixel-perfect terminal navigation with dynamic line-number gutters and state-managed header/footer telemetry status bars.',
      'Temporal Reversal Engine (Undo/Redo): Architected a time-bending Undo/Redo core utilizing the Command Design Pattern and dual-stack data structures to capture, track, and revert buffer modifications in real time.',
      'Native C++17 & POSIX Architecture: Compiled with CMake and optimized against raw Linux/Unix APIs for maximum throughput and near-zero memory footprint.',
    ],
    stack: ['C++17', 'ncurses', 'CMake', 'Linux/Unix API', 'Command Design Pattern', 'Dual-Stack Buffer'],
    link: 'https://github.com/Preet-Singh-Rana-123/Texti',
    media: {
      type: 'image',
      src: textiImage,
      alt: 'Texti terminal text editor screenshot showing live buffer editing, line numbers, and undo/redo controls',
    },
  },
  {
    id: 'finance-tracker-app',
    issueNumber: '#02',
    dimension: 'Earth-928 Nueva York Vault',
    title: 'Finance Tracker App',
    period: "March' 2026 – April' 2026",
    category: 'fullstack',
    summary:
      'A full-stack financial command deck engineered to track currency flows, analyze multiverse spending vectors, and calibrate budgetary targets with dynamic Chart.js data visualizations.',
    description:
      'In a multiverse of chaotic transaction streams, this full-stack command deck brings total financial clarity. Built with React and Redux state machinery backed by an Express/Node micro-engine, it deploys Chart.js dynamic visual radars to map spending patterns, budget anomalies, and goal trajectories with sub-second database response times.',
    highlights: [
      'Kinetic Data Visualization Radar: Integrated Chart.js to render interactive visual telemetry, projecting spending patterns, category distribution, and milestone tracking in real time.',
      'Full-Stack State Synchronization: Constructed a responsive React & Redux state machine coupled with an Express.js/Node.js backend for seamless client-server coordination.',
      'Optimized Query Radar & CRUD Engine: Designed high-throughput database queries for expenses, budget caps, and savings milestones, ensuring instant CRUD execution and snappy UI feedback.',
      'Budget Goal Calibrator: Deployed automated tracking algorithms to monitor financial goals and alert operatives before spending thresholds breach designated perimeter limits.',
    ],
    stack: ['React', 'Redux', 'Express.js', 'Node.js', 'Chart.js', 'REST APIs', 'Full-Stack'],
    link: 'https://github.com/Preet-Singh-Rana-123/Finance-Tracker-App',
    media: {
      type: 'image',
      src: financeTrackerImage,
      alt: 'Finance tracker application dashboard screenshot',
    },
  },
  {
    id: 'realtime-collaboration-tool',
    issueNumber: '#03',
    dimension: 'Earth-65 Quantum Web',
    title: 'Real-Time Collaboration Tool',
    period: "June' 2025 – July' 2025",
    category: 'fullstack',
    summary:
      'A distributed multi-operative collaboration platform allowing parallel dimensions of users to co-edit shared artifacts simultaneously with deterministic CRDT convergence and sub-100ms sync.',
    description:
      'Solving the multiverse\'s hardest concurrency paradox: what happens when multiple operatives rewrite the exact same document simultaneously? Powered by Y.js CRDT algorithms and sub-100ms WebSocket channels, edits across different clients merge without conflict or data loss—keeping all realities in sync.',
    highlights: [
      'Deterministic Multiverse Convergence (CRDTs): Implemented Conflict-free Replicated Data Types (Y.js) to guarantee mathematical consistency across parallel editing sessions without centralized locking.',
      'Sub-100ms WebSocket Quantum Relay: Tuned bidirectional Socket.io channels and Node.js event loops to achieve ultra-fast sub-100ms synchronization across concurrent operatives.',
      'Real-Time Operative Presence: Architected live peer presence indicators, cursor tracking, and collaborative state broadcasting within React & Redux.',
      'Full-Stack Concurrency Resilience: Constructed an Express.js & Node.js backend infrastructure ensuring fault-tolerant session handling across multiple active browser clients.',
    ],
    stack: ['React', 'Redux', 'Express.js', 'Node.js', 'Socket.io', 'Y.js CRDT', 'WebSockets'],
    link: 'https://github.com/Preet-Singh-Rana-123/Collaboration-Tool',
    media: {
      type: 'image',
      src: collaborationToolImage,
      alt: 'Real-time collaboration tool screenshot',
    },
  },
]

export const certificates = [
  {
    name: 'The Bits and Bytes of Computer Networking',
    issuer: 'Google',
    date: 'Nov 2024',
    issueCode: 'GOOGLE-NET-2024',
    badge: 'NETWORK ARCHITECTURE',
    image: lpuCertificate,
    details: 'Mastered computer networking protocols, TCP/IP five-layer model, routing algorithms, DNS resolution, and packet switching.',
  },
  {
    name: 'Introduction to Hardware and Operating Systems',
    issuer: 'IBM',
    date: 'Sep 2024',
    issueCode: 'IBM-OS-2024',
    badge: 'SYSTEMS & HARDWARE',
    image: freeCodeCampCertificate,
    details: 'Comprehensive study of computer architecture, operating system kernels, process scheduling, memory hierarchies, and POSIX fundamentals.',
  },
  {
    name: 'Basics of DSA using C++',
    issuer: 'Lovely Professional University',
    date: 'July 2025',
    issueCode: 'LPU-DSA-2025',
    badge: 'DATA STRUCTURES',
    image: lpuCertificate,
    details: 'Mastered foundational data structures, algorithmic complexities (Big-O), recursion, and memory management in C++.',
  },
  {
    name: 'Legacy Responsive Web Design',
    issuer: 'freeCodeCamp',
    date: 'Sept 2023',
    issueCode: 'FCC-RWD-2023',
    badge: 'WEB ARCHITECTURE',
    image: freeCodeCampCertificate,
    details: 'Completed 300+ hours of responsive design coursework covering semantic HTML5, CSS Flexbox, Grid, and mobile-first layouts.',
  },
]

export const achievements = [
  {
    title: 'Solved 200+ DSA Questions on Online Coding Platforms',
    organization: 'LeetCode & GeeksForGeeks Matrix',
    detail: 'Solved 120+ problems on LeetCode and 120+ problems on GeeksForGeeks spanning Trees, Graphs, Dynamic Programming, and Low-Level Pointer Math.',
    date: "May' 2026",
    badge: '200+ SOLVED',
    metric: '120+ LeetCode • 120+ GFG',
  },
  {
    title: 'Qualified for Round 2 - Analytical Leaderboard',
    organization: 'Lovely Professional University',
    detail: 'Ranked among the top performers out of 4,000+ competitive students on the official university analytical leaderboard.',
    date: "Nov' 2025",
    badge: 'TOP COMPETITOR',
    metric: 'Top 5% of 4K+ Students',
  },
]

export const education = [
  {
    school: 'Lovely Professional University',
    degree: 'Bachelor of Technology in Computer Science & Engineering',
    meta: 'CGPA: 8.41 / 10',
    location: 'Phagwara, Punjab, India',
    period: 'Aug 2023 - Present (Graduating 2027)',
    chapter: 'CHAPTER 03 // UNIVERSITY PHASE',
    highlights: 'Specializing in Systems Architecture, Data Structures & Algorithms, Full-Stack Development, Computer Networks, and Cloud Infrastructure.',
  },
  {
    school: 'Army Public School',
    degree: 'Senior Secondary Education (Class XII - Intermediate)',
    meta: 'Percentage: 88%',
    location: 'Ahmednagar, Maharashtra, India',
    period: 'April 2021 - March 2022',
    chapter: 'CHAPTER 02 // SENIOR ACADEMY',
    highlights: 'Rigorous foundation in Physics, Chemistry, Mathematics, and Computer Science fundamentals.',
  },
  {
    school: 'Army Public School',
    degree: 'Secondary School Examination (Class X - Matriculation)',
    meta: 'Percentage: 90%',
    location: 'Bareilly, Uttar Pradesh, India',
    period: 'April 2019 - March 2020',
    chapter: 'CHAPTER 01 // GENESIS PHASE',
    highlights: 'Strong academic foundation with high distinction in Mathematics and Science.',
  },
]

export const contactDetails = {
  name: 'Preet Singh Rana',
  alias: 'Spider-Coder // Preet',
  email: 'preetrana1263@gmail.com',
  location: 'Phagwara, Punjab, India',
  status: 'OPEN FOR INTERNSHIPS & MISSIONS',
  socials: [
    {
      name: 'GitHub',
      handle: 'Preet-Singh-Rana-123',
      url: 'https://github.com/Preet-Singh-Rana-123',
      color: '#00f0ff',
    },
    {
      name: 'LinkedIn',
      handle: 'preet-singh-rana',
      url: 'https://www.linkedin.com/in/preet-singh-rana',
      color: '#ff0055',
    },
    {
      name: 'LeetCode',
      handle: 'preet-singh-rana-123',
      url: 'https://leetcode.com/u/preet-singh-rana-123/',
      color: '#ffe600',
    },
    {
      name: 'GeeksforGeeks',
      handle: 'preetrana1263',
      url: 'https://www.geeksforgeeks.org/profile/preetrana1263?tab=activity',
      color: '#22c55e',
    },
  ],
}
