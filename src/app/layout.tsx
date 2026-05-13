import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Platform Belajar | Belajar Al-Qur'an Tanpa Malu",
  description:
    "Landing page resmi Platform Belajar untuk pembelajar dewasa yang ingin belajar Al-Qur'an dengan nyaman, fleksibel, transparan, dan bayar seikhlasnya.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Platform Belajar | Belajar Al-Qur'an Tanpa Malu",
    description:
      "Komunitas belajar Al-Qur'an untuk orang dewasa, bebas malu, fleksibel, dan transparan.",
    type: "website",
    locale: "id_ID"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
