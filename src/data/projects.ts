import { Project } from '@/types';

export const projects: Project[] = [
  {
    id: 1,
    title: "Campus Connect",
    description: "A centralized platform integrating academic & extracurricular resources with interactive UI, smooth workflows, and student-focused design.",
    technologies: ["React", "JavaScript", "Vite", "Tailwind CSS"],
    githubUrl: "https://github.com/Sohit822/campus-connect",
    liveUrl: "https://campus-connect-demo.vercel.app",
    featured: true
  },
  {
    id: 2,
    title: "Resume Parser",
    description: "Serverless resume analyzer extracting structured data from uploaded PDFs with real-time UI data visualization.",
    technologies: ["Python", "AWS Lambda", "React.js", "REST APIs"],
    githubUrl: "https://github.com/Sohit822/resume-parser",
    liveUrl: "https://resume-parser-demo.vercel.app",
    featured: true
  },
  {
    id: 3,
    title: "SmartShop",
    description: "AI-driven e-commerce recommendation system suggesting products with custom dashboards and machine learning integration.",
    technologies: ["React", "Node.js", "MongoDB", "Python ML API"],
    githubUrl: "https://github.com/Sohit822/smartshop",
    liveUrl: "https://smartshop-demo.vercel.app",
    featured: true
  },
  {
    id: 4,
    title: "TaskFlow Pro",
    description: "Real-time Kanban board with drag-and-drop task management for team collaboration and project organization.",
    technologies: ["React", "TypeScript", "Firebase", "Framer Motion"],
    githubUrl: "https://github.com/Sohit822/taskflow-pro",
    liveUrl: "https://taskflow-pro-demo.vercel.app",
    featured: false
  },
  {
    id: 5,
    title: "DevBlog",
    description: "Modern markdown blog platform with tags, search functionality, and syntax highlighting for developers.",
    technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    githubUrl: "https://github.com/Sohit822/devblog",
    liveUrl: "https://devblog-demo.vercel.app",
    featured: false
  }
];