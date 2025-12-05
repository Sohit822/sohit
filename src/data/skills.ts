import { Skill } from '@/types';

export const skills: Skill[] = [
  // Languages
  { name: "JavaScript", category: "languages", level: 9, icon: "JS" },
  { name: "TypeScript", category: "languages", level: 8, icon: "TS" },
  { name: "Python", category: "languages", level: 8, icon: "PY" },
  { name: "Java", category: "languages", level: 7, icon: "JAVA" },
  { name: "C++", category: "languages", level: 7, icon: "CPP" },
  { name: "SQL", category: "languages", level: 8, icon: "SQL" },
  
  // Frontend
  { name: "React.js", category: "frontend", level: 9, icon: "REACT" },
  { name: "Next.js", category: "frontend", level: 8, icon: "NEXT" },
  { name: "HTML/CSS", category: "frontend", level: 9, icon: "HTML" },
  { name: "Tailwind CSS", category: "frontend", level: 9, icon: "TAILWIND" },
  { name: "Framer Motion", category: "frontend", level: 7, icon: "MOTION" },
  
  // Backend
  { name: "Node.js", category: "backend", level: 8, icon: "NODE" },
  { name: "Express.js", category: "backend", level: 8, icon: "EXPRESS" },
  { name: "REST APIs", category: "backend", level: 8, icon: "API" },
  { name: "AWS Lambda", category: "backend", level: 6, icon: "AWS" },
  
  // Database
  { name: "MongoDB", category: "database", level: 7, icon: "MONGO" },
  { name: "PostgreSQL", category: "database", level: 7, icon: "POSTGRES" },
  { name: "MySQL", category: "database", level: 8, icon: "MYSQL" },
  
  // Tools
  { name: "Git/GitHub", category: "tools", level: 9, icon: "GIT" },
  { name: "VS Code", category: "tools", level: 9, icon: "VSCODE" },
  { name: "Vite", category: "tools", level: 8, icon: "VITE" },
  { name: "Webpack", category: "tools", level: 6, icon: "WEBPACK" },
  { name: "Docker", category: "tools", level: 5, icon: "DOCKER" },
];