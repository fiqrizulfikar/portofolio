export interface ProjectMapItem {
  id: string;
  title: string;
  location: string;
  institution: string;
  image: string;
  fallbackImage?: string;
  description: string;
  highlights: string[];
}

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  year?: string;
  badge?: string;
  shortDescription: string;
  fullDescription: string;
  problem: string;
  solution: string;
  role: string;
  technologies: string[];
  features: string[];
  result: string;
  image: string;
  gallery?: ProjectMapItem[];
  githubUrl?: string;
  liveDemoUrl?: string;
  isFeatured?: boolean;
}

export const projects: Project[] = [
  {
    id: "simkgb",
    title: "simKGB PKTJ",
    subtitle: "Sistem Kepegawaian & KGB · PKTJ Tegal",
    year: "2026",
    badge: "Featured Project",
    isFeatured: true,
    shortDescription:
      "Aplikasi web manajemen kepegawaian dan otomasi kenaikan gaji berkala (KGB) untuk Politeknik Transportasi Keselamatan Jalan.",
    fullDescription:
      "simKGB adalah sistem informasi manajemen kepegawaian yang dibangun untuk Politeknik Transportasi Keselamatan Jalan (PKTJ Tegal). Sistem ini mengelola berkas pegawai, struktur unit kerja, jabatan, dan mengotomasi jadwal kenaikan gaji berkala (KGB) secara terpusat melalui dashboard real-time.",
    problem:
      "Sebelumnya pencatatan berkas pegawai dan jadwal kenaikan pangkat dilakukan manual di spreadsheet terpisah, memicu risiko keterlambatan periode KGB.",
    solution:
      "Mengembangkan aplikasi web dengan backend Laravel RESTful API dan database MySQL, dilengkapi penghitungan tanggal KGB otomatis dan dashboard monitoring pegawai.",
    role: "Full-Stack Developer (Kerja Praktik)",
    technologies: ["Laravel", "PHP", "MySQL", "React", "TypeScript", "Tailwind CSS", "REST API"],
    features: [
      "Dashboard statistik kepegawaian & distribusi jabatan",
      "Kalkulator otomasi kenaikan gaji berkala (KGB)",
      "Manajemen pegawai, unit kerja & nomenklatur jabatan",
      "Peringatan notifikasi jatuh tempo KGB",
      "Role-based access control (Admin, HR, Pegawai)"
    ],
    result:
      "Sistem telah digunakan di lingkungan PKTJ Tegal untuk mengelola administrasi pegawai dan memastikan siklus kenaikan gaji berjalan tepat waktu.",
    image: "/src/assets/images/simkgb_app_dashboard.svg",
    githubUrl: "https://github.com/fiqrizulfikar",
    liveDemoUrl: "https://simpeg.pktj.ac.id/"
  },
  {
    id: "sitoko-toko-lancar",
    title: "SITOKO / Toko Lancar",
    subtitle: "Point of Sale & Inventory · Laravel",
    year: "2025",
    shortDescription:
      "Sistem kasir (POS) dan manajemen inventaris berbasis web untuk toko kelontong dan retail.",
    fullDescription:
      "SITOKO adalah aplikasi kasir (Point of Sale) dan pengelolaan stok gudang untuk Toko Lancar. Sistem ini membantu pemilik toko memantau ketersediaan barang secara real-time, mempercepat proses checkout kasir, dan mencetak laporan transaksi penjualan harian.",
    problem:
      "Pencatatan manual di buku kasir sering menimbulkan selisih stok fisik, lambatnya antrean kasir, dan sulitnya menghitung keuntungan bulanan.",
    solution:
      "Membangun sistem web kasir menggunakan Laravel dan MySQL dengan pemotongan stok otomatis saat struk dicetak, indikator stok menipis, dan laporan penjualan.",
    role: "Full-Stack Developer",
    technologies: ["Laravel", "PHP", "MySQL", "Bootstrap", "JavaScript", "HTML5", "CSS3"],
    features: [
      "Katalog produk dan pemantauan stok real-time",
      "Modul transaksi kasir cepat & pencatatan nota otomatis",
      "Peringatan otomatis saat stok produk menipis",
      "Kategori produk terstruktur (Sembako, Minuman, Rumah Tangga)",
      "Laporan penjualan periodik dengan export PDF dan Excel"
    ],
    result:
      "Mempercepat proses transaksi kasir dan mencegah selisih stok barang di gudang toko secara signifikan.",
    image: "/src/assets/images/sitoko_store_dashboard.svg",
    githubUrl: "https://github.com/fiqrizulfikar",
    liveDemoUrl: ""
  },
  {
    id: "moneytrack",
    title: "MoneyTrack",
    subtitle: "Aplikasi Catatan Keuangan Pribadi",
    year: "2026",
    shortDescription:
      "Aplikasi mobile pencatatan dan monitoring transaksi keuangan harian yang praktis.",
    fullDescription:
      "MoneyTrack adalah aplikasi mobile keuangan pribadi yang dirancang untuk membantu pengguna mencatat pengeluaran dan pemasukan harian dengan cepat. Dilengkapi ringkasan anggaran bulanan, kategori transaksi fleksibel, dan penyimpanan sinkron.",
    problem:
      "Banyak orang kesulitan mengatur pengeluaran karena aplikasi keuangan yang ada terlalu rumit dan penuh iklan.",
    solution:
      "Merancang aplikasi mobile yang ringan dengan navigasi sederhana, grafik ringkasan bulanan, dan pengelompokan pos pengeluaran yang jelas.",
    role: "Mobile Developer",
    technologies: ["Flutter", "Dart", "GetX", "Supabase", "REST API", "Android Studio"],
    features: [
      "Dashboard ringkasan saldo, pemasukan, dan pengeluaran",
      "Pencatatan transaksi cepat dengan pilihan kategori",
      "Grafik pengeluaran mingguan dan bulanan",
      "Penyimpanan data cloud dengan Supabase",
      "Tampilan antarmuka bersih dan responsif di ponsel"
    ],
    result:
      "Membantu pengguna memantau arus kas pribadi harian secara konsisten tanpa antarmuka yang membingungkan.",
    image: "/src/assets/images/moneytrack_app_showcase.svg",
    githubUrl: "https://github.com/fiqrizulfikar",
    liveDemoUrl: ""
  },
  {
    id: "qgis",
    title: "QGIS Kartografi Desa",
    subtitle: "Peta Administratif & Fasilitas Umum · Grobogan & Kendal",
    year: "2026",
    badge: "GIS & Cartography",
    shortDescription:
      "Pemetaan Sistem Informasi Geografis (SIG) resmi untuk Desa Jatilor (Grobogan) dan Desa Jerukgiling (Kendal).",
    fullDescription:
      "Proyek pemetaan Sistem Informasi Geografis (SIG) tata ruang desa berbasis Quantum GIS (QGIS). Menghasilkan peta administratif resolusi tinggi untuk Desa Jatilor (Grobogan) dan Desa Jerukgiling (Kendal), mencakup delineasi batas wilayah, zonasi RT/RW, jaringan jalan, hidrologi sungai, serta titik lokasi fasilitas publik.",
    problem:
      "Pemerintah desa membutuhkan peta tata ruang akurat dan mutakhir untuk batas administrasi wilayah, pemetaan fasilitas umum, dan arsip resmi desa.",
    solution:
      "Melakukan digitasi poligon batas desa dan pemetaan titik koordinat fasilitas menggunakan QGIS 3.x, terintegrasi citra satelit Google Satellite dan data Ina-Geoportal BIG WGS 84.",
    role: "GIS Specialist & Cartographer",
    technologies: ["QGIS", "Sistem Informasi Geografis", "Spatial Analysis", "Google Satellite", "Ina-Geoportal"],
    features: [
      "Digitasi poligon batas desa dan zonasi RT/RW",
      "Pemetaan jalan desa, saluran irigasi, dan aliran sungai",
      "Inventarisasi titik koordinat fasilitas umum (sekolah, masjid, kantor balai desa)",
      "Integrasi citra satelit Google Satellite dan Ina-Geoportal BIG",
      "Layout kartografi resmi lengkap dengan legenda, skala batang, dan mata angin"
    ],
    result:
      "Kedua peta administratif telah dicetak dalam ukuran besar dan diserahkan secara resmi kepada Kepala Desa sebagai arsip tata ruang desa.",
    image: "/images/peta administrasi desa Jati lor2.png",
    gallery: [
      {
        id: "jatilor",
        title: "Peta Administratif Desa Jatilor",
        location: "Kecamatan Godong, Kabupaten Grobogan",
        institution: "KKN PPM · Universitas Muhammadiyah Semarang",
        image: "/images/peta administrasi desa Jati lor2.png",
        fallbackImage: "/src/assets/images/peta administrasi desa Jati lor2.png",
        description: "Pemetaan batas wilayah desa, batas RT/RW, jaringan jalan, sungai, serta lokasi fasilitas Balai Desa, SDN 1, SMPN 3, dan masjid.",
        highlights: ["Batas Desa & RT/RW", "Balai Desa Jatilor", "SDN 1 & SMPN 3", "Masjid Al-Fatah", "Google Satellite WGS 84"]
      },
      {
        id: "jerukgiling",
        title: "Peta Administrasi Desa Jerukgiling",
        location: "Kecamatan Ngesti Widdhi, Kabupaten Kendal",
        institution: "KKN-T · Disahkan Resmi Kepala Desa",
        image: "/images/peta adminstrasi desa jeruk giling.png",
        fallbackImage: "/src/assets/images/peta adminstrasi desa jeruk giling.png",
        description: "Pemetaan batas desa, irigasi sawah, fasilitas Balai Rakyat, PKD Jerukgiling, Jembatan Pelangi, dan sekolah.",
        highlights: ["Batas Desa & Irigasi", "Balai Rakyat & PKD", "Jembatan Pelangi", "SDN & PAUD", "Ina-Geoportal BIG"]
      }
    ],
    githubUrl: "https://github.com/fiqrizulfikar",
    liveDemoUrl: ""
  },
  {
    id: "iqu",
    title: "IQU.com",
    subtitle: "Platform E-Learning & Tes Kognitif",
    year: "2024",
    badge: "E-Learning Platform",
    shortDescription:
      "Website pembelajaran online untuk pelajar SD, SMP, SMA dengan materi terstruktur dan latihan logika.",
    fullDescription:
      "IQU.com adalah website e-learning yang dirancang untuk mempermudah pelajar mengakses materi kurikulum sekolah secara mandiri. Menyajikan materi terstruktur jenjang SD, SMP, SMA, rubrik pengetahuan umum, serta permainan ice breaking dan latihan tes IQ interaktif.",
    problem:
      "Siswa sering kesulitan mencari bahan ajar tambahan yang tersusun rapi lintas jenjang sekolah disertai latihan berpikir yang tidak monoton.",
    solution:
      "Membangun antarmuka web yang bersih menggunakan React dan Tailwind CSS, membagi materi berdasarkan jenjang kelas dan menambahkan modul tes interaktif.",
    role: "Frontend & Web Developer",
    technologies: ["React", "TypeScript", "Tailwind CSS", "JavaScript", "HTML5", "CSS3"],
    features: [
      "Struktur materi per jenjang sekolah: SD, SMP, dan SMA",
      "Mata pelajaran kurikulum: Matematika, IPA, IPS, Bahasa Inggris, TIK",
      "Kanal pengetahuan umum seputar teknologi dan dunia",
      "Latihan tes kognitif / tes IQ dengan kalkulasi skor instan",
      "Antarmuka responsif yang nyaman diakses di smartphone maupun laptop"
    ],
    result:
      "Menyediakan platform belajar mandiri yang ringan dan teratur bagi siswa dengan navigasi yang mudah dipahami.",
    image: "/images/IQU.png",
    githubUrl: "https://github.com/fiqrizulfikar",
    liveDemoUrl: ""
  },
  {
    id: "ecoburen",
    title: "ECOBUREN",
    subtitle: "Simulasi Kebijakan Lingkungan",
    year: "2024",
    shortDescription:
      "Aplikasi web visualisasi dan simulasi dampak kebijakan pengelolaan lingkungan perkotaan.",
    fullDescription:
      "ECOBUREN adalah platform web interaktif untuk memvisualisasikan indikator kesehatan lingkungan dan memproyeksikan dampak penerapan kebijakan lingkungan di tingkat daerah.",
    problem:
      "Konsep kebijakan pengelolaan limbah dan emisi sering kali sulit dipahami tanpa alat peraga simulasi yang interaktif.",
    solution:
      "Membuat antarmuka web simulasi sederhana di mana pengguna dapat menggeser parameter regulasi untuk melihat perkiraan perubahan kualitas lingkungan.",
    role: "Frontend Developer",
    technologies: ["JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Web Development"],
    features: [
      "Simulasi parameter regulasi lingkungan interaktif",
      "Grafik perkiraan perubahan indeks kualitas udara",
      "Modul informasi edukasi pengelolaan sampah",
      "Antarmuka bersih dan mudah dieksplorasi"
    ],
    result:
      "Digunakan sebagai proyek studi untuk mengenalkan pemodelan dampak lingkungan kepada masyarakat dan pelajar.",
    image: "/src/assets/images/project_ecoburen_platform_1790662121239.jpg",
    githubUrl: "https://github.com/fiqrizulfikar",
    liveDemoUrl: ""
  }
];
