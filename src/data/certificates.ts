export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: "Web Development" | "Leadership & Management" | "Academic & Campus" | "Competition";
  description: string;
  credentialId?: string;
  credentialUrl?: string;
  skills: string[];
}

export const certificates: Certificate[] = [
  {
    id: "intro-fullstack",
    title: "Intro To Full Stack Web Development",
    issuer: "Tech Academy / Professional Course",
    year: "Recent",
    category: "Web Development",
    description:
      "Comprehensive certification covering foundational to intermediate full-stack web concepts, encompassing frontend interface design, backend API architecture, and database integrations.",
    skills: ["HTML/CSS", "JavaScript", "Backend Logic", "REST API", "Database Fundamentals"]
  },
  {
    id: "lkmm-td",
    title: "LKMM-TD (Latihan Keterampilan Manajemen Mahasiswa Tingkat Dasar)",
    issuer: "BEM IFTIK",
    year: "Recent",
    category: "Leadership & Management",
    description:
      "Intensive student leadership and management training focused on organizational development, strategic planning, team leadership, problem analysis, and collegiate project execution.",
    skills: ["Team Leadership", "Strategic Planning", "Organizational Management", "Problem Solving"]
  },
  {
    id: "campus-collaboration",
    title: "Campus Collaboration & Academic Engagement",
    issuer: "Fakultas Teknologi Informasi",
    year: "Recent",
    category: "Academic & Campus",
    description:
      "Official certificate recognizing active cross-disciplinary campus collaboration, student project mentorship, and contributions to academic community technology initiatives.",
    skills: ["Public Speaking", "Cross-functional Collaboration", "Academic Initiatives", "Technical Mentoring"]
  },
  {
    id: "tech-competition",
    title: "Technology & Programming Event / Competition",
    issuer: "Informatics & Computing Student Committee",
    year: "Recent",
    category: "Competition",
    description:
      "Certificate of participation and achievement in regional technology, software problem-solving, and algorithmic programming challenges.",
    skills: ["Algorithm Analysis", "Fast Prototyping", "Technical Problem Solving", "Software Architecture"]
  }
];
