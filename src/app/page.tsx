import Image from "next/image";
import {
  ArrowRight,
  BarChart3,
  BookOpenText,
  ChevronRight,
  CircleDollarSign,
  FileText,
  Instagram,
  Mail,
  Send,
  UsersRound
} from "lucide-react";
import { TrackedLink } from "@/components/tracked-link";
import {
  assurances,
  externalLinks,
  features,
  navItems,
  testimonials,
  transparencyStats,
  trustSignals
} from "@/lib/landing-content";

const learnerPhotos = [
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=96&q=80",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=96&q=80",
  "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=96&q=80"
];

export default function Home() {
  return (
    <>
      <a className="sr-only focus:not-sr-only" href="#visi">
        Lewati ke konten utama
      </a>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Platform Belajar">
          <span className="brand-mark">
            <BookOpenText size={22} aria-hidden="true" />
          </span>
          <span>Platform Belajar</span>
        </a>

        <nav className="desktop-nav" aria-label="Navigasi utama">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <TrackedLink
          href={externalLinks.lms.href}
          ctaLabel="daftar-header"
          className="button button-primary header-cta"
        >
          Daftar Sekarang
        </TrackedLink>
      </header>

      <main id="top">
        <section id="visi" className="hero section">
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">Komunitas belajar dewasa</span>
              <h1>Belajar Al-Qur&apos;an Tanpa Malu</h1>
              <p className="hero-lede">
                Ruang belajar yang tenang untuk memulai dari mana pun kemampuan Anda hari ini.
                Fleksibel untuk orang dewasa, ringan dengan bayar seikhlasnya, dan transparan
                dalam pengelolaan amanah.
              </p>

              <div className="hero-actions" aria-label="Aksi utama">
                <TrackedLink
                  href={externalLinks.lms.href}
                  ctaLabel="daftar-hero"
                  className="button button-primary"
                >
                  {externalLinks.lms.label}
                  <ArrowRight size={18} aria-hidden="true" />
                </TrackedLink>
                <TrackedLink
                  href={externalLinks.consultation.href}
                  ctaLabel="konsultasi"
                  className="button button-secondary"
                >
                  {externalLinks.consultation.label}
                </TrackedLink>
              </div>

              <div className="social-proof" aria-label="Bukti sosial">
                <div className="avatar-stack" aria-hidden="true">
                  {learnerPhotos.map((src, index) => (
                    <Image
                      key={src}
                      src={src}
                      alt=""
                      width={40}
                      height={40}
                      className="avatar"
                      priority={index === 0}
                    />
                  ))}
                </div>
                <div>
                  <strong>Bergabung dengan 500+ pembelajar</strong>
                  <span>Lingkungan suportif untuk mulai tanpa rasa canggung.</span>
                </div>
              </div>

              <ul className="trust-list" aria-label="Keunggulan singkat">
                {trustSignals.map((item) => (
                  <li key={item}>
                    <ChevronRight size={16} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="hero-visual" aria-label="Suasana belajar Al-Qur'an yang tenang">
              <Image
                src="https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&w=1200&q=85"
                alt="Al-Qur'an terbuka di ruang belajar yang terang dan tenang"
                width={900}
                height={1080}
                className="hero-image"
                priority
              />
              <div className="floating-panel panel-top">
                <UsersRound size={20} aria-hidden="true" />
                <div>
                  <strong>Belajar personal</strong>
                  <span>Mulai dari huruf, tajwid, atau kelancaran.</span>
                </div>
              </div>
              <div className="floating-panel panel-bottom">
                <CircleDollarSign size={20} aria-hidden="true" />
                <div>
                  <strong>Bayar seikhlasnya</strong>
                  <span>Kontribusi ringan, manfaat berkelanjutan.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="program" className="section program-section">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">Kenapa bersama kami</span>
              <h2>Dirancang untuk orang dewasa yang ingin mulai dengan nyaman</h2>
              <p>
                Platform Belajar bukan LMS baru. Landing page ini menjadi gerbang resmi menuju
                ekosistem belajar, laporan, dan komunitas yang sudah berjalan.
              </p>
            </div>

            <div className="feature-grid">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <article className="feature-card" key={feature.title}>
                    <div className="icon-box">
                      <Icon size={24} aria-hidden="true" />
                    </div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </article>
                );
              })}
            </div>

            <div className="assurance-grid" aria-label="Batasan platform">
              {assurances.map((item) => {
                const Icon = item.icon;

                return (
                  <div className="assurance-item" key={item.text}>
                    <Icon size={18} aria-hidden="true" />
                    <span>{item.text}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="transparansi" className="section transparency-section">
          <div className="container">
            <div className="transparency-card">
              <div className="transparency-copy">
                <span className="eyebrow eyebrow-light">Transparansi dana</span>
                <h2>Kepercayaan Anda adalah amanah kami</h2>
                <p>
                  Ringkasan ini memberi gambaran singkat pengelolaan dana komunitas. Laporan
                  lengkap tetap berada di dokumen eksternal agar mudah diaudit dan dibagikan.
                </p>
                <TrackedLink
                  href={externalLinks.transparency.href}
                  ctaLabel="transparansi"
                  className="button button-inverse"
                >
                  <FileText size={18} aria-hidden="true" />
                  {externalLinks.transparency.label}
                </TrackedLink>
              </div>

              <div className="stats-grid" aria-label="Ringkasan transparansi bulanan">
                {transparencyStats.map((stat) => (
                  <div className={`stat-card stat-${stat.tone}`} key={stat.label}>
                    <span>{stat.label}</span>
                    <strong>{stat.value}</strong>
                  </div>
                ))}
                <div className="stat-card stat-wide">
                  <BarChart3 size={24} aria-hidden="true" />
                  <span>Data contoh untuk mockup. Ganti dengan angka produksi saat tersedia.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="testimoni" className="section testimonials-section">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">Cerita pembelajar</span>
              <h2>Kisah mereka yang berani memulai</h2>
              <p>
                Testimoni ditulis untuk menunjukkan suasana belajar yang empatik, bukan untuk
                memberi tekanan bahwa semua orang harus punya progres yang sama.
              </p>
            </div>

            <div className="testimonial-grid">
              {testimonials.map((testimonial) => (
                <article className="testimonial-card" key={testimonial.name}>
                  <p>&ldquo;{testimonial.quote}&rdquo;</p>
                  <div>
                    <strong>{testimonial.name}</strong>
                    <span>{testimonial.role}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section community-section" aria-labelledby="community-title">
          <div className="container community-panel">
            <div>
              <span className="eyebrow">Ruang komunitas</span>
              <h2 id="community-title">Tanya dulu, kenal dulu, lalu mulai saat siap</h2>
              <p>
                Gabung ke kanal komunitas untuk bertanya tentang jadwal, alur belajar, atau
                sekadar melihat apakah suasananya cocok untuk Anda.
              </p>
            </div>

            <div className="community-actions">
              <TrackedLink
                href={externalLinks.whatsapp.href}
                ctaLabel="whatsapp"
                className="button button-whatsapp"
              >
                <MessageCircleIcon />
                {externalLinks.whatsapp.label}
              </TrackedLink>
              <TrackedLink
                href={externalLinks.telegram.href}
                ctaLabel="telegram"
                className="button button-telegram"
              >
                <Send size={18} aria-hidden="true" />
                {externalLinks.telegram.label}
              </TrackedLink>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <a className="brand" href="#top" aria-label="Platform Belajar">
              <span className="brand-mark">
                <BookOpenText size={20} aria-hidden="true" />
              </span>
              <span>Platform Belajar</span>
            </a>
            <p>Belajar Tanpa Malu, Beribadah Tanpa Ragu.</p>
          </div>

          <nav className="footer-nav" aria-label="Navigasi footer">
            <a href="#top">Kebijakan Privasi</a>
            <a href="#top">Syarat & Ketentuan</a>
            <TrackedLink
              href={externalLinks.transparency.href}
              ctaLabel="footer-transparansi"
            >
              Laporan Transparansi
            </TrackedLink>
            <TrackedLink
              href={externalLinks.consultation.href}
              ctaLabel="footer-kontak"
            >
              Hubungi Kami
            </TrackedLink>
          </nav>

          <div className="social-links" aria-label="Media sosial">
            <a href="#top" aria-label="Statistik komunitas">
              <BarChart3 size={20} aria-hidden="true" />
            </a>
            <a href="#top" aria-label="Instagram">
              <Instagram size={20} aria-hidden="true" />
            </a>
            <TrackedLink
              href={externalLinks.consultation.href}
              ctaLabel="footer-kontak"
              aria-label="Email kontak"
            >
              <Mail size={20} aria-hidden="true" />
            </TrackedLink>
          </div>
        </div>
      </footer>
    </>
  );
}

function MessageCircleIcon() {
  return (
    <svg aria-hidden="true" className="brand-svg" viewBox="0 0 24 24">
      <path d="M20.52 3.48A11.8 11.8 0 0 0 12.1 0C5.52 0 .17 5.35.17 11.93c0 2.1.55 4.16 1.6 5.97L0 24l6.25-1.64a11.9 11.9 0 0 0 5.85 1.49h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.18-3.52-8.44Zm-8.42 18.35h-.01a9.9 9.9 0 0 1-5.03-1.38l-.36-.21-3.7.97.99-3.61-.23-.37a9.88 9.88 0 0 1-1.51-5.3c0-5.47 4.45-9.91 9.93-9.91 2.65 0 5.14 1.03 7.01 2.91a9.83 9.83 0 0 1 2.91 7c0 5.47-4.45 9.91-9.99 9.91Zm5.44-7.43c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.77-.72 2.02-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}
