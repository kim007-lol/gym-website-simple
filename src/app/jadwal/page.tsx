import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jadwal Kelas | New Icon Gym",
  description: "Jadwal kelas mingguan New Icon Gym di Bronx dan Surabaya.",
};

export default function JadwalPage() {
  return (
    <div className="container mx-auto px-4 py-20 min-h-screen">
      <h1 className="text-4xl font-bold text-primary mb-6">Jadwal Kelas Mendatang</h1>
      <p className="text-muted-foreground text-lg mb-12">Ikuti program kebugaran terbaik dengan jam operasional fleksibel. Booking kelas Anda sekarang.</p>
      
      <div className="bg-card border border-border rounded-xl p-8 flex flex-col items-center justify-center min-h-[400px]">
        <h2 className="text-2xl font-semibold mb-4 text-white">Sistem Booking Segera Hadir</h2>
        <p className="text-muted-foreground text-center max-w-md">Infrastruktur jadwal waktu nyata sedang digabungkan dengan API eksternal. Hubungi kami lewat WhatsApp untuk pendaftaran manual sementara waktu.</p>
      </div>
    </div>
  );
}
