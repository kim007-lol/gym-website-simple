import { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ | New Icon Gym",
  description: "Pertanyaan yang sering diajukan seputar operasional.",
};

export default function FAQPage() {
  const faqs = [
    { q: "Apakah New Icon Gym buka 24 jam?", a: "Operasional reguler hari kerja (Sen-Kam) buka dari jam 05:00 AM (Bronx) atau 06:00 AM (Surabaya) hingga malam. Cek jadwal lengkap di aplikasi Pendaftaran." },
    { q: "Bisakah saya memakai membership Surabaya untuk latihan di cabang Bronx, NY?", a: "Tentu! Khusus pemegang akses Premium dan Elit, keanggotaan Anda berlaku secara global tanpa biaya roaming tambahan." },
    { q: "Berapa biaya sewa handuk/loker?", a: "Bagi member, semua fasilitas loker dan mandi sudah tergabung dalam biaya bulanan. Tidak ada pembayaran siluman." }
  ];

  return (
    <div className="container mx-auto px-4 py-20 min-h-screen">
      <h1 className="text-4xl font-bold text-primary mb-6">Pertanyaan Populer (FAQ)</h1>
      <div className="mt-8 space-y-6 max-w-4xl">
        {faqs.map((faq, i) => (
          <div key={i} className="bg-card border border-border p-6 rounded-xl">
            <h3 className="text-xl font-bold text-white mb-2">{faq.q}</h3>
            <p className="text-muted-foreground">{faq.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
