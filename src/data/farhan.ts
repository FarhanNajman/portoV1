export interface SkillGroup {
  id: string;
  label: { id: string; en: string };
  items: string[];
  note?: { id: string; en: string };
}

export interface ProjectItem {
  id: string;
  title: string;
  category: { id: string; en: string };
  course?: { id: string; en: string };
  semester: string;
  shortDesc: { id: string; en: string };
  fullDesc: { id: string; en: string };
  contribution?: { id: string; en: string };
  focusPoints?: { id: string; en: string }[];
  tech?: string[];
  thumbnailType: 'hmjbi' | 'himatekinfo' | 'hotel' | 'barantau';
  image?: string; // Optional: replace with '/images/project.png' when real screenshots are ready
}

export const farhanProfile = {
  monogram: 'FN',
  name: 'Farhan Najman',
  email: 'farhannajman2217@gmail.com',
  githubUrl: 'https://github.com/FarhanNajman',
  githubHandle: 'github.com/FarhanNajman',
  instagramUrl: 'https://www.instagram.com/frhn_njmn?gwpx=Zmx6NzZoNXg2MjR4',
  tiktokUrl: 'https://www.tiktok.com/@frhn_njmn?_r=1&_t=ZS-9CKgj8qUvR3',
  location: 'Kota Pariaman, Sumatera Barat, Indonesia',
  education: {
    institution: 'Politeknik Negeri Padang',
    program: 'D3 Manajemen Informatika',
    semester: 'Semester 5',
    gpa: '3,35',
  },
  roles: [
    'Aspiring Web Developer',
    'Web Development Enthusiast',
    'AI-Assisted Developer',
  ],
  focusAreas: {
    id: [
      'Web Development',
      'Backend Development',
      'Website & Sistem Informasi',
      'AI-Assisted Software Development',
    ],
    en: [
      'Web Development',
      'Backend Development',
      'Websites & Information Systems',
      'AI-Assisted Software Development',
    ],
  },
};

export const skillGroups: SkillGroup[] = [
  {
    id: 'web-dev',
    label: { id: 'Web Development', en: 'Web Development' },
    items: ['PHP', 'HTML', 'CSS', 'JavaScript (Basic)'],
  },
  {
    id: 'framework-db',
    label: { id: 'Framework & Database', en: 'Framework & Database' },
    items: ['Laravel', 'MySQL'],
  },
  {
    id: 'tools',
    label: { id: 'Development Tools', en: 'Development Tools' },
    items: ['Visual Studio Code', 'Git', 'GitHub', 'Postman'],
  },
  {
    id: 'ai',
    label: { id: 'AI-Assisted Development', en: 'AI-Assisted Development' },
    items: ['Antigravity', 'ChatGPT'],
    note: {
      id: 'Menggunakan Antigravity sebagai coding agent serta ChatGPT untuk menyusun prompt, merencanakan implementasi fitur, debugging, dan memecahkan masalah teknis.',
      en: 'Using Antigravity as a coding agent and ChatGPT to craft prompts, plan feature implementations, debug, and solve technical problems.',
    },
  },
  {
    id: 'additional',
    label: { id: 'Additional Knowledge', en: 'Additional Knowledge' },
    items: ['Docker (Basic)', 'REST API (Basic)', 'Flutter (Basic)'],
  },
];

export const projectsList: ProjectItem[] = [
  {
    id: 'hmjbi',
    title: 'Sistem Informasi Organisasi HMJBI',
    category: { id: 'Group Project', en: 'Group Project' },
    course: { id: 'Mata Kuliah: Proyek Utama', en: 'Course: Main Project' },
    semester: 'Semester 5',
    shortDesc: {
      id: 'Proyek kelompok untuk mendukung kebutuhan informasi dan pengelolaan organisasi mahasiswa HMJBI.',
      en: 'Group project built to support information needs and organizational management for HMJBI.',
    },
    fullDesc: {
      id: 'Sistem informasi organisasi HMJBI merupakan proyek kelompok pada mata kuliah Proyek Utama (Semester 5) yang dikembangkan untuk mendukung kebutuhan informasi dan pengelolaan organisasi mahasiswa.',
      en: 'The HMJBI Organization Information System is a group project developed for the Main Project course (Semester 5) to support information delivery and student organization management.',
    },
    contribution: {
      id: 'Terlibat dalam pengembangan fitur sistem informasi, pengelolaan data, serta kolaborasi pengembangan menggunakan Git dan GitHub.',
      en: 'Involved in developing information system features, data management, and collaborative development using Git and GitHub.',
    },
    tech: ['Laravel', 'PHP', 'MySQL'],
    thumbnailType: 'hmjbi',
    image: '/images/projects/hmjbi.png',
  },
  {
    id: 'hima-tekinfo',
    title: 'Sistem Informasi HIMA Tekinfo',
    category: { id: 'Group Project', en: 'Group Project' },
    course: { id: 'Mata Kuliah: Project Based Learning (PBL)', en: 'Course: Project Based Learning (PBL)' },
    semester: 'Semester 3',
    shortDesc: {
      id: 'Proyek kelompok berbasis PBL untuk mendukung kebutuhan informasi dan aktivitas organisasi HIMA Tekinfo.',
      en: 'Project Based Learning (PBL) group project supporting information needs and organizational activities for HIMA Tekinfo.',
    },
    fullDesc: {
      id: 'Proyek pengembangan sistem informasi HIMA Tekinfo yang dikerjakan secara berkelompok sebagai bagian dari pembelajaran berbasis proyek (PBL) pada Semester 3 untuk mendukung kebutuhan informasi dan aktivitas organisasi.',
      en: 'A collaborative information system development project for HIMA Tekinfo built as part of Project Based Learning (PBL) in Semester 3 to support organizational information and activities.',
    },
    thumbnailType: 'himatekinfo',
  },
  {
    id: 'reservasi-hotel',
    title: 'Website Reservasi Hotel',
    category: { id: 'Personal Project', en: 'Personal Project' },
    course: { id: 'Mata Kuliah: Framework', en: 'Course: Framework' },
    semester: 'Semester 4',
    shortDesc: {
      id: 'Website reservasi hotel yang dikembangkan secara mandiri sebagai penerapan pembelajaran framework web.',
      en: 'Hotel reservation website developed independently to apply web framework concepts in practice.',
    },
    fullDesc: {
      id: 'Website reservasi hotel yang dikembangkan secara mandiri pada mata kuliah Framework (Semester 4) sebagai penerapan pembelajaran framework Laravel dalam membangun aplikasi berbasis web.',
      en: 'An independently built hotel reservation website for the Framework course (Semester 4), applying Laravel framework concepts to build a structured web application.',
    },
    tech: ['Laravel'],
    thumbnailType: 'hotel',
    image: '/images/projects/hotel.png',
  },
  {
    id: 'barantau',
    title: 'BARANTAU — Marketplace Barang Bekas',
    category: { id: 'E-Commerce & Entrepreneurship Project', en: 'E-Commerce & Entrepreneurship Project' },
    semester: 'Semester 5',
    shortDesc: {
      id: 'Marketplace barang bekas yang mempertemukan penjual dan calon pembeli dengan konsep kewirausahaan.',
      en: 'Secondhand goods marketplace connecting sellers and buyers, combining web development with entrepreneurship.',
    },
    fullDesc: {
      id: 'BARANTAU merupakan proyek marketplace barang bekas yang dirancang untuk mempertemukan penjual dan calon pembeli, menggabungkan pengembangan website dengan konsep bisnis e-commerce dan kewirausahaan.',
      en: 'BARANTAU is a secondhand marketplace project designed to connect sellers and prospective buyers, combining web development with e-commerce business and entrepreneurship.',
    },
    focusPoints: [
      { id: 'Pengembangan konsep marketplace', en: 'Marketplace concept development' },
      { id: 'Perancangan identitas visual', en: 'Visual identity design' },
      { id: 'Perancangan tampilan website', en: 'Website interface design' },
      { id: 'Implementasi fitur marketplace', en: 'Marketplace feature implementation' },
    ],
    thumbnailType: 'barantau',
    image: '/images/projects/barantau.png',
  },
];
