export interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  featured: boolean;
}

export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'database' | 'tools' | 'languages';
  level: number; // 1-10
  icon?: string;
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
  cgpa?: string;
  percentage?: string;
  description?: string;
}

export interface Experience {
  title: string;
  company: string;
  period: string;
  description: string[];
  type: 'internship' | 'project' | 'freelance';
}

export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}