export interface ExperienceItem {
  id: string;
  type: "Internship" | "Organization" | "Community Service";
  title: string;
  organization: string;
  role: string;
  projectOrDivision?: string;
  period?: string;
  description: string;
  highlights: string[];
  technologies?: string[];
}

export const experiences: ExperienceItem[] = [
  {
    id: "pkl-aa-computer",
    type: "Internship",
    title: "Praktik Kerja Lapangan (PKL)",
    organization: "AA Computer Tegal",
    role: "Teknisi (Praktek Kerja Lapangan)",
    projectOrDivision: "Teknisi Hardware & Software",
    period: "2022",
    description:
      "Praktik kerja lapangan menangani perbaikan perangkat keras, troubleshooting teknis komputer, serta instalasi sistem dan software pelanggan.",
    highlights: [
      "Membantu proses instalasi dan perbaikan perangkat keras komputer serta perangkat elektronik.",
      "Memberikan layanan teknis kepada pelanggan terkait troubleshooting ringan dan instalasi software.",
      "Bekerja sama dengan tim teknisi dan bagian administrasi untuk memastikan pelayanan berjalan lancar dan tepat waktu."
    ],
    technologies: ["Hardware Repair", "Software Installation", "Troubleshooting", "Maintenance"]
  },
  {
    id: "kominfo-staff",
    type: "Organization",
    title: "Organisasi Kemahasiswaan",
    organization: "Divisi Komunikasi & Informasi",
    role: "Staf Divisi Kominfo",
    projectOrDivision: "Media & Publikasi",
    period: "2023 - 2024",
    description:
      "Mengelola publikasi digital, distribusi informasi departemen, serta dokumentasi kegiatan mahasiswa.",
    highlights: [
      "Pengelolaan konten informasi dan kanal komunikasi resmi",
      "Koordinasi publikasi program kerja dan dokumentasi kegiatan"
    ],
    technologies: ["Digital Media", "Content Design", "Canva", "Dokumentasi"]
  },
  {
    id: "pktj-internship",
    type: "Internship",
    title: "Program Kerja Praktik (KP)",
    organization: "Politeknik Transportasi Jalan (PKTJ)",
    role: "Web Developer (Kerja Praktik)",
    projectOrDivision: "simKGB (simpeg.pktj.ac.id)",
    period: "2026",
    description:
      "Mengembangkan sistem informasi simKGB untuk manajemen arsip pegawai dan alur kenaikan gaji berkala secara terpusat.",
    highlights: [
      "Pengembangan modul pengarsipan data pegawai dan riwayat KGB",
      "Penyusunan dashboard statistik kepegawaian dan validasi data"
    ],
    technologies: ["Laravel", "React", "TypeScript", "MySQL", "REST API"]
  },
  {
    id: "kkn-bringin",
    type: "Community Service",
    title: "Kuliah Kerja Nyata (KKN)",
    organization: "Desa Bringin",
    role: "Anggota Tim KKN",
    projectOrDivision: "Program Pengabdian Desa",
    period: "2026",
    description:
      "Program pengabdian masyarakat berbasis literasi teknologi, edukasi digital, dan pemetaan fasilitas desa.",
    highlights: [
      "Pelatihan dasar komputer untuk siswa sekolah dasar",
      "Pemetaan digital batas wilayah dan fasilitas umum desa"
    ],
    technologies: ["QGIS", "Literasi Digital", "Edukasi Komputer"]
  }
];
