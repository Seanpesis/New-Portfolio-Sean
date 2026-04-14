export interface Certificate {
  id: number;
  title: string;
  issuer: string;
  date: string;
  description: string;
  skills: string[];
  color: string;
  icon: string;
  grade?: string;
  credentialUrl?: string;
  pdfUrl?: string;
  image?: string;
}

export const certificates: Certificate[] = [
  {
    id: 1,
    title: "B.Sc. Computer Science",
    issuer: "University",
    date: "2026",
    description: "Bachelor of Science in Computer Science. Specialized in backend architecture, distributed systems, algorithms, and software engineering.",
    skills: ["Algorithms", "Data Structures", "OS", "Networks", "Distributed Systems", "AI"],
    color: "#818cf8",
    icon: "🎓",
    grade: "82",
    pdfUrl: "/certificates/bsc.pdf",
  },
  {
    id: 5,
    title: "Advanced JavaScript & Node.js",
    issuer: "Holon Institute of Technology (HIT), Israel",
    date: "2025",
    description: "Advanced certification in JavaScript and Node.js from HIT Israel, covering async programming, REST APIs, real-time systems, databases, and full-stack web development.",
    skills: ["JavaScript", "Node.js", "Async/Await", "REST APIs", "MySQL", "Express.js", "Real-time Systems"],
    color: "#f7df1e",
    icon: "⚡",
    grade: "99",
    pdfUrl: "/certificates/hit-js-nodejs.pdf",
  },
  {
    id: 2,
    title: "Cybersecurity Course",
    issuer: "Cyber Training Program",
    date: "2025",
    description: "Comprehensive cybersecurity training covering threat analysis, penetration testing, network security, and security tooling.",
    skills: ["Penetration Testing", "Network Security", "Threat Intelligence", "Python Security Tools"],
    color: "#f472b6",
    icon: "🔐",
  },
  {
    id: 3,
    title: "DevSecOps Practitioner",
    issuer: "DevOps Institute",
    date: "2024",
    description: "Certificate in DevSecOps practices integrating security into CI/CD pipelines, container security, and infrastructure as code.",
    skills: ["Docker", "Kubernetes", "CI/CD Security", "Infrastructure as Code", "Compliance"],
    color: "#22d3ee",
    icon: "🛡️",
  },
  {
    id: 4,
    title: "Full-Stack Web Development",
    issuer: "Professional Training",
    date: "2023",
    description: "Advanced full-stack development certification covering modern React, Node.js, databases, and cloud deployment.",
    skills: ["React", "Node.js", "MongoDB", "REST APIs", "Cloud Deployment"],
    color: "#fbbf24",
    icon: "💻",
  },
];
