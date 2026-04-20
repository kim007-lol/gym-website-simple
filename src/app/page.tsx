import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Check, Dumbbell, Star, MapPin, Phone, MessageCircle, Clock, Activity, Users, Lock, Car, Laptop } from "lucide-react";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FitnessCenter",
    name: "New Icon Gym Surabaya",
    image: "/img/hero-bg.png",
    description: "New Icon Gym (NIG) — Gym kelas menengah di Surabaya Timur. Fitness, Aerobik, Personal Training mulai Rp 25.000/visit.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Ruko Plaza Barata Jaya, Jl. Barata Jaya 59 Blok A14",
      addressLocality: "Surabaya",
      addressRegion: "Jawa Timur",
      postalCode: "60284",
      addressCountry: "ID",
      telephone: "0813-3132-6703"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      {/* SECTION 1 — HERO / BANNER UTAMA */}
      <section className="relative h-[95vh] min-h-[600px] w-full bg-black overflow-hidden flex items-center justify-center" id="beranda">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2940&auto=format&fit=crop"
            alt="New Icon Gym Facility"
            fill
            sizes="100vw"
            priority
            className="object-cover opacity-30 mix-blend-lighten"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-black/50 to-primary/20"></div>
        </div>
        
        <div className="container relative z-10 px-4 md:px-8 mx-auto flex flex-col items-center md:items-start text-center md:text-left gap-6 max-w-6xl">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-md px-4 py-2 rounded-full text-secondary font-medium text-sm">
            <Star className="h-4 w-4 fill-secondary" /> 4.6/5 · 91 Ulasan Google
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white max-w-4xl uppercase leading-[1.1]">
            BANGKIT. BERGERAK.<br/>
            <span className="text-primary">JADI LEBIH KUAT.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl font-light">
            New Icon Gym — Tempat kamu menemukan solidaritas, support, dan kehangatan yang sesungguhnya. Bukan sekadar gym, tapi keluarga.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-6 w-full sm:w-auto">
            <a href="https://wa.me/6281216115104?text=Halo,%20saya%20ingin%20mendaftar%20member%20New%20Icon%20Gym" target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-primary h-9 gap-1.5 font-bold text-black text-lg py-6 px-8 hover:scale-105 transition-transform uppercase tracking-wide">
              Daftar Sekarang
            </a>
            <a href="#fasilitas" className="inline-flex shrink-0 items-center justify-center rounded-lg border border-border hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground h-9 gap-1.5 font-bold text-lg py-6 px-8 border-white/30 text-white hover:bg-white/10 uppercase tracking-wide">
              Lihat Fasilitas
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 2 — ANGKA / STATISTIK */}
      <section className="py-16 bg-[#1C1C1C] border-t-4 border-primary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/5">
            <div className="flex flex-col items-center">
              <div className="text-4xl md:text-5xl font-black text-primary mb-2">5+</div>
              <div className="text-sm text-gray-400 uppercase tracking-widest">Personal Trainer Bersertifikat</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-4xl md:text-5xl font-black text-primary mb-2">91</div>
              <div className="text-sm text-gray-400 uppercase tracking-widest">Ulasan Positif</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-4xl md:text-5xl font-black text-primary mb-2">Rp 25K</div>
              <div className="text-sm text-gray-400 uppercase tracking-widest">Per Visit</div>
            </div>
            <div className="flex flex-col items-center">
              <div className="text-4xl md:text-5xl font-black text-primary mb-2">10+</div>
              <div className="text-sm text-gray-400 uppercase tracking-widest">Tahun Melayani Member</div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — TENTANG KAMI */}
      <section className="py-24 bg-black" id="tentang">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="md:w-1/2 relative rounded-2xl overflow-hidden aspect-square md:aspect-auto md:h-[600px] w-full">
              <Image
                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2940&auto=format&fit=crop"
                alt="Member New Icon Gym"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            </div>
            <div className="md:w-1/2 space-y-6">
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight">Bukan Sekadar <span className="text-primary">Gym</span></h2>
              <div className="w-20 h-2 bg-primary rounded-full"></div>
              <p className="text-gray-300 text-lg leading-relaxed">
                New Icon Gym bukan hanya tempat mengangkat beban — ini adalah rumah kedua bagi ratusan member yang saling mendukung, saling menyemangati, dan tumbuh bersama. Di sini, pemula disambut, fighter dihargai, dan setiap orang punya tempat.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                Sebagai gym kelas menengah di Surabaya Timur, kami percaya kebugaran seharusnya bisa dirasakan semua kalangan. Dengan harga bersahabat dan komunitas yang solid, NIG adalah bukti bahwa gym terbaik bukan soal kemewahan — tapi soal jiwa.
              </p>
              <blockquote className="border-l-4 border-secondary pl-6 py-2 my-8 italic text-xl text-gray-400 font-medium">
                "Our greatest glory is not in never falling, but in rising every time we fall."
              </blockquote>
              <Button size="lg" className="font-bold text-white uppercase tracking-wider">
                Kenali Kami Lebih Jauh
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — FASILITAS */}
      <section className="py-24 bg-[#1C1C1C] relative border-y border-white/5" id="fasilitas">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight">Fasilitas <span className="text-primary">Kami</span></h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">Peralatan modern, terawat, dan lingkungan yang nyaman untuk setiap sesi latihanmu.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Area Fitness & Beban", desc: "Alat fitness lengkap (dumbbell, barbell, squat rack, cable) selalu terawat bersih.", icon: Dumbbell },
              { title: "Kelas Aerobik", desc: "Dipandu instruktur berpengalaman. Rutin pagi & sore, termasuk Sabtu pagi.", icon: Activity },
              { title: "Personal Trainer", desc: "5 PT bersertifikat siap membimbing dari pemula hingga atlet pro.", icon: Users },
              { title: "Loker & Ruang Ganti", desc: "Simpan barang bawaan dengan aman, dan kamar mandi yang bersih.", icon: Lock },
              { title: "Area Parkir Luas", desc: "Lahan parkir memadai dan aman untuk kendaraan motor maupun mobil.", icon: Car },
              { title: "Kelas Online", desc: "Berhalangan hadir? Latihan dari mana saja melalui sesi kelas online kami.", icon: Laptop },
            ].map((item, idx) => (
              <div key={idx} className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 hover:border-primary/50 transition-all group">
                <div className="w-14 h-14 bg-primary/20 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors text-primary group-hover:text-white">
                  <item.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 uppercase tracking-wide">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — PROGRAM & KELAS */}
      <section className="py-24 bg-black" id="program">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight">Program <span className="text-primary">Unggulan</span></h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">Pilih program yang sesuai dengan tujuan fitnesmu.</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="group relative h-[420px] rounded-2xl overflow-hidden cursor-pointer">
              <Image src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2940&auto=format&fit=crop" alt="Fitness" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent flex flex-col justify-end p-8">
                <Dumbbell className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-3xl font-black uppercase tracking-tighter mb-2">Fitness & Weight Training</h3>
                <p className="text-gray-300">Latihan beban & kardio dengan alat modern untuk kekuatan dan massa otot optimal.</p>
              </div>
            </div>
            <div className="group relative h-[420px] rounded-2xl overflow-hidden cursor-pointer">
              <Image src="https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2940&auto=format&fit=crop" alt="Aerobik" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent flex flex-col justify-end p-8">
                <Activity className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-3xl font-black uppercase tracking-tighter mb-2">Aerobik & Zumba</h3>
                <p className="text-gray-300">Kelas aerobik seru tiap pagi & sore hari. Bakar kalori sambil bersenang-senang (Fun!).</p>
              </div>
            </div>
            <div className="group relative h-[420px] rounded-2xl overflow-hidden cursor-pointer">
              <Image src="https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=2940&auto=format&fit=crop" alt="PT" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent flex flex-col justify-end p-8">
                <Users className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-3xl font-black uppercase tracking-tighter mb-2">Personal Training</h3>
                <p className="text-gray-300">Program latihan privat terstruktur oleh PT tersertifikasi dengan jadwal fleksibel.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6 — HARGA MEMBERSHIP */}
      <section className="py-24 bg-[#1C1C1C]" id="harga">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight">Harga Yang <span className="text-primary">Bersahabat</span></h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">Kebugaran berkualitas tanpa harus mahal. Mulai perjalanan fitnesmu hari ini.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch pt-4">
            
            {/* Harian */}
            <div className="bg-black border border-white/10 p-8 rounded-2xl flex flex-col items-center text-center">
              <h3 className="text-2xl font-black uppercase tracking-wide mb-2 text-white">Harian</h3>
              <div className="text-4xl font-black text-primary mb-1">Rp 25.000</div>
              <div className="text-sm text-gray-500 uppercase tracking-widest mb-8">Per Kunjungan</div>
              <ul className="space-y-4 mb-8 flex-1 w-full text-left">
                <li className="flex items-start gap-3 text-gray-300 border-b border-white/5 pb-3">
                  <Check className="h-5 w-5 text-primary shrink-0" /> Akses semua alat fitness
                </li>
                <li className="flex items-start gap-3 text-gray-300 border-b border-white/5 pb-3">
                  <Check className="h-5 w-5 text-primary shrink-0" /> Loker & ruang ganti
                </li>
                <li className="flex items-start gap-3 text-gray-300 border-b border-white/5 pb-3">
                  <Check className="h-5 w-5 text-primary shrink-0" /> Area parkir memadai
                </li>
                <li className="flex items-start gap-3 text-gray-300 pb-3">
                  <Check className="h-5 w-5 text-primary shrink-0" /> Tanpa komitmen
                </li>
              </ul>
              <a href="https://wa.me/6281216115104?text=Halo,%20pendaftaran%20harian" target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center justify-center rounded-lg border h-8 gap-1.5 px-2.5 w-full font-bold uppercase tracking-wider text-white border-white/20 hover:bg-white/10 transition-colors">
                Coba Sekarang
              </a>
            </div>

            {/* Bulanan */}
            <div className="bg-gradient-to-b from-primary/20 to-black border-2 border-primary p-8 rounded-2xl flex flex-col items-center text-center relative transform md:-translate-y-6 shadow-2xl shadow-primary/20">
              <div className="absolute -top-4 bg-primary text-black font-bold uppercase tracking-widest text-xs px-6 py-2 rounded-full">
                ★ Rekomendasi Member
              </div>
              <h3 className="text-2xl font-black uppercase tracking-wide mb-2 text-white mt-4">Bulanan</h3>
              <div className="text-5xl font-black text-primary mb-1">Rp 175.000</div>
              <div className="text-sm text-gray-400 uppercase tracking-widest mb-8">/Bulan (+ Daftar Rp 25K)</div>
              <ul className="space-y-4 mb-8 flex-1 w-full text-left">
                <li className="flex items-start gap-3 text-white font-medium border-b border-white/10 pb-3">
                  <Check className="h-5 w-5 text-primary shrink-0" /> Akses penuh setiap hari
                </li>
                <li className="flex items-start gap-3 text-gray-200 border-b border-white/10 pb-3">
                  <Check className="h-5 w-5 text-primary shrink-0" /> Prioritas kelas aerobik
                </li>
                <li className="flex items-start gap-3 text-gray-200 border-b border-white/10 pb-3">
                  <Check className="h-5 w-5 text-primary shrink-0" /> Keanggotaan grup komunitas
                </li>
                <li className="flex items-start gap-3 text-gray-200 border-b border-white/10 pb-3">
                  <Check className="h-5 w-5 text-primary shrink-0" /> Loker, parkir, kamar mandi
                </li>
                <li className="flex items-start gap-3 text-gray-200 pb-3">
                  <Check className="h-5 w-5 text-primary shrink-0" /> Event & trip komunitas
                </li>
              </ul>
              <a href="https://wa.me/6281216115104?text=Halo,%20saya%20ingin%20mendaftar%20member%20bulanan" target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-primary w-full text-lg py-6 font-bold uppercase tracking-wider text-black hover:bg-primary/80 transition-colors">
                Daftar Member
              </a>
            </div>

            {/* PT */}
            <div className="bg-black border border-white/10 p-8 rounded-2xl flex flex-col items-center text-center">
              <h3 className="text-2xl font-black uppercase tracking-wide mb-2 text-white">Personal Training</h3>
              <div className="text-4xl font-black text-primary mb-1">Hubungi</div>
              <div className="text-sm text-gray-500 uppercase tracking-widest mb-8">Konsultasi Gratis</div>
              <ul className="space-y-4 mb-8 flex-1 w-full text-left">
                <li className="flex items-start gap-3 text-gray-300 border-b border-white/5 pb-3">
                  <Check className="h-5 w-5 text-secondary shrink-0" /> Program privat terstruktur
                </li>
                <li className="flex items-start gap-3 text-gray-300 border-b border-white/5 pb-3">
                  <Check className="h-5 w-5 text-secondary shrink-0" /> Bimbingan PT bersertifikat
                </li>
                <li className="flex items-start gap-3 text-gray-300 border-b border-white/5 pb-3">
                  <Check className="h-5 w-5 text-secondary shrink-0" /> Jadwal fleksibel
                </li>
                <li className="flex items-start gap-3 text-gray-300 pb-3">
                  <Check className="h-5 w-5 text-secondary shrink-0" /> Evaluasi rutin & Nutrisi
                </li>
              </ul>
              <a href="https://wa.me/6281234206090?text=Halo%20Coach%20Arif,%20saya%20tertarik%20Personal%20Training" target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center justify-center rounded-lg border h-8 gap-1.5 px-2.5 w-full font-bold uppercase tracking-wider text-white border-white/20 hover:text-primary transition-colors">
                Konsultasi Gratis
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 7 — TIM TRAINER */}
      <section className="py-24 bg-black" id="tim">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight">Trainer <span className="text-primary">Kami</span></h2>
            <p className="text-gray-400 text-lg">Tim profesional bersertifikat yang siap membantu kamu mencapai tujuan fitness.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#1C1C1C] border border-white/5 p-8 rounded-2xl text-center flex flex-col items-center">
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-primary/30 mb-6 bg-zinc-800">
                <Image src="https://images.unsplash.com/photo-1567013127542-490d732e6bfc?q=80&w=500&auto=format&fit=crop" alt="Coach Arif" width={128} height={128} className="object-cover" />
              </div>
              <h3 className="text-2xl font-black uppercase tracking-wide">Coach Arif</h3>
              <p className="text-primary font-medium tracking-widest text-sm mb-4">HEAD PERSONAL TRAINER</p>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Trainer bersertifikat dengan program latihan terprogram. Sabar, berpengalaman, dan selalu membimbing dengan penuh dedikasi.
              </p>
              <a href="https://wa.me/6281234206090?text=Halo%20Coach%20Arif" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-[#25D366]/10 text-[#25D366] px-5 py-2 rounded-full font-bold hover:bg-[#25D366] hover:text-white transition-colors">
                <Phone className="w-4 h-4" /> 0812 3240 6090
              </a>
            </div>
            <div className="bg-[#1C1C1C] border border-white/5 p-8 rounded-2xl text-center flex flex-col items-center">
              <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-primary/30 mb-6 bg-gradient-to-br from-primary to-black flex flex-col items-center justify-center font-black text-4xl text-white">
                PT
              </div>
              <h3 className="text-2xl font-black uppercase tracking-wide">Tim Pelatih</h3>
              <p className="text-primary font-medium tracking-widest text-sm mb-4">4 TRAINER TAMBAHAN</p>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Empat personal trainer lainnya siap membimbing sesuai kebutuhan dan tujuan latihanmu. Semua staf bersertifikat dan berpengalaman.
              </p>
              <a href="https://wa.me/6281216115104?text=Halo,%20tanya%20info%20PT" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-[#25D366]/10 text-[#25D366] px-5 py-2 rounded-full font-bold hover:bg-[#25D366] hover:text-white transition-colors mt-auto">
                <MessageCircle className="w-4 h-4" /> Tanya Info
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8 — TESTIMONI */}
      <section className="py-24 bg-[#1C1C1C] border-y border-white/5" id="testimoni">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-center mb-12">Apa Kata <span className="text-primary">Member Kami</span></h2>
          
          <div className="flex flex-col items-center justify-center mb-16 text-center">
            <div className="flex text-secondary mb-2">
              {[1,2,3,4].map(i => <Star key={i} className="w-8 h-8 fill-secondary" />)}
              <Star className="w-8 h-8 fill-secondary/50" />
            </div>
            <div className="text-4xl font-black mb-1">4.6 / 5</div>
            <div className="text-gray-400 uppercase tracking-widest text-sm">Dari 91 Ulasan di Google Maps</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-black border border-white/5 p-8 rounded-2xl relative">
              <span className="absolute top-4 left-6 text-6xl font-serif text-primary/20">"</span>
              <p className="text-gray-300 italic mb-8 mt-6 relative z-10">
                Parkir luas, alat bagus dan bersih, bisa latihan dari jam 6 pagi. Ada loker, kamar mandi bersih, dan 5 PT yang siap bantu. Coach Arif sangat sabar dan sudah bersertifikat.
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center font-bold text-white text-lg">
                  MI
                </div>
                <div>
                  <div className="font-bold text-white">Mochammmad Irvan</div>
                  <div className="flex text-secondary">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 fill-secondary" />)}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-black border border-white/5 p-8 rounded-2xl relative">
              <span className="absolute top-4 left-6 text-6xl font-serif text-primary/20">"</span>
              <p className="text-gray-300 italic mb-8 mt-6 relative z-10">
                Keren tempat gymnya, alat bagus lengkap, hanya 25 ribu per visit. Worth it banget buat yang mau mulai fitness tanpa harus mahal!
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center font-bold text-white text-lg">
                  CK
                </div>
                <div>
                  <div className="font-bold text-white">Cekerpitikk</div>
                  <div className="flex text-secondary">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 fill-secondary" />)}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-black border border-white/5 p-8 rounded-2xl relative">
              <span className="absolute top-4 left-6 text-6xl font-serif text-primary/20">"</span>
              <p className="text-gray-300 italic mb-8 mt-6 relative z-10">
                Resepsionisnya ramah-ramah, suasana nyaman dan bikin betah. Tempat gym yang cocok buat siapa saja, dari pemula hingga yang sudah berpengalaman.
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center font-bold text-white text-lg">
                  AA
                </div>
                <div>
                  <div className="font-bold text-white">Azzahroh Ayuni</div>
                  <div className="flex text-secondary">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 fill-secondary" />)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9 — JAM OPERASIONAL */}
      <section className="py-24 bg-black" id="jadwal">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-center mb-4">Kapan Kami <span className="text-primary">Buka</span></h2>
          <p className="text-gray-400 text-center mb-12">Atur jadwal latihanmu sesuai jam operasional kami.</p>
          
          <div className="bg-[#1C1C1C] border border-white/10 rounded-2xl overflow-hidden text-lg">
            {[
              { day: "Senin", hours: "06.00 – 22.00", icon: <div className="w-1.5 h-1.5 rounded-full bg-primary mr-3"></div> },
              { day: "Selasa", hours: "06.00 – 22.00", icon: <div className="w-1.5 h-1.5 rounded-full bg-primary mr-3"></div> },
              { day: "Rabu", hours: "06.00 – 22.00", icon: <div className="w-1.5 h-1.5 rounded-full bg-primary mr-3"></div> },
              { day: "Kamis", hours: "06.00 – 23.00", icon: <Clock className="w-4 h-4 text-primary mr-2" />, highlight: true },
              { day: "Jumat", hours: "07.00 – 22.00", icon: <div className="w-1.5 h-1.5 rounded-full bg-primary mr-3"></div> },
              { day: "Sabtu", hours: "06.00 – 22.00", icon: <div className="w-1.5 h-1.5 rounded-full bg-primary mr-3"></div> },
              { day: "Minggu", hours: "Tutup", icon: <div className="w-1.5 h-1.5 rounded-full bg-gray-500 mr-3"></div>, closed: true },
            ].map((schedule, idx) => (
              <div key={idx} className={`flex justify-between items-center px-6 py-5 border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors ${schedule.highlight ? 'text-primary font-bold bg-primary/5' : ''} ${schedule.closed ? 'text-gray-500' : 'text-white'}`}>
                <div className="flex items-center">
                  {schedule.icon} {schedule.day}
                </div>
                <div className="flex items-center gap-2">
                  {schedule.hours}
                  {schedule.highlight && <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-md ml-2 border border-primary/20 uppercase tracking-widest hidden sm:inline-block">Paling Lama</span>}
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <span className="inline-flex items-center gap-2 bg-secondary/10 text-secondary border border-secondary/20 px-6 py-3 rounded-full font-medium tracking-wide">
              <Clock className="w-5 h-5" /> Peak Hours: 17.00 – 22.00 WIB
            </span>
          </div>
        </div>
      </section>

      {/* SECTION 10 — CTA BANNER */}
      <section className="relative py-32 bg-primary overflow-hidden">
        {/* Subtle geometric pattern overlay */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, black 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
        <div className="container mx-auto px-4 relative z-10 text-center space-y-8">
          <h2 className="text-5xl md:text-6xl font-black uppercase text-white tracking-tighter leading-tight drop-shadow-md">
            Siap Mulai Perjalanan<br/> <span className="text-black">Fitnesmu?</span>
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto font-medium">
            Bergabunglah bersama ratusan member NIG yang telah merasakan manfaatnya. Satu langkah pertama mengubah segalanya.
          </p>
          <a href="https://wa.me/6281216115104?text=Halo,%20saya%20ingin%20mendaftar%20di%20New%20Icon%20Gym" target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent h-9 gap-1.5 bg-black text-white hover:bg-black/80 text-xl py-8 px-10 font-black tracking-wider uppercase drop-shadow-xl mt-4 transition-colors">
            <MessageCircle className="w-6 h-6 mr-3" /> Daftar Sekarang — WA Kami
          </a>
        </div>
      </section>

      {/* SECTION 11 — KONTAK & LOKASI */}
      <section className="py-24 bg-[#1C1C1C]" id="kontak">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight">Hubungi <span className="text-primary">Kami</span></h2>
            <p className="text-gray-400 text-lg">Punya pertanyaan? Jangan ragu untuk menghubungi kami kapan saja.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <h3 className="text-2xl font-black uppercase tracking-wide text-white mb-6">Informasi Kontak</h3>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Alamat</h4>
                  <p className="text-gray-400">Ruko Plaza Barata Jaya, Jl. Barata Jaya 59 Blok A14,<br/> Baratajaya, Gubeng, Surabaya 60284</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Telepon</h4>
                  <p className="text-gray-400">0813-3132-6703</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#25D366]/10 text-[#25D366] rounded-xl flex items-center justify-center shrink-0">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">WhatsApp</h4>
                  <a href="https://wa.me/6281216115104" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-[#25D366] transition-colors">081216115104 (Fast Respon)</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-pink-500/10 text-pink-500 rounded-xl flex items-center justify-center shrink-0">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Instagram</h4>
                  <a href="https://instagram.com/new.icon.gym" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-pink-500 transition-colors">@new.icon.gym</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-500/10 text-blue-500 rounded-xl flex items-center justify-center shrink-0">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Facebook</h4>
                  <a href="https://facebook.com/NewICONGym" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-500 transition-colors">New ICON Gym</a>
                </div>
              </div>
            </div>
            
            <div className="rounded-2xl overflow-hidden border border-white/10 h-[450px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.671!2d112.7606368!3d-7.2986412!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7fa4b5e02b8b3%3A0x123456789abcdef!2sNew%20Icon%20Gym!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale hover:grayscale-0 transition-all duration-500"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
