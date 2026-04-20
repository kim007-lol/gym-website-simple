import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kebijakan Privasi | New Icon Gym",
  description: "Kebijakan perlindungan data anggota New Icon Gym.",
};

export default function PrivasiPage() {
  return (
    <div className="container mx-auto px-4 py-20 min-h-screen max-w-4xl text-muted-foreground">
      <h1 className="text-4xl font-bold text-white mb-6">Kebijakan Privasi</h1>
      <p className="mb-4">Terakhir diperbarui: 26 Maret 2026</p>
      <div className="prose prose-invert max-w-none">
        <p className="mb-4">New Icon Gym berkomitmen melindungi privasi data kebugaran dan identitas Anda yang terdaftar pada sistem lintas cabang (AS & ID).</p>
        <h2 className="text-2xl font-semibold text-white mt-8 mb-4">1. Pengumpulan Data</h2>
        <p className="mb-4">Informasi pribadi (Email, Telepon, Riwayat Kebugaran) yang masuk akan diamankan melalui enkripsi standar industri tingkat atas.</p>
        <h2 className="text-2xl font-semibold text-white mt-8 mb-4">2. Komunikasi Internal</h2>
        <p className="mb-4">Data WhatsApp Call-To-Action yang Anda berikan tidak akan pernah dijual ke platform pengiklanan eksternal. Semua digunakan semata-mata untuk notifikasi reservasi dan paket kelas.</p>
      </div>
    </div>
  );
}
