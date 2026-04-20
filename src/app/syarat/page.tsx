import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Syarat & Ketentuan | New Icon Gym",
  description: "Aturan operasional dan membership di New Icon Gym.",
};

export default function SyaratPage() {
  return (
    <div className="container mx-auto px-4 py-20 min-h-screen max-w-4xl text-muted-foreground">
      <h1 className="text-4xl font-bold text-white mb-6">Syarat & Ketentuan</h1>
      <div className="prose prose-invert max-w-none">
        <p className="mb-4">Memasuki fasilitas New Icon Gym berarti telah secara kontraktual menyetujui seluruh regulasi standar kedisiplinan berolahraga.</p>
        <ul className="list-disc pl-6 space-y-2 mt-4">
          <li>Pengguna diwajibkan menyeka semua tetesan keringat di mesin menggunakan handuk yang disediakan maupun dibawa sendiri sesudah pemakaian.</li>
          <li>Kebijakan pembatalan sesi pelatih pribadi menuntut pemberitahuan minimal 12 jam. Kegagalan konfirmasi akan memotong kuota sesi Anda di sistem.</li>
          <li>Keanggotaan berdurasi minimum sesuai kontrak paket. Pembatalan dini akan ditangguhkan dengan penaltian proporsional.</li>
        </ul>
      </div>
    </div>
  );
}
