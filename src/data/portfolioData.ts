import { ContactInfo, EducationItem, SkillCategory, Project, Certification, Workshop, Achievement, Language } from '../types';

export const contactData: ContactInfo = {
  name: "Naresh V",
  heroTitle: "Emerging AI Engineer | Data Science & Machine Learning | Building Intelligent Solutions",
  location: "Chennai, Tamil Nadu",
  phone: "6369992700",
  email: "nareshsathish43210@gmail.com",
  github: "https://github.com/nareshsathish",
  linkedin: "https://www.linkedin.com/in/naresh-v-900619415",
  summary: "Motivated B.Tech student in Artificial Intelligence and Data Science with a CGPA of 8.11. Strong foundation in Python, machine learning, data analysis, and problem-solving. Passionate about developing AI-driven solutions and eager to contribute to innovative projects through internships and entry-level opportunities."
};

export const skillsData: SkillCategory[] = [
  {
    category: "AI & Machine Learning",
    skills: [
      { name: "Machine Learning", level: "Proficient", tag: "Core AI" },
      { name: "Generative AI", level: "Proficient", tag: "GenAI" },
      { name: "Data Analysis", level: "Proficient", tag: "Analytics" },
      { name: "Data Structures & Algorithms (Basics)", level: "Foundational", tag: "DSA" }
    ]
  },
  {
    category: "Programming & Databases",
    skills: [
      { name: "Python", level: "Advanced", tag: "Primary Language" },
      { name: "Java (Basics)", level: "Foundational", tag: "OOP" },
      { name: "PostgreSQL (Basics)", level: "Foundational", tag: "SQL" }
    ]
  },
  {
    category: "Analytical & Engineering Aptitude",
    skills: [
      { name: "Problem Solving", level: "Advanced", tag: "Core Capability" },
      { name: "Logical Thinking", level: "Advanced", tag: "Analytical" }
    ]
  }
];

export const projectsData: Project[] = [
  {
    id: "endless-paths",
    title: "Endless Paths",
    event: "Idea Hackathon",
    category: "Smart City & Renewable Energy AI",
    description: "Proposed a piezoelectric road system capable of generating renewable energy from vehicle movement to support EV charging and smart-city power generation.",
    keyFeatures: [
      "Piezoelectric energy harvesting architecture from vehicle traffic pressure",
      "Calculated energy feedback system for localized EV charging stations",
      "Smart-city grid integration strategy for clean, sustainable power generation"
    ],
    impact: "Provides an innovative green energy solution leveraging urban transportation infrastructure.",
    technologies: ["Piezoelectric Systems", "Green Tech", "Smart Grid AI", "Data Analysis"],
    githubUrl: "https://github.com/nareshsathish"
  },
  {
    id: "dementia-ai-tool",
    title: "AI Tool for Dementia People",
    event: "Smart India Hackathon",
    category: "Healthcare AI & Assistive Web App",
    description: "Designed an AI-powered web application to assist dementia patients with reminders, guidance, and user-friendly accessibility for both rural and urban users.",
    keyFeatures: [
      "AI-driven medication & daily routine reminder engine",
      "Cognitive guidance assistant designed for memory retention & navigation",
      "High-contrast, dual rural & urban tailored user interface for maximum accessibility"
    ],
    impact: "Enhances patient independence and reduces caregiver burden through localized, empathetic AI.",
    technologies: ["Generative AI", "Web Application", "Accessible UX", "Assistive AI"],
    githubUrl: "https://github.com/nareshsathish"
  }
];

export const educationData: EducationItem[] = [
  {
    qualification: "B.Tech AI & DS",
    institution: "Velammal Institute of Technology",
    year: "Pursuing (3rd Year)",
    score: "CGPA: 8.32",
    status: "Ongoing",
    details: "Specializing in Artificial Intelligence, Machine Learning, Data Analytics, and Intelligent System Engineering."
  },
  {
    qualification: "Class XII",
    institution: "Vellayan Chettiar Higher Secondary School",
    year: "2024",
    score: "77%",
    status: "Completed",
    details: "Higher Secondary Education focused on Physics, Chemistry, and Mathematics."
  },
  {
    qualification: "Class X",
    institution: "Vellayan Chettiar Higher Secondary School",
    year: "2022",
    score: "78.4%",
    status: "Completed",
    details: "Secondary School Certificate Examination."
  }
];

export const certificationsData: Certification[] = [
  { title: "Ethical Artificial Intelligence", category: "AI & Data Science" },
  { title: "Fundamentals of Artificial Intelligence", category: "AI & Data Science" },
  { title: "Artificial Intelligence Foundation", category: "AI & Data Science" },
  { title: "Artificial Intelligence Primer", category: "AI & Data Science" },
  { title: "Principles of Generative AI", category: "AI & Data Science" },
  { title: "Applied Generative AI", category: "AI & Data Science" },
  { title: "Software Engineering", category: "Software Engineering & Agile" },
  { title: "Agile Scrum", category: "Software Engineering & Agile" }
];

export const workshopsData: Workshop[] = [
  { title: "Generative Artificial Intelligence" },
  { title: "Java Programming" },
  { title: "Data Structures & Algorithms" },
  { title: "PostgreSQL Database" }
];

export const achievementsData: Achievement[] = [
  {
    title: "UCMAS Abacus Program",
    category: "Mental Arithmetic",
    description: "Successfully completed all levels of the international UCMAS Mental Arithmetic & Abacus Program."
  },
  {
    title: "Hindi Government Examination",
    category: "Language Proficiency",
    description: "Successfully passed and completed 5 levels of the official Hindi Government Examinations."
  },
  {
    title: "Yellow Belt in Karate",
    category: "Martial Arts & Discipline",
    description: "Earned Yellow Belt certification in Karate, demonstrating physical discipline and focus."
  }
];

export const languagesData: Language[] = [
  { name: "Tamil", proficiency: "Native" },
  { name: "English", proficiency: "Professional Working Proficiency" },
  { name: "Hindi", proficiency: "Written" }
];
