import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pelatih Ahli | New Icon Gym",
  description: "Daftar pelatih pribadi dan instruktur kebugaran di New Icon Gym.",
};

export default function PelatihPage() {
  return (
    <div className="container mx-auto px-4 py-20 min-h-screen">
      <h1 className="text-4xl font-bold text-primary mb-6">Tim Pelatih Kami</h1>
      <p className="text-muted-foreground text-lg mb-12">Berlatih bersama para profesional bersertifikat internasional yang didedikasikan untuk membawa Anda ke potensi maksimal.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          { name: "Michael D.", role: "Kepala Pelatih HIIT", hq: "Surabaya", exp: "8 Tahun" },
          { name: "Sarah K.", role: "Spesialis Powerlifting", hq: "Bronx", exp: "12 Tahun" },
          { name: "Budi T.", role: "Instruktur Functional", hq: "Surabaya", exp: "5 Tahun" },
        ].map((pt, i) => (
          <div key={i} className="bg-[#111] border border-border rounded-xl p-6 hover:border-primary transition-all">
            <div className="w-24 h-24 bg-[#222] rounded-full mb-4 border-2 border-primary mx-auto"></div>
            <h2 className="text-2xl font-bold text-white text-center mb-1">{pt.name}</h2>
            <p className="text-primary font-medium text-center mb-4">{pt.role}</p>
            <div className="pt-4 border-t border-border flex justify-between text-sm text-muted-foreground">
              <span>Basis: {pt.hq}</span>
              <span>Pengalaman: {pt.exp}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
