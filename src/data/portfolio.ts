export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  status: string;
  summary: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Web Applications' | 'Management Systems';
  shortDescription: string;
  overview: string;
  highlights: string[];
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  category: string;
  description: string;
}

export const PROFILE = {
  name: 'Pooja Korapati',
  shortRole: 'B.Tech CSE (AI & ML) Student',
  degree: 'B.Tech CSE – Artificial Intelligence and Machine Learning',
  university: 'REVA University',
  currentYear: '2nd Year',
  headline: 'Building thoughtful web software while exploring AI and Machine Learning.',
  heroDescription:
    'Second-year Computer Science Engineering student at REVA University specializing in Artificial Intelligence and Machine Learning, focused on clean frontend development and practical full-stack applications.',
  aboutParagraphs: [
    'I am Pooja Korapati, currently in my 2nd year of B.Tech in Computer Science and Engineering with a specialization in Artificial Intelligence and Machine Learning at REVA University.',
    'My academic journey combines core computer science principles—programming, data structures, and database systems—with an active interest in modern web development and applied AI/ML.',
    'Outside the classroom, I enjoy building structured web applications, coordinating technical community events with AiFi, and competing and leading in university athletics.',
  ],
  resume: {
    path: '/resume.pdf',
    fileName: 'Pooja_Korapati_Resume.pdf',
    note: 'Placeholder PDF ready for download. Replace public/resume/Pooja_Korapati_Resume.pdf with your final resume file before deployment.',
  },
  contact: {
    email: 'poojakorapati1907@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/pooja-korapati',
    githubUrl: 'https://github.com/poojakorapati',
  },
};

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech-reva',
    degree: 'B.Tech CSE – Artificial Intelligence and Machine Learning',
    institution: 'REVA University',
    period: '2nd Year (Ongoing)',
    status: 'Undergraduate',
    summary:
      'Pursuing undergraduate studies in Computer Science Engineering with specialization in Artificial Intelligence and Machine Learning, developing skills across programming, databases, and software engineering.',
  },
  {
    id: 'pre-university',
    degree: 'Pre-University Education (Class 12)',
    institution: 'Pre-University College',
    period: 'Completed',
    status: 'Higher Secondary',
    summary:
      'Completed pre-university studies with a focus on science and mathematics, building the analytical foundation for computer science and engineering.',
  },
  {
    id: 'class-10',
    degree: 'Secondary School Education (Class 10)',
    institution: 'High School',
    period: 'Completed',
    status: 'Secondary',
    summary:
      'Completed Class 10 foundational education across mathematics, science, and core academic disciplines.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    items: ['Python', 'Java', 'C', 'JavaScript', 'TypeScript'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    items: ['HTML5', 'CSS3', 'React', 'Tailwind CSS', 'Responsive UI'],
  },
  {
    id: 'databases',
    title: 'Database Technologies',
    items: ['SQL', 'MySQL', 'Relational Database Design'],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Vite'],
  },
  {
    id: 'deployment',
    title: 'Deployment Platforms',
    items: ['Vercel', 'GitHub Pages'],
  },
];

/**
 * Easy-to-update project catalog.
 * Add or update githubUrl and optional liveUrl for each project as repositories go live.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'student-management-system',
    title: 'Student Management System',
    category: 'Management Systems',
    shortDescription:
      'Structured academic records system for organizing student profiles, course enrollments, and administrative updates.',
    overview:
      'A dedicated management application built to centralize student information, streamline record creation and updates, and simplify academic data lookups.',
    highlights: [
      'Create, view, update, and remove student records cleanly',
      'Structured tabular views for academic and enrollment details',
      'Search and filter capabilities for fast student lookup',
    ],
    techStack: ['React', 'TypeScript', 'SQL', 'Tailwind CSS'],
    githubUrl: 'https://github.com/poojakorapati/student-management-system',
  },
  {
    id: 'ipl-ticket-booking-system',
    title: 'IPL Ticket Booking System',
    category: 'Web Applications',
    shortDescription:
      'Interactive match ticket booking interface for browsing IPL fixtures, choosing seating tiers, and confirming reservations.',
    overview:
      'An end-to-end ticket booking web application designed around IPL match schedules, allowing users to inspect match details, select stadium stands, and review booking summaries.',
    highlights: [
      'Match fixture browser with team and venue details',
      'Seat category selection and ticket quantity calculation',
      'Clear booking confirmation flow and summary view',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'MySQL'],
    githubUrl: 'https://github.com/poojakorapati/ipl-ticket-booking-system',
  },
  {
    id: 'college-event-registration-system',
    title: 'College Event Registration System',
    category: 'Management Systems',
    shortDescription:
      'Campus event portal enabling students to discover upcoming college events and complete participant registrations.',
    overview:
      'A web platform built to simplify how college events are listed and managed, providing students with a single place to browse event details and register online.',
    highlights: [
      'Organized event directory with schedule and category details',
      'Validated student registration form workflow',
      'Structured participant tracking for event coordinators',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'SQL'],
    githubUrl: 'https://github.com/poojakorapati/college-event-registration-system',
  },
  {
    id: 'my-notes-application',
    title: 'My Notes – Notes Management Application',
    category: 'Web Applications',
    shortDescription:
      'Clean notes management workspace for writing, categorizing, searching, and editing study and project notes.',
    overview:
      'A focused note-taking web application tailored for everyday academic and coding notes, emphasizing fast editing, clear organization, and persistent local state.',
    highlights: [
      'Create, edit, and delete notes with instant UI updates',
      'Keyword search and organized note listing',
      'Clean, distraction-free reading and writing layout',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
    githubUrl: 'https://github.com/poojakorapati/my-notes-app',
  },
  {
    id: 'grocery-mart',
    title: 'Grocery Mart',
    category: 'Web Applications',
    shortDescription:
      'Responsive online grocery storefront with category browsing, item selection, and dynamic shopping cart controls.',
    overview:
      'A storefront web application for everyday grocery shopping, featuring clean product cards, category organization, and an interactive cart for managing item quantities and order totals.',
    highlights: [
      'Product catalog organized by everyday grocery categories',
      'Interactive add-to-cart, quantity adjustment, and subtotal calculation',
      'Responsive layout designed for desktop and mobile browsing',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'React'],
    githubUrl: 'https://github.com/poojakorapati/grocery-mart',
  },
  {
    id: 'spaceslot-classroom-availability-finder',
    title: 'SpaceSlot – Classroom Availability Finder',
    category: 'Web Applications',
    shortDescription:
      'SpaceSlot is a web-based classroom availability finder that helps administrators, faculty and students identify available rooms based on timetable schedules.',
    overview:
      'SpaceSlot is a web-based classroom availability finder that helps administrators, faculty and students identify available rooms based on timetable schedules.',
    highlights: [
      'Room availability checking based on selected time slots',
      'Timetable management across different years and sections',
      'Automatic timetable conflict detection',
      'Shared facility identification',
      'Role-based login for Admin, Faculty and Students',
      'Email OTP verification for administrators',
    ],
    techStack: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'Supabase',
      'Vite',
    ],
    githubUrl: 'https://github.com/Pooja192007/SpaceSlot',
    liveUrl: 'https://spaceslot.onrender.com',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'discus-throw-2026',
    title: "Second Place — Women's Discus Throw",
    organization: 'REVA Annual Athletic Meet 2026',
    category: 'Athletics',
    description:
      "Secured Second Place in the Women's Discus Throw event at the REVA Annual Athletic Meet 2026.",
  },
  {
    id: 'orion-sports-colead',
    title: 'Orion Sports Co-Lead',
    organization: 'Orion Sports',
    category: 'Leadership',
    description:
      'Serving as Co-Lead at Orion Sports, helping organize sporting initiatives, coordinate teams, and foster campus athletic participation.',
  },
  {
    id: 'aifi-event-coordinator',
    title: 'Event Coordinator',
    organization: 'AiFi – The AIML Tech Community',
    category: 'Technical Community',
    description:
      'Coordinating technical events, community sessions, and student collaborations within AiFi – The AIML Tech Community.',
  },
];
