import smartImage from '../assets/smart-classroom.webp';
import reviewImage from '../assets/review-analysis.webp';

export const profile = {
  name: 'Vishal Dhanasekaran',
  headline: 'Software Engineer | Java | Python | Software Testing | AI/LLM | Automation & Integration',
  location: 'Bengaluru, Karnataka, India',
  phone: '+91-8072953246',
  email: 'vishaldhanasekaran001@gmail.com',
  linkedin: 'https://www.linkedin.com/in/vishal-dhanasekaran-416a802a0/',
  github: 'https://github.com/Vishal06-D',
};

export const resumeFile = 'Vishal_Dhanasekaran_Software_Engineer_Resume.pdf';

export const navItems = ['Home', 'About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact'] as const;

export const skillGroups = [
  { title: 'Programming Languages', icon: 'code', skills: ['Java', 'Python', 'C'] },
  { title: 'Software Engineering & Core CS', icon: 'cpu', skills: ['Object-Oriented Programming', 'Data Structures', 'DBMS', 'Operating Systems', 'SDLC', 'Debugging'] },
  { title: 'Backend Technologies & APIs', icon: 'server', skills: ['REST API', 'API Integrations', 'JDBC'] },
  { title: 'AI & Automation', icon: 'bot', skills: ['AI/LLM Fundamentals', 'Prompt Engineering', 'Playwright', 'Browser Automation', 'Workflow Automation'] },
  { title: 'Integration & iPaaS', icon: 'workflow', skills: ['Workato', 'iPaaS', 'Integration Workflows'] },
  { title: 'Databases', icon: 'database', skills: ['SQL', 'MySQL'] },
  { title: 'Web Development', icon: 'globe', skills: ['HTML', 'CSS'] },
  { title: 'Development Tools', icon: 'wrench', skills: ['Git', 'GitHub', 'VS Code', 'Eclipse IDE'] },
  { title: 'Operating Systems', icon: 'terminal', skills: ['Linux', 'Linux Command Line'] },
  { title: 'Software Testing', icon: 'check', skills: ['Manual Testing', 'Testing Validation'] },
] as const;

export const experience = {
  role: 'QA & Testing Intern',
  company: 'Smartkeen Technologies Pvt Ltd',
  dates: 'July 2026 – January 2027',
  tools: ['Manual Testing', 'Playwright', 'Workato', 'Salesforce', 'Jira', 'Gmail', 'Google Sheets', 'REST API', 'Python', 'VS Code'],
  points: [
    'Performed manual functional testing of a company product, validating application workflows, identifying defects and verifying behaviour against expected results.',
    'Apply software testing, verification and Software Quality Assurance principles to check the functional correctness of business processes.',
    'Automate and validate business processes in the browser using Playwright.',
    'Create and verify Workato integration recipes connecting Salesforce, Jira, Gmail and Google Sheets, using scheduled, polling and real-time triggers, datapills and formulas.',
    'Work with REST APIs to implement application integrations in an ERP implementation environment.',
    'Debug and validate automated processes and integrations using Python and VS Code.',
    'Explore LLM integration with backend and integration systems as a learning activity.',
  ],
};

export interface Project {
  id: string;
  title: string;
  image: string;
  imageSize: [number, number];
  imageAlt: string;
  summary: string;
  tags: string[];
  problem: string;
  objective: string;
  implementation: string[];
  features: string[];
  outcomes: string[];
  value: string;
}

export const projects: Project[] = [
  {
    id: 'smart-classroom',
    title: 'Smart Classroom System',
    image: smartImage,
    imageSize: [1672, 475],
    imageAlt: 'Smart Classroom System banner showing the SmartPresence sign-in screen, sensor unit, Raspberry Pi and camera module',
    summary: 'An IoT-based classroom monitoring system that automates attendance identification and monitors noise levels through sensor integration.',
    tags: ['Python', 'Raspberry Pi', 'ESP32', 'IoT Sensors', 'Face Recognition', 'Haar Cascade', 'LBPH', 'Twilio'],
    problem: 'Taking attendance by hand uses class time, and noise levels are hard to watch consistently.',
    objective: 'Automate attendance identification and raise alerts when classroom noise crosses a set threshold.',
    implementation: [
      'Raspberry Pi and ESP32 linked for hardware and software communication.',
      'Face recognition written in Python using Haar Cascade and LBPH to identify students.',
      'Acoustic sensing with a configured 70 dB threshold, connected to a buzzer and Twilio alerts.',
      'Hardware-software integration debugged and validated.',
    ],
    features: ['Face recognition-based automatic attendance identification', 'Classroom noise monitoring', '70 dB noise threshold', 'Buzzer alerts', 'Twilio notifications'],
    outcomes: ['Connecting sensors and boards to application logic', 'Applying face detection and recognition in Python', 'Debugging across hardware and software'],
    value: 'Supports classroom routines by identifying attendance automatically and flagging noise as it rises.',
  },
  {
    id: 'review-analysis',
    title: 'AI-Assisted Review Analysis & Browser Automation',
    image: reviewImage,
    imageSize: [1672, 457],
    imageAlt: 'Illustration of the flow from Playwright browser automation to structured review data to LLM analysis',
    summary: 'A Python solution that organises publicly accessible customer reviews into structured data and supports AI-assisted analysis.',
    tags: ['Python', 'Playwright', 'Groq API', 'Llama 3.3 70B Versatile', 'VS Code', 'Excel / Structured Data Handling'],
    problem: 'Public customer feedback spread across dynamic web pages is slow to read and compare by hand.',
    objective: 'Make public customer feedback easier to review.',
    implementation: [
      'Browser automation (Playwright): interacts with dynamic review pages and organises publicly visible reviewer names, ratings, review text and dates as structured data.',
      'LLM analysis (Groq API, llama-3.3-70b-versatile): a separate step that uses prompt engineering to analyse the review text.',
    ],
    features: ['Browser automation using Playwright', 'Interaction with dynamic review pages', 'Structured review data', 'Groq API integration', 'Prompt engineering for review text analysis'],
    outcomes: ['Working with dynamic web pages', 'LLM API integration', 'Structured data handling', 'Debugging'],
    value: 'Turns scattered review text into a structured form that is easier to scan and analyse.',
  },
];

export const education = [
  { title: 'Bachelor of Engineering (B.E.)', field: 'Electronics and Communication Engineering', school: 'Nandha College of Technology, Erode', years: '2022–2026', score: 'CGPA: 8.44/10' },
  { title: 'Higher Secondary Certificate (HSC)', field: '', school: 'Bishop Ubagaraswamy Higher Secondary School, Tiruppur', years: '2021–2022', score: 'Percentage: 76.33%' },
  { title: 'Secondary School Leaving Certificate (SSLC)', field: '', school: 'Government Boys Higher Secondary School, Avinashi', years: '2019–2020', score: 'Percentage: 85.40%' },
];

export const certifications = [
  { name: 'Java Programming Certification', issuer: 'Scaler' },
  { name: 'Programming in Python', issuer: 'NPTEL' },
];

export const course = {
  name: 'AI Agent Engineering: Build Production-Ready AI Agents',
  platform: 'Udemy',
  progress: 20,
  areas: ['AI Agents', 'Retrieval-Augmented Generation (RAG)', 'Model Context Protocol (MCP)', 'Memory', 'LangGraph', 'CrewAI', 'LangChain', 'Forward Deployed Engineering concepts'],
};
