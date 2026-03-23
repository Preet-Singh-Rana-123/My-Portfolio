import freeCodeCampCertificate from '../assets/Screenshot 2026-03-22 at 6.08.58 PM.png'
import lpuCertificate from '../assets/Screenshot 2026-03-22 at 6.09.33 PM.png'
import geeksforgeeksLogo from '../assets/GeekForGeek-logo.jpeg'
import leetcodeLogo from '../assets/LeetCode-logo.png'
import rustEditorVideo from '../assets/Rust-text-editor.mp4'
import collaborationToolImage from '../assets/collaboration-tool.jpeg'
import shootingGameImage from '../assets/shooting-game.jpeg'

export const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Coding', href: '#coding-profiles' },
  { label: 'Projects', href: '#projects' },
  { label: 'Recognition', href: '#recognition' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export const codingProfiles = {
  leetcode: {
    label: 'LeetCode',
    username: 'preet-singh-rana-123',
    url: 'https://leetcode.com/u/preet-singh-rana-123/',
    logo: leetcodeLogo,
  },
  geeksforgeeks: {
    label: 'GeeksforGeeks',
    username: 'preetrana1263',
    url: 'https://www.geeksforgeeks.org/profile/preetrana1263?tab=activity',
    logo: geeksforgeeksLogo,
  },
}

export const skills = [
  {
    title: 'Languages',
    items: ['C++', 'JavaScript', 'Rust'],
  },
  {
    title: 'Frameworks',
    items: ['React', 'Node.js', 'HTML', 'CSS', 'SFML'],
  },
  {
    title: 'Tools',
    items: ['MySQL', 'MongoDB', 'Git', 'CMake'],
  },
  {
    title: 'Strengths',
    items: ['Problem-solving', 'Inquisitiveness', 'Adaptability', 'Time management'],
  },
]

export const projects = [
  {
    title: 'Rust Terminal-Based Text Editor',
    period: 'Oct 2025 - Nov 2025',
    summary:
      'A terminal-first text editor built in Rust to explore performance-focused editing, low-level control, and a cleaner command-line writing experience.',
    description:
      'This project pushed me deeper into systems-style thinking. I focused on building an editor that feels responsive while keeping the internal architecture structured enough to grow with more editing features over time.',
    highlights: [
      'Designed a responsive TUI with smooth cursor movement, line editing, and terminal-friendly navigation.',
      'Implemented file loading, text insertion, and editing controls with a maintainable architecture.',
      'Used a custom rope-based approach to make text manipulation more efficient for larger inputs.',
      'Built with Crossterm and Rust data structures to balance speed, safety, and control.',
    ],
    stack: ['Rust', 'Crossterm', 'Terminal UI', 'Rope data structures'],
    link: 'https://github.com/Preet-Singh-Rana-123/Rust-Text-Editor',
    media: {
      type: 'video',
      src: rustEditorVideo,
      alt: 'Rust terminal text editor preview',
    },
  },
  {
    title: 'Real-Time Collaboration Tool',
    period: 'June 2025 - July 2025',
    summary:
      'A full-stack collaboration platform where multiple users can edit shared documents in real time with low-latency syncing.',
    description:
      'I built this project to understand how collaborative systems behave under concurrent edits. The main focus was making updates feel instant while preserving consistency between users across the same document.',
    highlights: [
      'Created a full-stack experience for multi-user collaborative document editing.',
      'Used CRDT-based conflict resolution to keep document state consistent across sessions.',
      'Integrated WebSocket-based updates for seamless concurrent editing and fast synchronization.',
      'Combined frontend state management with backend real-time messaging for a smooth shared experience.',
    ],
    stack: ['React', 'Redux', 'Express.js', 'Node.js', 'Socket.io', 'Y.js'],
    link: 'https://github.com/Preet-Singh-Rana-123/Collaboration-Tool',
    media: {
      type: 'image',
      src: collaborationToolImage,
      alt: 'Real-time collaboration tool screenshot',
    },
  },
  {
    title: 'Simple Shooting Game',
    period: 'March 2025 - April 2025',
    summary:
      'A 2D C++/SFML shooting game focused on gameplay loops, collision systems, and responsive combat mechanics.',
    description:
      'This project helped me strengthen my fundamentals in game logic and object-oriented design. I built the systems from the ground up to make gameplay feel active, readable, and easy to extend.',
    highlights: [
      'Implemented player movement, mouse-based shooting, health handling, and score tracking.',
      'Built collision detection and enemy interaction systems to make combat feel responsive.',
      'Designed spawning logic, bullet behavior, and enemy loops using clean OOP structure.',
      'Used SFML to manage rendering, game events, and interactive gameplay feedback.',
    ],
    stack: ['C++', 'SFML', 'Game systems', 'Object-oriented programming'],
    link: 'https://github.com/Preet-Singh-Rana-123/Simple-Shooting-Game',
    media: {
      type: 'image',
      src: shootingGameImage,
      alt: 'Simple shooting game screenshot',
    },
  },
]

export const certificates = [
  {
    name: 'Basics of DSA using C++',
    issuer: 'Lovely Professional University',
    date: 'July 2025',
    image: lpuCertificate,
  },
  {
    name: 'Legacy Responsive Web Design',
    issuer: 'freeCodeCamp',
    date: 'Sept 2023',
    image: freeCodeCampCertificate,
  },
]

export const achievements = [
  {
    title: 'Qualified for Round 2 - Analytical Leaderboard',
    detail: 'Ranked among 4k+ students on the university analytical leaderboard.',
    date: 'Nov 2025',
  },
]

export const education = [
  {
    school: 'Lovely Professional University',
    detail: 'Bachelor of Technology in Computer Science and Engineering',
    meta: 'CGPA: 8.3',
    location: 'Punjab, India',
    period: 'Since August 2023',
  },
  {
    school: 'Army Public School',
    detail: 'Intermediate',
    meta: 'Percentage: 88%',
    location: 'Maharashtra, India',
    period: 'April 2021 - March 2022',
  },
  {
    school: 'Army Public School',
    detail: 'Matriculation',
    meta: 'Percentage: 90%',
    location: 'Uttar Pradesh, India',
    period: 'April 2019 - March 2020',
  },
]
