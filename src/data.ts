/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HardHat, Home, PencilRuler, BrickWall, Sparkles, CheckCircle, ShieldCheck, Coins } from 'lucide-react';

export interface ServiceItem {
  id: string;
  iconName: string;
  title: string;
  desc: string;
  image: string;
  bullets: string[];
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatar: string;
  comment: string;
  rating: number;
  projectType: string;
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
  category: 'layanan' | 'biaya' | 'waktu';
}

export interface Article {
  id: number;
  title: string;
  summary: string;
  content: string;
  image: string;
  date: string;
  readTime: string;
  author: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'bangun-baru',
    iconName: 'Home',
    title: 'Bangun Rumah Baru',
    desc: 'Kami mendesain dan membangun rumah impian Anda secara total dari nol (lahan kosong) hingga kunci diserahterimakan dengan garansi kekuatan struktur.',
    image: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941841/slide2_vlhgia.jpg',
    bullets: [
      'Penyusunan RAB rinci & transparan tanpa biaya siluman',
      'Desain arsitektur modern custom sesuai kepribadian klien',
      'Penyeliaan oleh insinyur sipil berpengalaman secara berkala',
      'Garansi pemeliharaan & jaminan kekuatan struktur beton',
      'Uji kualitas beton & material SNI'
    ]
  },
  {
    id: 'renovasi',
    iconName: 'BrickWall',
    title: 'Renovasi Rumah & Gedung',
    desc: 'Dari renovasi kosmetik ringan, renovasi atap bocor, penambahan lantai (dak), hingga pengerjaan renovasi total rumah tua di Bogor dan Depok.',
    image: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941859/spacejoy-9M66C_w_ToM-unsplash_kqkwhw.jpg',
    bullets: [
      'Bongkar pasang atap baja ringan bergaransi anti bocor',
      'Renovasi tata ruang & penambahan void estetis',
      'Peninggian level plafon untuk sirkulasi udara optimal',
      'Pekerjaan cat ulang interior & instalasi waterproofing dinding',
      'Penambahan lantai baru (tingkat) dengan metode dak kuat'
    ]
  },
  {
    id: 'arsitektur-interior',
    iconName: 'PencilRuler',
    title: 'Arsitektur & Desain Interior',
    desc: 'Tim perencana kami menghadirkan gambar teknik 2D lengkap serta visualisasi 3D fotorealistik yang memaksimalkan setiap jengkal ruang ruang hunian Anda.',
    image: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941852/spacejoy-4xRP0Ajk9ys-unsplash_olxzns.jpg',
    bullets: [
      'Gambar Desain 3D realistis berkualitas tinggi',
      'Gambar Kerja Arsitektur & Sipil (DED) lengkap untuk IMB',
      'Pembuatan furnitur kustom (kitchen set, wardrobes, backdrop TV)',
      'Desain pencahayaan (lighting design) dramatis & hemat listrik',
      'Optimalisasi tata udara alami & konsep sirkulasi udara sehat'
    ]
  },
  {
    id: 'kontraktor-umum',
    iconName: 'HardHat',
    title: 'Pekerjaan Sipil & Finishing',
    desc: 'Penyediaan tenaga ahli untuk pemasangan keramik/granit porselen, instalasi kelistrikan aman, pengelasan pagar kanopi, hingga pemasangan partisi partisi.',
    image: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941346/etienne-girardet-sgYamIzhAhg-unsplash_vvnxjq.jpg',
    bullets: [
      'Pemasangan keramik, granit, cetak lantai semen ekspos',
      'Instalasi listrik berstandar SNI dilindungi pipa conduit tebal',
      'Pembuatan pagar minimalis, railing tangga besi, kanopi kaca',
      'Plambing air bersih & sistem filtrasi air limbah mandiri',
      'Instalasi plafon gypsum drop ceiling artistik modern'
    ]
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 1,
    name: 'Bapak H. Rahmad',
    role: 'PNS & Pemilik Rumah Sentul',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop',
    comment: 'Sangat puas dengan pengerjaan bangun baru dari Bapak Yono dan tim jasarenovasibogor. RAB yang diajukan di awal sangat transparan, pengerjaan selesai tepat waktu, dan kualitas finishing dindingnya halus sekali.',
    rating: 5,
    projectType: 'Bangun Rumah Baru'
  },
  {
    id: 2,
    name: 'Ibu Dr. Amalia',
    role: 'Dokter Spesialis & Pemilik Renovasi Sukaraja',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop',
    comment: 'Rumah kolonial warisan keluarga saya direnovasi total oleh tim ini. Tantangan atap bocor menahun dan void pengap terselesaikan dengan cerdas. Ruangan kini menjadi luas, terang, dan modern.',
    rating: 5,
    projectType: 'Renovasi Total'
  },
  {
    id: 3,
    name: 'Bapak Irwan Susanto',
    role: 'Arsitek Lanskap & Klien Cilodong',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop',
    comment: 'Sebagai pelaku bidang konstruksi, saya sangat kritis terhadap pengerjaan sipil. Tapi untuk jasarenovasibogor kualitas bekisting lantai 2 mereka jempolan. Sangat presisi, siku, dan tidak bergelombang.',
    rating: 5,
    projectType: 'Pekerjaan Struktur Beton'
  }
];

export const FAQS_DATA: FAQItem[] = [
  {
    id: 1,
    question: 'Apakah jasarenovasibogor melayani survei lokasi dan konsultasi secara gratis?',
    answer: 'Ya, kami memberikan layanan survei lokasi, pengukuran komparatif lahan, serta konsultasi rencana tata ruang secara GRATIS tanpa pungutan biaya apa pun untuk daerah Bogor, Depok, dan sekitarnya.',
    category: 'layanan'
  },
  {
    id: 2,
    question: 'Bagaimana metode pembayaran proyek konstruksi di tempat Anda?',
    answer: 'Pembayaran dilakukan secara bertahap (termin) sesuai dengan progres fisik di lapangan yang disepakati dalam Kontrak Kerja tertulis. Nilai termin biasanya terbagi atas: Down Payment (DP) 20-30%, Termin 2 (Progres struktur 50%), Termin 3 (Progres finishing 90%), dan Retensi Pemeliharaan 5-10% setelah serah terima kunci.',
    category: 'biaya'
  },
  {
    id: 3,
    question: 'Berapa lama jaminan pemeliharaan (garansi) konstruksi setelah selesai pengerjaan?',
    answer: 'Kami memberikan jaminan pemeliharaan struktur jangka panjang berupa garansi kebocoran atap selama 3 bulan, dan garansi kekuatan fondasi/kolom beton struktur bangunan utama hingga 1 tahun secara tertulis sejak tanggal serah terima kunci proyek.',
    category: 'layanan'
  },
  {
    id: 4,
    question: 'Bagaimana jika saat pengerjaan proyek terjadi kenaikan harga material di pasar?',
    answer: 'Setelah Kontrak Kerja ditandatangani, harga borongan bersifat mengikat (fixed price) sesuai spesifikasi yang tertulis di RAB. Resiko fluktuasi kenaikan harga material menjadi tanggung jawab kami sepenuhnya. Anda tidak akan dikenakan biaya tambahan di tengah jalan.',
    category: 'biaya'
  },
  {
    id: 5,
    question: 'Berapa perkiraan waktu pengerjaan untuk renovasi total rumah dibanding bangun baru?',
    answer: 'Secara umum, renovasi total membutuhkan waktu sekitar 2,5 hingga 4 bulan tergantung tingkat kerumitan bongkar muat. Sedangkan pembangunan rumah baru dari nol (luas bangunan 100-200m2) memakan waktu efektif 4 hingga 6 bulan dari penggalian fondasi hingga finishing.',
    category: 'waktu'
  }
];

export const ARTICLES_DATA: Article[] = [
  {
    id: 1,
    title: '5 Kesalahan Fatal Saat Memilih Atap Baja Ringan untuk Rumah Tropis',
    summary: 'Atap baja ringan kini mendominasi konstruksi hunian, namun kesalahan pemasangan dan pemilihan jenis material bisa berakibat roboh saat badai menerjang Bogor.',
    content: 'Konstruksi atap baja ringan telah menggantikan material kayu konvensional karena ketahanannya terhadap rayap dan prapaksa api. Namun, pemilihan baja ringan yang tidak bersertifikasi SNI dan kesalahan analisis beban bentangan dapat berakibat fatal. Selalu pastikan ketebalan baja minimum di t=0.75 mm untuk kanal C utama dan gunakan sekrup berkualitas yang tidak berpotensi korosi dini. Hubungi konsultan sipil terpercaya sebelum membongkar atap lama Anda.',
    image: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941841/slide2_vlhgia.jpg',
    date: '15 Juni 2026',
    readTime: '4 Menit Baca',
    author: 'Ir. Hendra Wijaya'
  },
  {
    id: 2,
    title: 'Panduan Praktis Menghitung Anggaran Biaya (RAB) Renovasi Rumah Agar Tidak overbudget',
    summary: 'Banyak pemilik rumah yang terjebak dalam pembengkakan biaya renovasi hingga 50%. Berikut cara menyusun kalkulasi pengeluaran material dan jasa kerja.',
    content: 'Penyebab utama melambungnya biaya renovasi adalah ketidakdisiplinan dalam menyusun daftar pekerjaan. Langkah pertama adalah mendata jenis perbaikan secara spesifik (apakah ganti ubin saja, cat ulang, atau dak lantai 2). Buat daftar volume volume yang presisi, lampirkan spesifikasi merk cat, ubin, dan semen yang Anda inginkan. Selalu sediakan dana darurat (contingency fund) sebesar 10% dari total estimasi pengeluaran untuk mengantisipasi kerusakan tak terlihat pada utilitas pipa di dalam dinding tua.',
    image: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941859/spacejoy-9M66C_w_ToM-unsplash_kqkwhw.jpg',
    date: '10 Juni 2026',
    readTime: '6 Menit Baca',
    author: 'Bp. Yono'
  },
  {
    id: 3,
    title: 'Mengenal Tren Desain Rumah Minimalis Modern di Bogor Raya yang Alami & Terang',
    summary: 'Bagaimana memadukan nuansa tropis Bogor dengan arsitektur modern minimalis yang hemat tempat dan ramah energi.',
    content: 'Tren arsitektur di wilayah Bogor dan sekitarnya kini bergeser ke arah arsitektur tropis modern fungsional. Desain ini dicirikan dengan adanya bukaan kaca (void) lebar untuk memanfaatkan cahaya matahari alami, peninggian tinggi plafon hingga 4,5 meter agar rumah tetap sejuk tanpa AC berlebihan, serta integrasi tanaman indoor vertikal. Material beraksen semen ekspos atau kayu komposit (WPC) diaplikasikan pada fasad untuk menonjolkan kesan alami namun tetap premium dan tangguh.',
    image: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941852/spacejoy-4xRP0Ajk9ys-unsplash_olxzns.jpg',
    date: '05 Juni 2026',
    readTime: '5 Menit Baca',
    author: 'Tim Kreatif JRGB'
  },
  {
    id: 4,
    title: 'Bagaimana Memilih Fondasi yang Tepat untuk Tanah Labil Berkontur Miring',
    summary: 'Survei geoteknik tanah adalah penentu keselamatan utama. Berikut opsi fondasi batu kali, footplate, hingga bored pile.',
    content: 'Tanah di beberapa area wilayah Bogor Selatan atau Sentul memiliki tingkat kemiringan dan kelabilan yang tinggi. Dalam kondisi ini, sekadar pondasi batu kali dangkal tidaklah cukup kuat. Sangat disarankan mengombinasikan pondasi cakar ayam (footplate) dengan balok pengikat (sloof beton bertulang) berdimensi tebal. Untuk kemiringan di atas 20 derajat, penanaman tiang pancang mini pile atau bored pile yang menembus tanah keras adalah standar mutlak dari departemen struktur sipil jasarenovasibogor.',
    image: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941792/ronnakorn-triraganon-IvEYfb-3B70-unsplash_fwhdz6.jpg',
    date: '28 Mei 2026',
    readTime: '7 Menit Baca',
    author: 'Ir. Hendra Wijaya'
  },
  {
    id: 5,
    title: 'Wujudkan Dapur Impian dengan Custom Kitchen Set Ideal & Ergonomis',
    summary: 'Pahami ukuran standar tinggi meja, letak sink cuci piring, dan material tahan air terbaik untuk area lemari kabinet bawah.',
    content: 'Dapur adalah jantungnya rumah tangga. Layout segitiga emas (gold triangle) antara area kulkas, area kompor masak, dan bak cuci piring harus tersusun secara ergonomis demi kenyamanan gerak. Tinggi meja dapur ideal untuk rata-rata orang Indonesia berkisar antara 80-85 cm. Gunakan material Blockboard lapis HPL berkualitas tinggi dengan engsel hidrolik slow-motion bermerk agar kabinet bawah dapur memiliki ketahanan optimal terhadap cipratan air lembap harian.',
    image: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941100/collov-home-design-4_jQL4JCS98-unsplash_borowp.jpg',
    date: '20 Mei 2026',
    readTime: '5 Menit Baca',
    author: 'Tim Desain Interior'
  }
];

export const VISION_MISSION = {
  vision: 'Menjadi mitra utama jasa konstruksi dan renovasi hunian terpercaya paling inovatif di Jawa Barat yang mengintegrasikan aspek estetika visual, keandalan struktur teknik sipil, serta keberlanjutan energi.',
  missions: [
    {
      title: 'Kualitas Tanpa Kompromi',
      desc: 'Hanya menggunakan tenaga tukang ahli terlatih dan material bangunan bersertifikat standar nasional Indonesia (SNI) demi menjamin ketangguhan struktur jangka panjang.'
    },
    {
      title: 'Transparansi Finansial Mutlak',
      desc: 'Menyajikan estimasi Anggaran Biaya (RAB) terperinci tanpa jebakan biaya tambahan di tengah jalan, memastikan kepercayaan penuh dari klien kami.'
    },
    {
      title: 'Kepresisian & Tepat Waktu',
      desc: 'Menerapkan metode manajemen proyek yang disiplin berkala untuk menepati tenggat waktu kesepakatan serah terima kunci.'
    },
    {
      title: 'Estetika Fungsional Modern',
      desc: 'Mengintegrasikan desain arsitektur yang berestetika tinggi dengan tata ruang fungsional sehat bagi kehidupan keluarga.'
    }
  ]
};
