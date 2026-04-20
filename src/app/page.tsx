import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FitnessCenter",
    name: "New Icon Gym",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2940&auto=format&fit=crop",
    description: "Ekosistem kebugaran digital New Icon Gym. Fasilitas premium, pelatih ahli, dan komunitas yang mendukung di jantung Bronx, NY dan Surabaya, ID.",
    address: [
      {
        "@type": "PostalAddress",
        streetAddress: "1231 Edward L Grant Hwy",
        addressLocality: "The Bronx",
        addressRegion: "NY",
        addressCountry: "US",
        telephone: "+1 (718) 676-1946"
      },
      {
        "@type": "PostalAddress",
        streetAddress: "Ruko No.59 A-14, Jl. Barata Jaya, Gubeng",
        addressLocality: "Surabaya",
        addressRegion: "Jawa Timur",
        postalCode: "60284",
        addressCountry: "ID",
        telephone: "0813-3132-6703"
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] w-full bg-black overflow-hidden flex items-center justify-center">
        {/* Fill the background with Next Image for LCP optimization */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2940&auto=format&fit=crop"
            alt="New Icon Gym Facility"
            fill
            sizes="100vw"
            priority
            className="object-cover opacity-40 mix-blend-overlay"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent"></div>
        </div>
        
        <div className="container relative z-10 px-4 md:px-8 mx-auto flex flex-col items-start gap-6 max-w-5xl">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white max-w-3xl leading-tight">
            BENTUK VERSI <span className="text-primary">TERBAIK</span> DIRIMU.
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl">
            Selamat datang di New Icon Gym. Fasilitas premium, pelatih ahli, dan komunitas yang mendukung di jantung Bronx, NY dan Surabaya, ID.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full sm:w-auto">
            <Button size="lg" className="font-bold text-primary-foreground text-lg py-6 px-8 hover:scale-105 transition-transform">
              Coba Gratis 7 Hari
            </Button>
            <Button size="lg" variant="outline" className="font-bold text-lg py-6 px-8 border-primary text-primary hover:bg-primary/10">
              Lihat Jadwal
            </Button>
          </div>
          
          <div className="mt-8 flex items-center gap-4 text-sm text-gray-400 font-medium">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-zinc-800" />
              ))}
            </div>
            <p>Bergabung dengan 500+ anggota aktif</p>
          </div>
        </div>
      </section>

      {/* Class Schedule Grid Section */}
      <section className="py-24 bg-background border-t border-border" id="jadwal">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Jadwal Kelas <span className="text-primary">Dinamis</span></h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Kami menyesuaikan waktu Anda di Bronx maupun Surabaya. Pilih sesi yang paling tepat untuk ritme Anda.</p>
          </div>
          
          {/* CSS Grid Implementation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { time: "06:00 AM", class: "HIIT Cardio", trainer: "Michael D.", branch: "Surabaya" },
              { time: "08:00 AM", class: "Powerlifting", trainer: "Sarah K.", branch: "Bronx, NY" },
              { time: "05:00 PM", class: "Functional", trainer: "Budi T.", branch: "Surabaya" },
              { time: "07:00 PM", class: "Boxing Base", trainer: "Alex R.", branch: "Bronx, NY" },
            ].map((session, idx) => (
              <div key={idx} className="bg-card border border-border p-6 rounded-xl hover:border-primary transition-colors group cursor-pointer">
                <div className="text-primary font-bold text-xl mb-2">{session.time}</div>
                <h3 className="text-white font-semibold text-lg mb-1 group-hover:underline">{session.class}</h3>
                <p className="text-muted-foreground text-sm mb-4">Pelatih: {session.trainer}</p>
                <div className="pt-4 border-t border-border flex justify-between items-center text-xs text-gray-400">
                  <span>{session.branch}</span>
                  <span className="text-primary font-medium">Pesan</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Table Section */}
      <section className="py-24 bg-[#111111]" id="harga">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Investasi <span className="text-primary">Kesehatan</span></h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Tidak ada biaya tersembunyi. Transparansi murni untuk mencapai versi terbaik diri Anda.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            {/* Base Tier */}
            <div className="bg-background border border-border p-8 rounded-2xl flex flex-col relative h-full">
              <h3 className="text-xl font-bold text-white mb-2">Akses Dasar</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-extrabold">$29</span>
                <span className="text-muted-foreground">/bulan</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1 text-gray-300">
                <li className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-secondary" /> <span>Akses alat Gym Area</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-secondary" /> <span>Loker harian</span>
                </li>
              </ul>
              <Button variant="outline" className="w-full font-bold">Pilih Dasar</Button>
            </div>

            {/* Recommended / VIP Tier */}
            <div className="bg-background border-2 border-primary p-8 rounded-2xl flex flex-col relative h-[105%] shadow-[0_0_30px_rgba(255,200,69,0.1)] transform md:-translate-y-4 z-10">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground font-bold px-4 py-1 rounded-full text-sm">
                Nilai Terbaik
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Akses Premium</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-5xl font-extrabold text-primary">$49</span>
                <span className="text-muted-foreground">/bulan</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1 text-gray-300">
                <li className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-primary" /> <span className="font-medium text-white">Semua benefit Dasar</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-primary" /> <span>Ikut semua jadwal kelas</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-primary" /> <span>Akses dua cabang (US & ID)</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-primary" /> <span>1x Sesi PT per bulan</span>
                </li>
              </ul>
              <Button className="w-full font-bold text-primary-foreground py-6 text-lg hover:brightness-110">Dapatkan Premium</Button>
            </div>

            {/* Elite Tier */}
            <div className="bg-background border border-border p-8 rounded-2xl flex flex-col relative h-full">
              <h3 className="text-xl font-bold text-white mb-2">Akses Elit (PT)</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-extrabold">$149</span>
                <span className="text-muted-foreground">/bulan</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1 text-gray-300">
                <li className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-secondary" /> <span>Semua benefit Premium</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-secondary" /> <span>8x Sesi PT per bulan</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="h-5 w-5 text-secondary" /> <span>Konsultasi Nutrisi</span>
                </li>
              </ul>
              <Button variant="outline" className="w-full font-bold">Konsultasi Elit</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
