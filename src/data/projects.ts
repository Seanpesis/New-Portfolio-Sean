export type ProjectCategory =
  | "All"
  | "Web"
  | "Mobile"
  | "AI/CV"
  | "Desktop"
  | "DevOps"
  | "Systems"
  | "Other";

export interface Project {
  id: number;
  title: string;
  description: string;
  challenge: string;
  solution: string;
  techStack: string;
  tech: string[];
  category: ProjectCategory[];
  link: string;
  siteLink?: string;
  video?: string;
  downloadLink?: string;
  image: string;
  featured: boolean;
  color: string;
  icon: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "MarryME",
    description:
      "A comprehensive wedding management platform for Israeli weddings with full Hebrew/RTL support, real-time features, WhatsApp bulk invitations, drag & drop seating, and budget tracking.",
    challenge:
      "Building a complete wedding management platform that handles everything from guest lists to seating arrangements, with real-time updates and WhatsApp integration.",
    solution:
      "Developed a full-stack PWA with Next.js 14 and Supabase. Features include CSV guest import, interactive drag & drop seating, budget charts, WhatsApp bulk messaging, real-time blessings wall, and a custom event website.",
    techStack: "Next.js 14, TypeScript, Supabase, PostgreSQL, Tailwind CSS, Vercel, PWA",
    tech: ["Next.js 14", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "Vercel"],
    category: ["Web"],
    link: "https://github.com/Seanpesis/MarryME",
    siteLink: "https://marry-me-pi.vercel.app",
    image: "https://images.unsplash.com/photo-1519741347686-c1e0aadf4611?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    color: "#818cf8",
    icon: "💍",
  },
  {
    id: 2,
    title: "Marketplace App",
    description:
      "A location-based social commerce platform written entirely in Kotlin that allows users to trade products in real-time within their immediate vicinity, featuring MVVM architecture, Firebase Firestore for real-time synchronization, and advanced GPS integration.",
    challenge:
      "Building a real-time, location-based marketplace that enables users to discover and trade products with others in their immediate vicinity, requiring seamless GPS integration and real-time data synchronization.",
    solution:
      "Developed a Kotlin-based Android app using MVVM architecture, Firebase Firestore for real-time synchronization, advanced GPS integration for location-based sorting, and a complete checkout flow with Android Jetpack components.",
    techStack: "Kotlin, MVVM Architecture, Firebase Firestore, GPS Integration, Android Jetpack",
    tech: ["Kotlin", "MVVM", "Firebase Firestore", "GPS", "Android Jetpack"],
    category: ["Mobile"],
    link: "https://github.com/Seanpesis/MarketPlaceApp",
    video: "https://streamable.com/hr40wm",
    image:
      "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1200&q=80",
    featured: true,
    color: "#f97316",
    icon: "🛒",
  },
  {
    id: 3,
    title: "ShelterGuard",
    description:
      "A web application that helps drivers in Israel plan safer routes by mapping nearby public shelters, scoring route safety, and suggesting safer alternatives with vehicle-specific travel times.",
    challenge:
      "During security alerts in Israel, drivers need quick access to nearby shelters and safe route alternatives.",
    solution:
      "Developed an intelligent route planning application that integrates real-time shelter data with mapping technology, offering safety scoring and alternative routes.",
    techStack: "React, Vite, Leaflet, JavaScript, Base44 Hosting",
    tech: ["React", "Vite", "react-leaflet", "JavaScript", "CSS"],
    category: ["Web"],
    link: "https://github.com/Seanpesis/shelterguard",
    siteLink: "https://app--shelter-guard-6ba27339.base44.app/",
    image: "https://i.postimg.cc/nz7bP5Xp/image.png",
    featured: true,
    color: "#22d3ee",
    icon: "🛡️",
  },
  {
    id: 4,
    title: "LifeLine",
    description:
      "Smart personal/family management platform with 500+ beta users – features include two-way calendar sync, AI financial advisor, and SOS alerts.",
    challenge:
      "Families struggle to coordinate schedules, manage finances, and ensure safety across multiple platforms.",
    solution:
      "Engineered a comprehensive family management ecosystem with integrated calendar synchronization, AI-driven financial insights, and emergency response features.",
    techStack: "React Native, Node.js, AWS S3, MongoDB",
    tech: ["React Native", "Node.js", "AWS S3", "MongoDB"],
    category: ["Mobile"],
    link: "https://github.com/Seanpesis/lifeline",
    image:
      "https://i.postimg.cc/ZY6m8Zww/Chat-GPT-Image-Jun-29-2025-03-59-17-PM.png",
    featured: true,
    color: "#c084fc",
    icon: "❤️",
  },
  {
    id: 5,
    title: "TaskIT",
    description:
      "A Hebrew task management desktop app built with WPF and .NET, storing tasks locally with SQLite. Full RTL support with Entity Framework Core.",
    challenge:
      "Hebrew-speaking users needed a native desktop task management solution with RTL support and offline functionality.",
    solution:
      "Created a feature-rich WPF application with full Hebrew localization, RTL interface design, and local SQLite database.",
    techStack: "C#, .NET 8, WPF, XAML, SQLite, Entity Framework Core",
    tech: ["C#", ".NET 8", "WPF", "XAML", "SQLite", "Entity Framework"],
    category: ["Desktop"],
    link: "https://github.com/Seanpesis/TaskIT",
    video: "https://www.kapwing.com/videos/686166b51a582c7957ff9621",
    downloadLink:
      "https://drive.google.com/file/d/1YArZc7dhfWa3THS4VK_ID4fiVBgMaX_L/view?usp=drive_link",
    image:
      "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/8ffca1203_IMG_0071.jpg",
    featured: false,
    color: "#239120",
    icon: "✅",
  },
  {
    id: 6,
    title: "Emoji Gesture App",
    description:
      "An innovative application that transforms hand gestures into emojis using real-time computer vision and AI. Built with Python, OpenCV, and MediaPipe.",
    challenge:
      "Digital communication often lacks the nuance of face-to-face interaction.",
    solution:
      "Developed an AI-powered application that instantly converts hand gestures into contextually appropriate emojis via webcam.",
    techStack: "Python, OpenCV, MediaPipe, PyQt, NumPy",
    tech: ["Python", "OpenCV", "MediaPipe", "PyQt", "NumPy"],
    category: ["AI/CV"],
    link: "https://github.com/Seanpesis/emoji-gesture-app",
    video: "https://www.loom.com/share/f9ffbdcc44f7404d82adea40e3183047",
    image:
      "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/309bc4554_IMG_1666.jpg",
    featured: true,
    color: "#fbbf24",
    icon: "✋",
  },
  {
    id: 7,
    title: "Hand-Controlled Pong",
    description:
      "An interactive Pong game built with Python, OpenCV, and MediaPipe Hands that allows players to control paddles using real-time hand movements via a webcam.",
    challenge:
      "Traditional gaming interfaces limit accessibility and immersion.",
    solution:
      "Engineered a computer vision-powered gaming system using MediaPipe and OpenCV for natural hand-movement paddle control.",
    techStack: "Python, OpenCV, MediaPipe Hands, NumPy",
    tech: ["Python", "OpenCV", "MediaPipe", "NumPy"],
    category: ["AI/CV"],
    link: "https://github.com/Seanpesis/Ping_Pong",
    image: "https://i.postimg.cc/qRJh493X/image.png",
    featured: false,
    color: "#22d3ee",
    icon: "🏓",
  },
  {
    id: 8,
    title: "Hand Gesture Tic-Tac-Toe",
    description:
      "Interactive Tic-Tac-Toe game using Python, OpenCV, and Mediapipe, enabling users to play through real-time hand gesture recognition.",
    challenge:
      "Traditional input methods limit game accessibility and user engagement.",
    solution:
      "Created an innovative gesture-based gaming interface using advanced computer vision algorithms.",
    techStack: "Python, OpenCV, Mediapipe, NumPy",
    tech: ["Python", "OpenCV", "MediaPipe", "NumPy"],
    category: ["AI/CV"],
    link: "https://github.com/Seanpesis/tic_tac_toe",
    image: "https://i.postimg.cc/vBxBYbmn/image.png",
    featured: false,
    color: "#818cf8",
    icon: "❌",
  },
  {
    id: 9,
    title: "Connect Four",
    description:
      "Final project for a JavaScript + Node.js course — an online Connect Four game with login via MySQL, real-time game management (create, join, moves, cancel), and Hebrew support.",
    challenge:
      "Build a full-stack online game with user authentication, real-time interaction, and win logic — all in JavaScript + Node.js.",
    solution:
      "A complete Connect Four app with Node.js backend, MySQL database, and a clean HTML/CSS/JS frontend with real-time game state.",
    techStack: "Node.js, JavaScript, MySQL, HTML, CSS",
    tech: ["Node.js", "JavaScript", "MySQL", "HTML", "CSS"],
    category: ["Web"],
    link: "https://github.com/Seanpesis/ConnectFour",
    video: "https://www.kapwing.com/videos/68d44504e8a85cd0aa0e4d4b",
    image:
      "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/686123aa6866d6a54a85f85a/9b39930c5_image.png",
    featured: false,
    color: "#f472b6",
    icon: "🔴",
  },
  {
    id: 10,
    title: "Friendly Place",
    description:
      "Social platform for sharing personal experiences, featuring real-time interactions and user-generated content management.",
    challenge:
      "Creating meaningful connections and experience sharing in digital spaces.",
    solution:
      "Built a comprehensive social platform with real-time interactions and user-generated content management.",
    techStack: "React, Node.js, MongoDB",
    tech: ["React", "Node.js", "MongoDB"],
    category: ["Web"],
    link: "https://github.com/Seanpesis/friendly-place",
    siteLink: "https://friendlyplace.netlify.app/",
    image: "https://i.postimg.cc/jj1ZBQ9X/image.png",
    featured: false,
    color: "#34d399",
    icon: "🤝",
  },
  {
    id: 11,
    title: "Movie Recommendations",
    description:
      "Platform to discover and get personalized movie recommendations based on ratings, genres, titles, and directors.",
    challenge:
      "Movie enthusiasts struggle to find personalized recommendations from vast catalogs.",
    solution:
      "Developed an intelligent recommendation engine that analyzes user preferences across multiple dimensions.",
    techStack: "React, CSS, Axios, Git & GitHub",
    tech: ["React", "CSS", "Axios", "JavaScript"],
    category: ["Web"],
    link: "https://github.com/Seanpesis/movie-recommendations",
    siteLink: "https://movies-and-chills.netlify.app/",
    image: "https://i.postimg.cc/8CWB7Qc2/image.png",
    featured: false,
    color: "#e11d48",
    icon: "🎬",
  },
  {
    id: 12,
    title: "DevSecOps App",
    description:
      "DevSecOps platform integrating Jenkins, Kubernetes, and Slack for secure and automated CI/CD pipeline management with monitoring.",
    challenge:
      "Organizations need integrated security throughout their development lifecycle.",
    solution:
      "Built a comprehensive DevSecOps platform that embeds security checks into CI/CD pipelines with Jenkins, K8s, Prometheus, and Grafana.",
    techStack:
      "Jenkins, Kubernetes, Docker, Helm, Prometheus, Grafana, Node.js, Jest, GitHub, kubectl",
    tech: ["Jenkins", "Kubernetes", "Docker", "Helm", "Prometheus", "Grafana", "Node.js"],
    category: ["DevOps"],
    link: "https://github.com/Seanpesis/devsecops-app",
    image: "https://i.postimg.cc/7Y0xtKCx/image.png",
    featured: false,
    color: "#f59e0b",
    icon: "🔐",
  },
  {
    id: 13,
    title: "DevOps Project",
    description:
      "DevOps portfolio automating CI/CD pipelines, managing infrastructure with Terraform, and deploying applications using Docker and Kubernetes on AWS.",
    challenge:
      "Modern software deployment requires automated, scalable, and reliable infrastructure management.",
    solution:
      "Architected a complete DevOps ecosystem with IaC, automated CI/CD pipelines, and containerized deployments on AWS.",
    techStack: "CI/CD, Terraform, Docker, Kubernetes, AWS",
    tech: ["Terraform", "Docker", "Kubernetes", "AWS", "CI/CD"],
    category: ["DevOps"],
    link: "https://github.com/Seanpesis/devops-portfolio-project",
    image: "https://i.postimg.cc/rwHqZ78Y/image.png",
    featured: false,
    color: "#ff9900",
    icon: "☁️",
  },
  {
    id: 14,
    title: "SmartCart",
    description:
      "Advanced shopping cart management system in Java implementing MVC architecture, Strategy Pattern, serialization, and unit testing for clean design and reliability.",
    challenge:
      "Building a digital shopping cart system that is both flexible and robust, while applying advanced software engineering principles.",
    solution:
      "Developed SmartCart using MVC, Strategy Pattern, serialization, and JUnit testing to deliver a modular, persistent, and user-friendly system.",
    techStack: "Java, JUnit, MVC Architecture, Design Patterns, Serialization",
    tech: ["Java", "JUnit", "MVC", "Design Patterns"],
    category: ["Other"],
    link: "https://github.com/Seanpesis/SmartCart",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80",
    featured: false,
    color: "#007396",
    icon: "🛍️",
  },
  {
    id: 15,
    title: "WSL2 Task Manager",
    description:
      "Linux task manager using System V semaphores to synchronize multiple processes, allowing safe access to shared resources without conflicts.",
    challenge:
      "Managing concurrent processes in Linux environments often leads to race conditions and resource conflicts.",
    solution:
      "Implemented a sophisticated task management system using System V semaphores to ensure thread-safe operations and prevent deadlocks.",
    techStack: "C, GCC, Linux (WSL2), System V Semaphores",
    tech: ["C", "GCC", "Linux", "WSL2", "System V Semaphores"],
    category: ["Systems"],
    link: "https://github.com/Seanpesis/task-manager-wsl2",
    image: "https://i.postimg.cc/FRknKLvZ/image.png",
    featured: false,
    color: "#64748b",
    icon: "⚙️",
  },
  {
    id: 16,
    title: "Pactroll",
    description:
      "A Pac-Man inspired mobile game built with unique twists for Android, featuring smooth animations and touch controls.",
    challenge: "Reimagining classic arcade gameplay for modern mobile platforms.",
    solution:
      "Developed a mobile-optimized game using Kotlin with enhanced graphics and smooth animations.",
    techStack: "Android Studio, Kotlin",
    tech: ["Kotlin", "Android Studio", "Android"],
    category: ["Mobile"],
    link: "https://github.com/Seanpesis/pactroll",
    image: "https://i.postimg.cc/hPhhtL3x/image.png",
    featured: false,
    color: "#eab308",
    icon: "👾",
  },
  {
    id: 17,
    title: "Tetris Game",
    description:
      "Classic Tetris game developed in Swift for iPad with responsive touch controls and smooth animations.",
    challenge: "Adapting the classic Tetris experience for touch-based iPad interfaces.",
    solution:
      "Implemented an optimized Swift-based Tetris game with intuitive touch gestures and adaptive layouts.",
    techStack: "Swift, Xcode",
    tech: ["Swift", "Xcode", "iOS"],
    category: ["Mobile"],
    link: "https://github.com/Seanpesis",
    image: "https://i.postimg.cc/RFBhG2dx/image.png",
    featured: false,
    color: "#f97316",
    icon: "🎮",
  },
];

export const categories: ProjectCategory[] = [
  "All",
  "Web",
  "Mobile",
  "AI/CV",
  "DevOps",
  "Desktop",
  "Systems",
  "Other",
];
