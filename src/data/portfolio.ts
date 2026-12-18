export interface TimelineItem {
  num: number;
  org: string;
  title: { id: string; en: string };
  sub: string;
  badge: string;
  period: string;
  icon: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  description: { id: string; en: string };
  tags: string[];
  gradient: string;
  emoji: string;
  liveUrl: string;
  repoUrl: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  accent: string;
  url: string;
}

export interface AwardItem {
  id: string;
  title: string;
  event: string;
  rank: string;
  year: string;
  accent: string;
}

export const profile = {
  name: 'Pahan',
  email: 'hello@pahan.dev',
  cvUrl: '#about',
};

export const educationList: TimelineItem[] = [
  {
    num: 1,
    org: 'Universitas Teknologi',
    title: { id: 'Pendidikan Teknologi Informasi', en: 'Information Technology Education' },
    sub: 'Fakultas Ilmu Komputer',
    badge: 'Undergraduate',
    period: '2024 — Present',
    icon: '🎓',
  },
  {
    num: 2,
    org: 'SMK Negeri Unggulan',
    title: { id: 'Teknik Komputer & Jaringan', en: 'Computer & Network Engineering' },
    sub: 'Vocational High School',
    badge: 'TKJ',
    period: '2021 — 2024',
    icon: '💻',
  },
];

export const experienceList: TimelineItem[] = [
  {
    num: 1,
    org: 'Google Developer Groups on Campus',
    title: { id: 'Member & Web Contributor', en: 'Member & Web Contributor' },
    sub: 'Community',
    badge: 'Active',
    period: '2025 — 2026',
    icon: '🌐',
  },
  {
    num: 2,
    org: 'Creative Tech Studio',
    title: { id: 'Frontend & UI/UX Designer', en: 'Frontend & UI/UX Designer' },
    sub: 'Digital Product',
    badge: 'Staff',
    period: '2025',
    icon: '🎨',
  },
  {
    num: 3,
    org: 'Fakultas Ilmu Komputer',
    title: { id: 'Asisten Praktikum Pemrograman Web', en: 'Web Programming Teaching Assistant' },
    sub: 'Academic',
    badge: 'Assistant',
    period: '2025',
    icon: '📘',
  },
  {
    num: 4,
    org: 'Tech Incubator Internship',
    title: { id: 'UI/UX Designer Intern', en: 'UI/UX Designer Intern' },
    sub: 'Internship',
    badge: 'Intern',
    period: '2024',
    icon: '🚀',
  },
  {
    num: 5,
    org: 'Nusantara Data Network',
    title: { id: 'Network Management Intern', en: 'Network Management Intern' },
    sub: 'Infrastructure',
    badge: 'Intern',
    period: '2023',
    icon: '🔌',
  },
];

export const portfolioProjects: PortfolioProject[] = [
  {
    id: 'p1',
    title: 'KopiKita POS',
    description: {
      id: 'Aplikasi kasir & manajemen stok ringan untuk kedai kopi lokal dengan sinkronisasi real-time.',
      en: 'Lightweight point-of-sale & inventory web app built for local coffee shops with real-time sync.',
    },
    tags: ['Astro', 'TypeScript', 'Tailwind'],
    gradient: 'from-blue-600 via-indigo-600 to-violet-600',
    emoji: '☕',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
  },
  {
    id: 'p2',
    title: 'RisetIn Platform',
    description: {
      id: 'Platform digital berbasis AI yang mempercepat proses kolaborasi riset mahasiswa & industri.',
      en: 'AI-assisted digital platform accelerating research collaboration between students and industry.',
    },
    tags: ['React', 'Node.js', 'AI'],
    gradient: 'from-emerald-500 via-teal-600 to-cyan-600',
    emoji: '🔬',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
  },
  {
    id: 'p3',
    title: 'Luma Campus App',
    description: {
      id: 'Aplikasi personal asisten kampus untuk jadwal, tugas, dan navigasi kegiatan mahasiswa.',
      en: 'Personal campus assistant web app for schedules, assignments, and student activity tracking.',
    },
    tags: ['TypeScript', 'UI/UX', 'PWA'],
    gradient: 'from-sky-500 via-blue-600 to-indigo-600',
    emoji: '📱',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
  },
  {
    id: 'p4',
    title: 'OceanCart',
    description: {
      id: 'Marketplace hasil laut segar yang menghubungkan nelayan lokal langsung ke konsumen.',
      en: 'Fresh seafood marketplace connecting local fishermen directly with consumers.',
    },
    tags: ['Astro', 'Tailwind', 'Stripe'],
    gradient: 'from-cyan-500 via-sky-600 to-blue-700',
    emoji: '🌊',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
  },
  {
    id: 'p5',
    title: 'NusaNotes',
    description: {
      id: 'Ruang catatan cepat berbasis markdown dengan pintasan keyboard dan mode fokus.',
      en: 'Fast markdown-first note workspace featuring keyboard shortcuts and focus mode.',
    },
    tags: ['TypeScript', 'Markdown', 'CSS'],
    gradient: 'from-amber-500 via-orange-500 to-rose-500',
    emoji: '📝',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
  },
  {
    id: 'p6',
    title: 'PalettePop',
    description: {
      id: 'Generator palet warna interaktif untuk desainer UI lengkap dengan pengecekan kontras.',
      en: 'Interactive color palette generator for UI designers with WCAG contrast checking.',
    },
    tags: ['Canvas', 'TypeScript', 'Design'],
    gradient: 'from-purple-600 via-fuchsia-600 to-pink-600',
    emoji: '🎨',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
  },
];

export const certificates: CertificateItem[] = [
  { id: 'c1', title: 'Frontend Web Development Expert', issuer: 'Dicoding Indonesia', year: '2025', accent: 'from-blue-500 to-cyan-500', url: '#' },
  { id: 'c2', title: 'UI/UX Design & Prototyping', issuer: 'Google Career Certificates', year: '2025', accent: 'from-indigo-500 to-purple-500', url: '#' },
  { id: 'c3', title: 'TypeScript & Modern Web Apps', issuer: 'DevAcademy', year: '2024', accent: 'from-sky-500 to-blue-600', url: '#' },
  { id: 'c4', title: 'Pemateri Workshop Web Modern', issuer: 'Himpunan Mahasiswa TI', year: '2025', accent: 'from-amber-500 to-orange-500', url: '#' },
  { id: 'c5', title: 'Cloud & Deployment Fundamentals', issuer: 'CloudSkills', year: '2024', accent: 'from-emerald-500 to-teal-500', url: '#' },
  { id: 'c6', title: 'Responsive Web & Accessibility', issuer: 'freeCodeCamp', year: '2024', accent: 'from-violet-500 to-fuchsia-500', url: '#' },
];

export const awards: AwardItem[] = [
  { id: 'a1', title: 'Best Category UI/UX Designer', event: 'National IT Competition', rank: 'Winner', year: '2025', accent: 'from-amber-400 to-yellow-600' },
  { id: 'a2', title: 'Finalist Web Innovation', event: 'TechFest Nasional', rank: 'Finalist', year: '2025', accent: 'from-blue-500 to-indigo-600' },
  { id: 'a3', title: 'Bronze Medal App Design', event: 'Student Innovation Expo', rank: 'Bronze', year: '2024', accent: 'from-orange-500 to-amber-700' },
  { id: 'a4', title: 'Top 5 Hackathon Builder', event: 'Campus Hack', rank: 'Top 5', year: '2024', accent: 'from-purple-500 to-pink-600' },
  { id: 'a5', title: 'Best Creative Portfolio', event: 'Community Showcase', rank: '1st Place', year: '2025', accent: 'from-emerald-500 to-cyan-600' },
];

export const galleryPolaroids = [
  { title: 'Tech Summit 2025', emoji: '🎤', bg: 'from-blue-500 to-indigo-600', rotate: '-rotate-6' },
  { title: 'UI/UX Sprint', emoji: '🖌️', bg: 'from-purple-500 to-pink-500', rotate: 'rotate-3' },
  { title: 'Hackathon Night', emoji: '⚡', bg: 'from-amber-500 to-orange-600', rotate: '-rotate-3' },
  { title: 'Campus Dev Meetup', emoji: '👥', bg: 'from-emerald-500 to-teal-600', rotate: 'rotate-6' },
  { title: 'Design Showcase', emoji: '🏆', bg: 'from-sky-500 to-cyan-600', rotate: '-rotate-2' },
];

export const socials = [
  { name: 'LinkedIn', handle: 'in/pahan', url: 'https://linkedin.com', badge: 'in', bg: 'bg-blue-600' },
  { name: 'Instagram', handle: '@pahan.dev', url: 'https://instagram.com', badge: 'IG', bg: 'bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600' },
  { name: 'GitHub', handle: '@pahan-project', url: 'https://github.com', badge: 'GH', bg: 'bg-zinc-900' },
  { name: 'TikTok', handle: '@pahan.dev', url: 'https://tiktok.com', badge: 'TT', bg: 'bg-black' },
];

export const initialComments = [
  { name: 'zahra', text: 'Izin buat jadi referensi ya kak!', date: 'Dec 18, 2026', avatarBg: 'bg-blue-500' },
  { name: 'laurela', text: 'kerenn bang 🔥', date: 'Dec 18, 2026', avatarBg: 'bg-purple-500' },
  { name: 'nissa', text: 'Izin buat referensi, keren banget animasi belah dimensinya!', date: 'Dec 17, 2026', avatarBg: 'bg-emerald-500' },
  { name: 'rafael', text: 'kerenn king', date: 'Dec 16, 2026', avatarBg: 'bg-amber-500' },
];
