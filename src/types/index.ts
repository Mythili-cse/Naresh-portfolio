export interface Project {
  id: string;
  title: string;
  event: string;
  category: string;
  description: string;
  keyFeatures: string[];
  impact: string;
  technologies: string[];
  githubUrl?: string;
  demoUrl?: string;
}

export interface EducationItem {
  qualification: string;
  institution: string;
  year: string;
  score: string;
  status: string;
  details?: string;
}

export interface SkillCategory {
  category: string;
  skills: {
    name: string;
    level: 'Advanced' | 'Intermediate' | 'Proficient' | 'Foundational';
    tag?: string;
  }[];
}

export interface Certification {
  title: string;
  category: 'AI & Data Science' | 'Software Engineering & Agile';
}

export interface Workshop {
  title: string;
}

export interface Achievement {
  title: string;
  category: string;
  description: string;
}

export interface Language {
  name: string;
  proficiency: string;
}

export interface ContactInfo {
  name: string;
  location: string;
  phone: string;
  email: string;
  github: string;
  linkedin: string;
  heroTitle: string;
  summary: string;
}
