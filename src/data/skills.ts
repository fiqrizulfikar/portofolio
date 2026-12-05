export type SkillCategoryType =
  | "Frontend"
  | "Backend"
  | "Database"
  | "Mobile"
  | "Design & GIS"
  | "Networking"
  | "Tools";

export interface SkillItem {
  name: string;
  category: SkillCategoryType;
  iconName: string;
  description: string;
}

export interface SkillCategory {
  category: SkillCategoryType;
  label: string;
  description: string;
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "Frontend",
    label: "Frontend Development",
    description: "Building responsive, high-performance, and accessible web interfaces.",
    skills: [
      { name: "React", category: "Frontend", iconName: "Atom", description: "SPA architecture, hooks, state management, and modern component design" },
      { name: "TypeScript", category: "Frontend", iconName: "FileCode2", description: "Static typing, interfaces, generic abstractions, and code reliability" },
      { name: "JavaScript", category: "Frontend", iconName: "Code2", description: "ES6+, asynchronous programming, DOM manipulation, and browser APIs" },
      { name: "Tailwind CSS", category: "Frontend", iconName: "Palette", description: "Utility-first responsive layouts, theme customization, and modern styling" },
      { name: "HTML5", category: "Frontend", iconName: "Layout", description: "Semantic markup, web accessibility (a11y), and SEO-optimized structures" },
      { name: "CSS3", category: "Frontend", iconName: "Layers", description: "Flexbox, CSS Grid, animations, transitions, and responsive media queries" }
    ]
  },
  {
    category: "Backend",
    label: "Backend & API Engineering",
    description: "Architecting reliable server-side business logic and secure endpoints.",
    skills: [
      { name: "Laravel", category: "Backend", iconName: "Flame", description: "MVC architecture, Eloquent ORM, authentication, middleware, and queues" },
      { name: "PHP", category: "Backend", iconName: "Server", description: "Object-oriented PHP, modern syntax, server logic, and package ecosystem" },
      { name: "REST API", category: "Backend", iconName: "Network", description: "RESTful architecture, JSON payload design, authentication, and HTTP contracts" }
    ]
  },
  {
    category: "Database",
    label: "Database & Storage",
    description: "Designing schema relationships and managing persistent data.",
    skills: [
      { name: "MySQL", category: "Database", iconName: "Database", description: "Relational database schema modeling, queries, indexing, and foreign keys" },
      { name: "Supabase", category: "Database", iconName: "CloudLightning", description: "Postgres-based backend-as-a-service, real-time sync, and auth" }
    ]
  },
  {
    category: "Mobile",
    label: "Mobile & IoT",
    description: "Crafting fluid cross-platform mobile user experiences and embedded hardware integrations.",
    skills: [
      { name: "Flutter", category: "Mobile", iconName: "Smartphone", description: "Cross-platform Android & iOS widget architecture, UI components" },
      { name: "Dart", category: "Mobile", iconName: "TerminalSquare", description: "Object-oriented programming, asynchronous streams, and reactive patterns" },
      { name: "ESP32 & IoT", category: "Mobile", iconName: "Cpu", description: "Microcontroller telemetry, ultrasonic/PIR sensors, and cloud communication" }
    ]
  },
  {
    category: "Design & GIS",
    label: "Design & GIS Spasial",
    description: "Visual communication design and geographic information spatial mapping.",
    skills: [
      { name: "Canva", category: "Design & GIS", iconName: "PenTool", description: "Desain grafis, presentasi interaktif, materi promosi, poster digital, dan infografis visual" },
      { name: "QGIS", category: "Design & GIS", iconName: "Map", description: "Sistem Informasi Geografis (SIG), pemetaan wilayah, analisis data geospasial, dan pengelolaan layer peta" }
    ]
  },
  {
    category: "Networking",
    label: "Computer Networking",
    description: "Infrastruktur jaringan komputer dasar, pengalamatan IP, dan troubleshooting koneksi.",
    skills: [
      { name: "Jaringan Komputer", category: "Networking", iconName: "Wifi", description: "Konfigurasi dasar LAN/WLAN, topologi jaringan, IP addressing & subnetting, serta instalasi kabel jaringan" },
      { name: "Troubleshooting Jaringan", category: "Networking", iconName: "Network", description: "Diagnostik koneksi jaringan, pengujian ping/traceroute, pengaturan router/switch dasar, dan penanganan problem koneksi" }
    ]
  },
  {
    category: "Tools",
    label: "Developer Workflow & Tools",
    description: "Modern developer tooling for version control, builds, and editors.",
    skills: [
      { name: "Git", category: "Tools", iconName: "GitBranch", description: "Distributed version control, branching workflows, merging, and history" },
      { name: "GitHub", category: "Tools", iconName: "Github", description: "Repository management, collaboration, issue tracking, and code reviews" },
      { name: "VS Code", category: "Tools", iconName: "Cpu", description: "Code editor environment, debugging extensions, and workspace optimization" },
      { name: "Vite", category: "Tools", iconName: "Zap", description: "Next-generation frontend tooling, bundling, and lightning-fast HMR dev build" }
    ]
  }
];
