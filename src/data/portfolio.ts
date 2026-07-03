export interface Project {
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export const personal = {
  name: "Michael Oracion",
  title: "Web Developer",
  tagline: "Building modern, performant web experiences",
  email: "michael@oracion.dev",
  social: {
    github: "https://github.com/michaeloracion",
    linkedin: "https://linkedin.com/in/michaeloracion",
  },
};

export const about =
  "I'm a web developer passionate about crafting fast, accessible, and beautiful web applications. I enjoy working with modern technologies to build experiences that make a difference.";

export const skills: SkillGroup[] = [
  { name: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { name: "Backend", items: ["Node.js", "Express", "PostgreSQL"] },
  { name: "Tools", items: ["Git", "VS Code", "Figma"] },
];

export const projects: Project[] = [
  {
    title: "Project Name",
    description: "A brief description of your project goes here. Explain the problem it solves and the tech you used.",
    tags: ["React", "TypeScript"],
  },
  {
    title: "Project Name",
    description: "Another project description. What did you build and why?",
    tags: ["Next.js", "Tailwind CSS"],
  },
  {
    title: "Project Name",
    description: "A third project to showcase your range. Fill in details later.",
    tags: ["Node.js", "PostgreSQL"],
  },
];

export const experience: Experience[] = [
  {
    company: "Company Name",
    role: "Web Developer",
    period: "2024 — Present",
    description: "Describe your role, impact, and key achievements here.",
  },
  {
    company: "Previous Company",
    role: "Junior Developer",
    period: "2022 — 2024",
    description: "Describe your growth and contributions at this role.",
  },
];
