export interface Skill {
  name: string;
  icon: string;
  level: number;
  color: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  color: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    icon: "⚡",
    color: "#818cf8",
    skills: [
      { name: "TypeScript", icon: "TS", level: 95, color: "#3178c6" },
      { name: "JavaScript", icon: "JS", level: 95, color: "#f7df1e" },
      { name: "Python", icon: "PY", level: 92, color: "#3776ab" },
      { name: "Java", icon: "JV", level: 85, color: "#007396" },
      { name: "C#", icon: "C#", level: 80, color: "#239120" },
      { name: "Go", icon: "GO", level: 75, color: "#00add8" },
      { name: "C/C++", icon: "C++", level: 72, color: "#00599c" },
      { name: "Kotlin", icon: "KT", level: 70, color: "#7f52ff" },
      { name: "Rust", icon: "RS", level: 65, color: "#ce422b" },
    ],
  },
  {
    title: "Frontend",
    icon: "🎨",
    color: "#22d3ee",
    skills: [
      { name: "React", icon: "⚛", level: 95, color: "#61dafb" },
      { name: "Next.js", icon: "▲", level: 93, color: "#ffffff" },
      { name: "Tailwind CSS", icon: "TW", level: 92, color: "#06b6d4" },
      { name: "Angular", icon: "NG", level: 78, color: "#dd0031" },
      { name: "Vue.js", icon: "VU", level: 75, color: "#4fc08d" },
      { name: "Flutter", icon: "FL", level: 70, color: "#02569b" },
      { name: "HTML/CSS", icon: "🌐", level: 98, color: "#e34f26" },
      { name: "Framer Motion", icon: "FM", level: 85, color: "#0055ff" },
    ],
  },
  {
    title: "Backend",
    icon: "🔧",
    color: "#c084fc",
    skills: [
      { name: "Node.js", icon: "⬢", level: 93, color: "#339933" },
      { name: "NestJS", icon: "🐱", level: 85, color: "#e0234e" },
      { name: "Django", icon: "DJ", level: 80, color: "#092e20" },
      { name: ".NET", icon: ".N", level: 78, color: "#512bd4" },
      { name: "Spring", icon: "🌿", level: 72, color: "#6db33f" },
      { name: "Express.js", icon: "EX", level: 90, color: "#ffffff" },
      { name: "REST APIs", icon: "🔗", level: 95, color: "#ff6b35" },
      { name: "GraphQL", icon: "◉", level: 78, color: "#e10098" },
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: "☁️",
    color: "#fbbf24",
    skills: [
      { name: "AWS", icon: "☁", level: 85, color: "#ff9900" },
      { name: "Docker", icon: "🐋", level: 90, color: "#2496ed" },
      { name: "Kubernetes", icon: "⎈", level: 78, color: "#326ce5" },
      { name: "GitHub Actions", icon: "⚙", level: 88, color: "#2088ff" },
      { name: "Vercel", icon: "▲", level: 95, color: "#ffffff" },
      { name: "Jenkins", icon: "JK", level: 72, color: "#d33833" },
      { name: "GCP", icon: "🌐", level: 70, color: "#4285f4" },
      { name: "Azure", icon: "AZ", level: 68, color: "#0089d6" },
    ],
  },
  {
    title: "Databases",
    icon: "🗄️",
    color: "#f472b6",
    skills: [
      { name: "PostgreSQL", icon: "🐘", level: 90, color: "#336791" },
      { name: "MongoDB", icon: "🍃", level: 88, color: "#47a248" },
      { name: "Supabase", icon: "⚡", level: 92, color: "#3ecf8e" },
      { name: "Redis", icon: "🔴", level: 82, color: "#dc382d" },
      { name: "MySQL", icon: "🐬", level: 85, color: "#4479a1" },
      { name: "Firebase", icon: "🔥", level: 87, color: "#ffca28" },
      { name: "SQLite", icon: "🪨", level: 88, color: "#003b57" },
    ],
  },
];

export const techBelt = [
  "React", "Next.js", "TypeScript", "Python", "Node.js", "Docker",
  "PostgreSQL", "Supabase", "AWS", "Tailwind", "MongoDB", "Redis",
  "Kubernetes", "GitHub Actions", "Framer Motion", "Java", "Go",
  "GraphQL", "NestJS", "Firebase", "Vercel", "Linux", "Rust",
];
