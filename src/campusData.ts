export interface SubHotspot {
  id: string;
  label: string;
  x: string;
  y: string;
  summary: string;
}

export interface TourLocation {
  id: string;
  dockLabel: string;
  pinTitle: string;
  detailTitle: string;
  kicker: string;
  x: string;
  y: string;
  labelSide: 'left' | 'right';
  image: string;
  hoverSummary: string;
  description: string;
  highlights: string[];
  subHotspots: [SubHotspot, SubHotspot];
}

export const NURUL_HIJRAH_PROFILE = {
  institution: 'Pondok Pesantren Modern Nurul Hijrah',
  levels: ['MTs Nurul Hijrah', 'MA Nurul Hijrah'] as const,
  leader: 'K.H. Abu Hanifah Thoyyib',
  address:
    'Jl. Penggilingan Baru I Dalam No. 43 / III, RT.11/RW.04, Kel. Dukuh (Kampung Dukuh), Kec. Kramat Jati, Jakarta Timur 13550',
  whatsapp: '0878-7505-6695',
  whatsappDigits: '6287875056695',
  landline: '(021) 87780218',
  email: 'ppnurulhijrah@gmail.com',
  instagram: '@ponpes_nurulhijrah',
};

export const TOUR_LOCATIONS: TourLocation[] = [
  {
    id: 'asrama',
    dockLabel: 'Asrama',
    pinTitle: 'Asrama Santri',
    detailTitle: 'Asrama Santri & Lingkungan Mukim',
    kicker: 'Zona 01 · Pembinaan Adab & Kemandirian',
    x: '18%',
    y: '31%',
    labelSide: 'right',
    image: 'detail-asrama.jpg',
    hoverSummary:
      'Kamar santri bersih dengan ranjang kayu tingkat, sprei putih-sage & meja belajar.',
    description:
      'Kamar santri bersih dan tertata rapi dengan ranjang kayu tingkat, sprei putih-hijau sage, meja belajar pribadi, serta pembinaan adab dan kemandirian santri selama 24 jam dan kantin higienis.',
    highlights: [
      'Ranjang kayu tingkat & sprei rapi',
      'Pembinaan adab & kemandirian 24 jam',
      'Pembiasaan Bahasa Arab & Inggris',
      'Kantin pesantren sehat & higienis',
    ],
    subHotspots: [
      {
        id: 'asrama-belajar',
        label: 'Meja Belajar & Kitab',
        x: '24%',
        y: '36%',
        summary:
          'Meja belajar kayu di bawah cahaya pagi jendela asrama untuk muthala’ah malam dan muroja’ah hafalan.',
      },
      {
        id: 'asrama-istirahat',
        label: 'Ranjang Tingkat & Lemari',
        x: '66%',
        y: '41%',
        summary:
          'Ranjang kayu tingkat putih-sage yang bersih dengan pengawasan ketertiban oleh musyrif kamar 24 jam.',
      },
    ],
  },
  {
    id: 'masjid',
    dockLabel: 'Masjid',
    pinTitle: 'Masjid & Majelis Kitab',
    detailTitle: 'Masjid & Pendopo Majelis Kitab',
    kicker: 'Zona 02 · Ibadah, Tahfidz & Kajian Salafi',
    x: '76%',
    y: '55%',
    labelSide: 'left',
    image: 'detail-masjid.jpg',
    hoverSummary:
      "Pusat salat berjamaah, Tahfidz Al-Qur'an, Nashoihud Diniyyah & Ta'lim Ahad Pagi.",
    description:
      "Pusat salat berjamaah, Tahfidz Al-Qur'an, kajian Kitab Kuning Salafi (seperti kitab Nashoihud Diniyyah) di atas rehal kayu, serta Ta'lim Rutin Ahad Pagi bersama K.H. Abu Hanifah Thoyyib.",
    highlights: [
      'Salat berjamaah & karpet masjid nyaman',
      "Munaqosah Tahfidz Al-Qur'an",
      'Kajian kitab kuning Nashoihud Diniyyah',
      "Ta'lim Rutin Ahad Pagi K.H. Abu Hanifah Thoyyib",
    ],
    subHotspots: [
      {
        id: 'masjid-tahfidz',
        label: 'Rehal Al-Qur’an & Kitab Kuning',
        x: '36%',
        y: '42%',
        summary:
          'Meja kayu rendah (rehal) berisi Al-Qur’an dan kitab kuning Nashoihud Diniyyah untuk halaqah tahfidz dan ngaji bandongan.',
      },
      {
        id: 'masjid-mihrab',
        label: "Mimbar Ta'lim Ahad Pagi",
        x: '64%',
        y: '34%',
        summary:
          "Mimbar kayu majelis tempat K.H. Abu Hanifah Thoyyib menyampaikan kajian Ta'lim Rutin Ahad Pagi.",
      },
    ],
  },
  {
    id: 'madrasah',
    dockLabel: 'Madrasah',
    pinTitle: 'Gedung MTs / MA & Lab',
    detailTitle: 'Gedung MTs / MA Nurul Hijrah & Lab',
    kicker: 'Zona 03 · Kurikulum Terpadu Kemenag & Kemendikbud',
    x: '44%',
    y: '41%',
    labelSide: 'right',
    image: 'detail-kelas.jpg',
    hoverSummary:
      'Kelas MTs & MA rapi dengan meja kayu, papan tulis, rak buku, dan lab praktikum.',
    description:
      'Gedung 3 lantai MTs & MA Nurul Hijrah dengan kelas rapi, papan tulis, rak buku perpustakaan, serta laboratorium praktikum yang memadukan Kurikulum Terpadu (Kemenag & Kemendikbud) dan pembiasaan bahasa.',
    highlights: [
      'Kurikulum Terpadu Kemenag & Kemendikbud',
      'Kelas MTs & MA nyaman terakreditasi',
      'Perpustakaan & rak literasi santri',
      'Laboratorium praktikum & bahasa',
    ],
    subHotspots: [
      {
        id: 'kelas-proyektor',
        label: 'Papan Tulis & Proyektor Digital',
        x: '32%',
        y: '34%',
        summary:
          'Sarana pembelajaran terpadu sains, studi keislaman Kemenag, dan pembiasaan Bahasa Arab & Inggris.',
      },
      {
        id: 'kelas-perpus',
        label: 'Rak Buku & Lab Praktikum',
        x: '70%',
        y: '40%',
        summary:
          'Rak literatur terstruktur dan fasilitas laboratorium praktikum untuk mendukung capaian akademik MTs & MA.',
      },
    ],
  },
  {
    id: 'lapangan',
    dockLabel: 'Lapangan',
    pinTitle: 'Pendopo & Lapangan Olahraga',
    detailTitle: 'Pendopo & Lapangan Olahraga Santri',
    kicker: 'Zona 04 · Halaman Paving Block & Ekstrakurikuler',
    x: '45%',
    y: '72%',
    labelSide: 'right',
    image: 'detail-lapangan.jpg',
    hoverSummary:
      'Halaman paving block & lapangan olahraga santri dengan pendopo genteng cokelat.',
    description:
      'Area halaman paving block luas & lapangan olahraga di tengah kompleks gedung putih-hijau dan pendopo beratap genteng cokelat untuk Futsal, Basket, Handball, Karate, Pramuka, seni islami, dan Festival Nurul Hijrah.',
    highlights: [
      'Futsal, Basket & Handball santri',
      'Karate, Pramuka & bela diri',
      'Pendopo kegiatan & seni islami',
      'Gelaran tahunan Festival Nurul Hijrah',
    ],
    subHotspots: [
      {
        id: 'lapangan-arena',
        label: 'Lapangan Futsal & Basket',
        x: '38%',
        y: '43%',
        summary:
          'Lapangan paving block di halaman utama untuk latihan Futsal, Basket, Handball, serta lomba pekan olahraga santri.',
      },
      {
        id: 'lapangan-ekskul',
        label: 'Pendopo Kayu & Ekskul',
        x: '76%',
        y: '34%',
        summary:
          'Pendopo atap genteng cokelat untuk latihan Karate, Pramuka, hadrah seni islami, dan pentas Festival Nurul Hijrah.',
      },
    ],
  },
];

export function buildPsbWhatsAppUrl(
  phoneDigits: string,
  studentName: string,
  educationLevel: string
): string {
  const cleanPhone = phoneDigits.replace(/\D/g, '').replace(/^0/, '62');
  const trimmedName = studentName.trim();
  const intro = trimmedName
    ? `Assalamu'alaikum Admin PSB Pondok Pesantren Modern Nurul Hijrah, saya ingin mendaftarkan calon santri atas nama ${trimmedName} untuk jenjang ${educationLevel}.`
    : `Assalamu'alaikum Admin PSB Pondok Pesantren Modern Nurul Hijrah, saya ingin mendapatkan informasi pendaftaran santri baru untuk jenjang ${educationLevel}.`;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(intro)}`;
}

export function getTourLocationById(id: string): TourLocation {
  return TOUR_LOCATIONS.find((item) => item.id === id) ?? TOUR_LOCATIONS[0];
}
