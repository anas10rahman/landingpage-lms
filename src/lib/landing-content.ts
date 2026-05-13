import type { LucideIcon } from "lucide-react";
import {
  CalendarClock,
  CheckCircle2,
  HeartHandshake,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  WalletCards
} from "lucide-react";

export type CtaKey =
  | "daftar-header"
  | "daftar-hero"
  | "konsultasi"
  | "transparansi"
  | "whatsapp"
  | "telegram"
  | "footer-transparansi"
  | "footer-kontak";

export type ExternalLink = {
  href: string;
  label: string;
};

export const externalLinks = {
  lms: {
    href: "https://lms-platform-belajar-nine.vercel.app/login",
    label: "Daftar & Belajar Sekarang"
  },
  transparency: {
    href: "https://example.com/transparansi",
    label: "Lihat Laporan Lengkap"
  },
  consultation: {
    href: "https://example.com/konsultasi",
    label: "Konsultasi Gratis"
  },
  whatsapp: {
    href: "https://wa.me/6280000000000",
    label: "Grup WhatsApp"
  },
  telegram: {
    href: "https://t.me/platformbelajar",
    label: "Channel Telegram"
  }
} satisfies Record<string, ExternalLink>;

export const navItems = [
  { href: "#visi", label: "Visi Kami" },
  { href: "#program", label: "Program" },
  { href: "#transparansi", label: "Transparansi" },
  { href: "#testimoni", label: "Testimoni" }
];

export const trustSignals = [
  "500+ pembelajar dewasa",
  "Pengajar sabar dan suportif",
  "Tanpa proses rumit"
];

export const features: Array<{
  title: string;
  description: string;
  icon: LucideIcon;
}> = [
  {
    title: "Bebas Dari Rasa Malu",
    description:
      "Ruang belajar dibuat tenang, ramah pemula, dan tidak menghakimi. Cocok untuk yang baru mulai lagi setelah lama berhenti.",
    icon: HeartHandshake
  },
  {
    title: "Waktu Fleksibel",
    description:
      "Alur belajar menyesuaikan ritme orang dewasa yang bekerja, mengurus keluarga, atau punya jadwal harian padat.",
    icon: CalendarClock
  },
  {
    title: "Bayar Seikhlasnya",
    description:
      "Model kontribusi dibuat ringan agar niat belajar tidak tertahan biaya, sambil tetap menjaga keberlanjutan komunitas.",
    icon: WalletCards
  }
];

export const transparencyStats = [
  { label: "Total Donasi Jan 2026", value: "Rp 45.2M+", tone: "emerald" },
  { label: "Penyaluran Operasional", value: "92%", tone: "blue" },
  { label: "Penerima Manfaat", value: "1,240+", tone: "amber" }
];

export const testimonials = [
  {
    quote:
      "Awalnya saya sangat malu, di usia 45 tahun baru mau belajar lagi. Di Platform Belajar, saya bertemu teman-teman yang senasib dan pengajar yang sabar.",
    name: "Pak Ahmad",
    role: "Wirausaha"
  },
  {
    quote:
      "Sistem fleksibelnya membantu saya yang sibuk bekerja. Saya bisa belajar setelah pulang kantor tanpa merasa terburu-buru.",
    name: "Ibu Maya",
    role: "Karyawan Swasta"
  },
  {
    quote:
      "Transparansi donasinya membuat saya tenang. Saya tahu kontribusi saya dipakai untuk mendukung kegiatan belajar dan para pengajar.",
    name: "Bapak Gunawan",
    role: "Pensiunan"
  }
];

export const assurances = [
  {
    icon: ShieldCheck,
    text: "Tidak ada dashboard internal atau penyimpanan transaksi di landing page."
  },
  {
    icon: CheckCircle2,
    text: "Klik pendaftaran langsung menuju LMS eksternal yang sudah berjalan."
  },
  {
    icon: Sparkles,
    text: "Konten dibuat empatik untuk menurunkan hambatan psikologis calon murid."
  },
  {
    icon: MessageCircle,
    text: "Komunitas chat tersedia untuk bertanya sebelum mengambil keputusan."
  }
];
