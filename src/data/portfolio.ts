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
  category: 'Full-Stack' | 'AI & Geospatial' | 'Web Application' | 'Collaborative Python Project';
  roleNote?: string;
  shortDescription: string;
  overview: string;
  highlights: string[];
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  kind: 'Certification' | 'Participation' | 'Achievement';
  imageUrl: string;
  originalFileName?: string;
  originalFileUrl?: string;
  verificationUrl?: string;
  details: string;
}

export interface RecognitionItem {
  id: string;
  title: string;
  context: string;
  category: 'Athletics' | 'Sports' | 'Leadership';
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  category: string;
  description: string;
}

export const PROFILE = {
  name: 'Pooja Korapati',
  shortRole: 'Aspiring AI & ML and Full-Stack Developer',
  degree: 'B.Tech in Computer Science and Engineering (AI & ML)',
  university: 'REVA University',
  location: 'Bengaluru, India',
  currentYear: '2nd Year · 3rd Semester',
  academicHighlight: 'SGPA 9.45 (Sem 1) · 9.43 (Sem 2)',
  headline: 'Aspiring AI & ML and Full-Stack Developer building practical web software.',
  heroDescription:
    'Second-year B.Tech Computer Science and Engineering (AI & ML) student at REVA University, building full-stack web applications, data-driven tools, and AI-assisted problem-solving projects.',
  aboutParagraphs: [
    'I am Pooja Korapati, a 2nd-year B.Tech Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at REVA University, Bengaluru.',
    'My work focuses on practical software development and problem-solving—combining React, TypeScript, Node.js, and Supabase for full-stack web applications with Python-based data analysis and AI exploration.',
    'Alongside academics, I contribute to technical community events as an Event Management Team Coordinator at AiFi and co-lead campus sports initiatives with Orion Sports.',
  ],
  resume: {
    path: '/resume.pdf',
    fileName: 'Pooja_Korapati_Resume.pdf',
    note: 'Official PDF resume containing academic records, technical skills, projects, certifications, and activities.',
  },
  contact: {
    email: 'poojakorapati1907@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/pooja-korapati-078020391/',
    githubUrl: 'https://github.com/Pooja192007',
  },
};

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech-reva',
    degree: 'B.Tech in Computer Science and Engineering (AI & ML)',
    institution: 'REVA University, Bengaluru',
    period: '2nd Year · 3rd Semester (Ongoing)',
    status: 'Undergraduate',
    summary: 'Academic Performance: SGPA 9.45 (Semester 1) | 9.43 (Semester 2).',
  },
  {
    id: 'class-12-puc',
    degree: 'Class 12 (Pre-University)',
    institution: 'Sri Chaitanya PU College',
    period: '2024 – 2025',
    status: 'Higher Secondary',
    summary: 'Karnataka Pre-University Course · Score: 573 / 600.',
  },
  {
    id: 'class-10-cbse',
    degree: 'Class 10',
    institution: 'CBSE',
    period: '2023',
    status: 'Secondary',
    summary: 'Completed Central Board of Secondary Education (Class X).',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming-languages',
    title: 'Programming Languages',
    items: ['Python', 'JavaScript', 'TypeScript', 'C', 'Java'],
  },
  {
    id: 'frontend-development',
    title: 'Frontend Development',
    items: ['HTML5', 'CSS3', 'React', 'Tailwind CSS', 'Responsive UI'],
  },
  {
    id: 'backend-development',
    title: 'Backend Development',
    items: ['Node.js', 'Express.js', 'Streamlit'],
  },
  {
    id: 'databases',
    title: 'Databases',
    items: ['Supabase', 'SQL', 'MySQL'],
  },
  {
    id: 'developer-tools',
    title: 'Developer Tools and Platforms',
    items: ['Git', 'GitHub', 'VS Code', 'Vite', 'Vercel', 'Render', 'GitHub Pages'],
  },
  {
    id: 'aiml-technologies',
    title: 'AI/ML and Related Technologies',
    items: [
      'Data Analysis with Python',
      'Data Visualization with Python',
      'NumPy & SciPy',
      'OpenCV',
      'Google Gemini API',
      'RapidFuzz & spaCy',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'spaceslot-classroom-availability-finder',
    title: 'SpaceSlot – Classroom Availability Finder',
    category: 'Full-Stack',
    roleNote: 'Co-developed full-stack web application',
    shortDescription:
      'Web-based classroom availability finder that helps administrators, faculty, and students identify available rooms from timetable schedules.',
    overview:
      'SpaceSlot is a full-stack React, Express, and Supabase application built to streamline classroom allocation in educational institutions, detect timetable overlaps, and provide role-specific room availability workflows.',
    highlights: [
      'Room availability lookup based on selected time slots',
      'Timetable PDF parsing and schedule management across years and sections',
      'Automatic timetable conflict detection and resolution tools',
      'Shared facility identification (such as libraries)',
      'Role-based login for Admin, Faculty, and Students with email OTP verification for administrators',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'Supabase', 'Vite'],
    githubUrl: 'https://github.com/Pooja192007/SpaceSlot',
    liveUrl: 'https://spaceslot.onrender.com',
  },
  {
    id: 'satquery-ai-geospatial',
    title: 'SatQuery AI – Geospatial Intelligence Platform',
    category: 'AI & Geospatial',
    roleNote: 'Smart India Hackathon pre-selection MVP',
    shortDescription:
      'Python and Streamlit remote-sensing assistant that routes satellite imagery queries across VQA, object grounding, change detection, and optical–SAR fusion.',
    overview:
      'Developed as the GEORE MVP for remote-sensing image analysis, SatQuery AI uses a deterministic query router and vision-language model client (Google Gemini with NVIDIA fallback support) paired with an image-processing toolkit.',
    highlights: [
      'Rule-based query classification across VQA, Grounding, Change Detection, and Optical–SAR Fusion',
      'Vision-language model integration via the Google Gemini SDK with configurable fallback',
      'Remote-sensing image toolkit built with OpenCV, NumPy, SciPy, and Pillow',
      'Interactive Streamlit web interface for uploading and querying satellite imagery',
    ],
    techStack: ['Python', 'Streamlit', 'Google Gemini API', 'OpenCV', 'NumPy', 'SciPy', 'Pillow'],
    githubUrl: 'https://github.com/Pooja192007/Geore',
  },
  {
    id: 'student-management-system',
    title: 'Student Management System',
    category: 'Web Application',
    roleNote: 'Solo full-stack frontend & Supabase integration',
    shortDescription:
      'Multi-page React and Supabase application for organizing student profiles, courses, attendance tracking, and academic records.',
    overview:
      'A dedicated student administration web application built with React, React Router, and Supabase, providing authenticated navigation across student, course, attendance, and academic record pages.',
    highlights: [
      'User login flow and multi-page navigation with React Router',
      'Dedicated modules for Students, Courses, Attendance, and Academic Records',
      'Supabase client integration for cloud-backed data storage',
      'Deployed as a live web application on Vercel',
    ],
    techStack: ['React', 'JavaScript', 'React Router', 'Supabase', 'Vite', 'CSS3', 'HTML5'],
    githubUrl: 'https://github.com/Pooja192007/Student_management_system',
    liveUrl: 'https://student-management-system-six-nu.vercel.app',
  },
  {
    id: 'resume-builder',
    title: 'Resume Builder',
    category: 'Collaborative Python Project',
    roleNote: 'Team project (repo owned by parthi1817) · Contributed AI report modules',
    shortDescription:
      'Collaborative Streamlit-based PDF resume analyzer and ATS scorer; contributed the AI report modules for feedback, readiness, strengths, weaknesses, and recommendations.',
    overview:
      'A 2nd-semester collaborative Python project led by parthi1817 with contributions from Pooja192007 and pragna165. The application parses uploaded PDF resumes, calculates an ATS score, and generates structured career feedback. My direct contribution was implementing the AI report modules inside the ai/ package.',
    highlights: [
      'Contributed the AI report modules (final report, feedback, readiness, strengths, weaknesses, and recommendations)',
      'PDF resume parsing (PyPDF2) and skill extraction using exact, alias, and fuzzy matching (RapidFuzz)',
      'Section detection for Projects, Internships, and Certifications with weighted ATS scoring',
      'Multi-domain career support inside a Streamlit interface',
    ],
    techStack: ['Python', 'Streamlit', 'PyPDF2', 'RapidFuzz', 'spaCy'],
    githubUrl: 'https://github.com/parthi1817/resume_builder',
  },
  {
    id: 'webdev-cineverse',
    title: 'WebDev',
    category: 'Web Application',
    roleNote: 'Web development activity (CINEVERSE)',
    shortDescription:
      'Movie ticket booking web application (CINEVERSE) featuring movie listings, showtimes, seat category pricing, and an interactive booking form.',
    overview:
      'Developed as a web development project, CINEVERSE lets visitors browse currently showing movies, view posters, trailers, and showtimes, select Silver, Gold, or Premium seat categories with automatic price calculation, and submit ticket bookings.',
    highlights: [
      'Movie catalog display with posters, showtimes, trailers, and music sections',
      'Seat tier selection (Silver ₹150, Gold ₹200, Premium ₹300) with automatic ticket price calculation',
      'Ticket booking form with user name, email input, and confirmation flow',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript'],
    githubUrl: 'https://github.com/Pooja192007/webdev',
  },
];

export const TECHNICAL_CERTIFICATIONS: CertificateItem[] = [
  {
    id: 'ibm-python-101',
    title: 'Python 101 for Data Science',
    issuer: 'IBM SkillsBuild (Cognitive Class)',
    date: 'May 21, 2026',
    kind: 'Certification',
    imageUrl: '/certificates/python/python-101-for-data-science.png',
    originalFileName: 'R25EA166.pdf (Page 1 of 3)',
    originalFileUrl: '/certificates/python/R25EA166.pdf',
    verificationUrl:
      'https://courses.skillsbuild.skillsnetwork.site/certificates/01cc7639fad54cf896bf8a51b72a7bbc',
    details: 'Course code PY0101EN, provided by IBM on IBM Developer Skills Network.',
  },
  {
    id: 'ibm-data-analysis-python',
    title: 'Data Analysis with Python',
    issuer: 'IBM SkillsBuild',
    date: 'May 24, 2026',
    kind: 'Certification',
    imageUrl: '/certificates/python/data-analysis-with-python.png',
    originalFileName: 'R25EA166.pdf (Page 2 of 3)',
    originalFileUrl: '/certificates/python/R25EA166.pdf',
    verificationUrl:
      'https://courses.skillsbuild.skillsnetwork.site/certificates/14f8326e69984f5ca72f1bf23bcdb901',
    details: 'Course code DA0101EN, provided by IBM on IBM Developer Skills Network.',
  },
  {
    id: 'ibm-data-visualization-python',
    title: 'Data Visualization with Python',
    issuer: 'IBM SkillsBuild',
    date: 'May 25, 2026',
    kind: 'Certification',
    imageUrl: '/certificates/python/data-visualization-with-python.png',
    originalFileName: 'R25EA166.pdf (Page 3 of 3)',
    originalFileUrl: '/certificates/python/R25EA166.pdf',
    verificationUrl:
      'https://courses.skillsbuild.skillsnetwork.site/certificates/c559b85a9d76435287f4eb10d3c893b4',
    details: 'Course code DV0101EN, provided by IBM on IBM Developer Skills Network.',
  },
  {
    id: 'wadhwani-ignite-india',
    title: 'Ignite India 5.0 — Certificate of Content Completion',
    issuer: 'Wadhwani Foundation',
    date: 'December 26, 2025',
    kind: 'Certification',
    imageUrl: '/certificates/wadhwani/ignite-india-5.0.jpg',
    details:
      'Completed 42 hours of coursework training and assessments in ideation, business modeling, and financial planning.',
  },
  {
    id: 'udemy-dsa-python',
    title: 'The Complete Data Structures and Algorithms Course in Python',
    issuer: 'Udemy (Instructor: Elshad Karimov)',
    date: 'November 18, 2026',
    kind: 'Certification',
    imageUrl: '/certificates/udemy/complete-dsa-in-python.png',
    originalFileName: 'Pooja K_R25EA166.pdf',
    originalFileUrl: '/certificates/udemy/Pooja K_R25EA166.pdf',
    verificationUrl: 'https://ude.my/UC-3fca91a8-5fb1-4feb-bf78-0d0244422d1c',
    details: '46.5 total hours · Certificate No: UC-3fca91a8-5fb1-4feb-bf78-0d0244422d1c.',
  },
  {
    id: 'airena-hackathon-participation',
    title: '24-Hour National Level AI Hackathon — Certificate of Participation',
    issuer: 'AiFi – The AIML Club, School of CSE, REVA University, Bengaluru',
    date: 'March 06 & 07, 2026',
    kind: 'Participation',
    imageUrl: '/certificates/hackathon/ai-rena-2.0-participation.jpg',
    details: 'Participated in AI RENA 2.0 – REVA’s AI Fest (participation certificate).',
  },
];

export const ACHIEVEMENT_CERTIFICATES: CertificateItem[] = [
  {
    id: 'reva-discus-throw-2026',
    title: "2nd Place – Women's Discus Throw",
    issuer: 'Department of Physical Education & Sports, REVA University, Bengaluru',
    date: 'REVA 14th Annual Athletic Meet 2026 (AY 2026–2027)',
    kind: 'Achievement',
    imageUrl: '/certificates/achievements/reva-discus-throw-2026.jpg',
    details:
      "Secured 2nd Place (IInd place) in the Women's Discus Throw event at the REVA 14th Annual Athletic Meet 2026.",
  },
  {
    id: 'district-sports-2023-24',
    title: 'Throw Ball – District Level, 1st Place',
    issuer: 'Department of School Education (Pre-University), Government of Karnataka, Ballari',
    date: 'Academic Year 2023–24',
    kind: 'Achievement',
    imageUrl: '/certificates/achievements/district-sports-2023-24.jpg',
    details:
      'Secured 1st Place in Throw Ball during PU studies at the Ballari District-Level Pre-University Colleges Sports Meet 2023–24 (September 25–26, 2023).',
  },
];

export const ADDITIONAL_RECOGNITIONS: RecognitionItem[] = [
  {
    id: 'rec-discus',
    title: "2nd Place – Women's Discus Throw",
    context: 'REVA 14th Annual Athletic Meet 2026',
    category: 'Athletics',
  },
  {
    id: 'rec-volleyball',
    title: 'Volleyball – Taluk Level, 2nd Place',
    context: 'Achieved during schooling',
    category: 'Sports',
  },
  {
    id: 'rec-throwball',
    title: 'Throw Ball – District Level, 1st Place',
    context: 'PU Studies · District-Level PU Colleges Sports Meet (2023–24)',
    category: 'Sports',
  },
  {
    id: 'rec-spl',
    title: 'School Pupil Leader',
    context: 'Student Council Leadership',
    category: 'Leadership',
  },
];

export const EXPERIENCE_AND_ACTIVITIES: ExperienceItem[] = [
  {
    id: 'orion-sports-colead',
    role: 'Orion Sports Co-Lead',
    organization: 'ORION, REVA University',
    category: 'Student Leadership & Sports',
    description:
      'Co-leading campus sports initiatives with ORION at REVA University, coordinating teams, scheduling activities, and supporting student athletic participation.',
  },
  {
    id: 'aifi-event-coordinator',
    role: 'Event Management Team Coordinator',
    organization: 'AiFi – The AIML Tech Community',
    category: 'Technical Community',
    description:
      'Coordinating technical events, workshops, and community sessions within AiFi – The AIML Tech Community at REVA University.',
  },
];
