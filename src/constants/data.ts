// Portfolio data based on Raushan Kumar's resume
export const PERSONAL_INFO = {
  name: 'Raushan Kumar',
  title: 'Software Developer & ML Enthusiast',
  tagline: 'Crafting elegant solutions with code, data, and innovation.',
  location: 'Greater Noida',
  phone: '+91-8226822758',
  email: 'rk446842@gmail.com',
  resume: '/resume.pdf',
  github: 'https://github.com/Raushan0921',
  linkedin: 'https://www.linkedin.com/in/raushan-kumar-01989327a',
  profilePhoto: '/profile.jpg', // Add your profile photo as profile.jpg in public folder
};

export const EDUCATION = [
  {
    id: 1,
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Noida International University',
    duration: '2024 – 2026',
    status: 'Pursuing',
    icon: '🎓',
  },
  {
    id: 2,
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Gopal Narayan Singh University',
    duration: '2021 – 2024',
    cgpa: '7.34',
    icon: '📚',
  },
  {
    id: 3,
    degree: 'Class 12 (Science)',
    institution: 'BSEB',
    year: '2020',
    icon: '📖',
  },
  {
    id: 4,
    degree: 'Class 10',
    institution: 'CBSE',
    year: '2018',
    icon: '✏️',
  },
];

export const SKILLS = [
  {
    id: 1,
    category: 'Languages',
    items: ['C', 'C++', 'Java', 'Python', 'MySQL'],
  },
  {
    id: 2,
    category: 'Web Technologies',
    items: ['HTML', 'CSS', '.NET Framework', 'JavaScript', 'React'],
  },
  {
    id: 3,
    category: 'Core Concepts',
    items: ['Data Structures', 'Algorithms', 'Machine Learning', 'Object-Oriented Programming'],
  },
  {
    id: 4,
    category: 'Tools & IDE',
    items: ['VS Code', 'PyCharm', 'IntelliJ', 'Git', 'GitHub'],
  },
];

export const PROJECTS = [
  {
    id: 1,
    title: 'Face Recognition Based Attendance System',
    description:
      'Smart attendance automation system that leverages face recognition technology to eliminate proxy attendance and manual entry errors. Uses advanced ML algorithms for accurate facial detection and matching.',
    technologies: ['Python', 'Machine Learning', 'OpenCV', 'Numpy'],
    features: [
      'Real-time face detection and recognition',
      'Automated attendance logging',
      'Duplicate prevention mechanism',
      'High accuracy processing',
    ],
    impact: 'Eliminates proxy and manual attendance',
    link: 'https://github.com/Raushan0921/face-recognition-based-attendance-system',
  },
  {
    id: 2,
    title: 'Booking.com Clone',
    description:
      'Fully responsive hotel booking platform replicating core Booking.com functionality. Features dynamic property listings, advanced search filters, and interactive booking interface.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'jQuery'],
    features: [
      'Responsive UI design',
      'Dynamic property listings',
      'Advanced search and filtering',
      'Interactive booking interface',
      'Mobile-optimized layout',
    ],
    impact: 'Professional booking experience across all devices',
    link: '#',
  },
  {
    id: 3,
    title: 'House Price Prediction Model',
    description:
      'Machine Learning model that accurately predicts residential property prices using data analysis and regression techniques. Analyzes multiple property features for precise valuation.',
    technologies: ['Python', 'Machine Learning', 'Pandas', 'Scikit-learn'],
    features: [
      'Multi-feature analysis',
      'Data preprocessing and cleaning',
      'Model training and validation',
      'Accurate price predictions',
    ],
    impact: 'Data-driven property valuation insights',
    link: 'https://colab.research.google.com/drive/1BTlDt__8B1854JPUizQDo4-RPPAXU951?usp=sharing',
  },
];

export const EXPERIENCE = [
  {
    id: 1,
    position: 'Web Development Intern',
    company: 'Bharat Intern',
    duration: 'Oct – Nov 2023',
    description: 'Developed responsive web interfaces and gained hands-on experience with modern web development practices.',
    skills: ['Web Development', 'Responsive Design', 'Client Interaction'],
  },
];

export const CERTIFICATIONS = [
  {
    id: 1,
    title: 'Web Animation using JavaScript Bootcamp',
    issuer: 'DevTown',
    date: '2023',
    icon: '🎬',
  },
  {
    id: 2,
    title: 'Web Development Internship Completion',
    issuer: 'Bharat Intern',
    date: '2023',
    icon: '🏅',
  },
  {
    id: 3,
    title: 'Introduction to Machine Learning',
    issuer: 'AWS',
    date: '2023',
    icon: '🤖',
  },
  {
    id: 4,
    title: 'Industrial Training',
    issuer: 'ITECHDREAMS',
    date: '2023',
    icon: '🏭',
  },
];

export const SOCIAL_LINKS = [
  {
    id: 1,
    name: 'Email',
    url: 'mailto:rk446842@gmail.com',
    icon: '✉️',
  },
  {
    id: 2,
    name: 'Phone',
    url: 'tel:+918226822758',
    icon: '📱',
  },
  {
    id: 3,
    name: 'GitHub',
    url: 'https://github.com/Raushan0921',
    icon: '💻',
  },
  {
    id: 4,
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/raushan-kumar-01989327a',
    icon: '🔗',
  },
];
