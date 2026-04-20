import { Metadata } from "next";
import { User, Activity, CalendarCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Profil Anggota | New Icon Gym",
  description: "Dashboard profil anggota.",
};

export default function ProfilPage() {
  return (
    <div className="container mx-auto px-4 py-20 min-h-screen">
      <h1 className="text-4xl font-bold text-white mb-8">Dashboard Member</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-card border border-border p-6 rounded-xl flex items-center gap-4">
          <div className="w-16 h-16 bg-primary/20 text-primary rounded-full flex items-center justify-center">
            <User size={32} />
          </div>
          <div>
            <h3 className="text-sm text-muted-foreground">Tipe Membership</h3>
            <p className="text-xl font-bold text-white">Premium VIP</p>
          </div>
        </div>
        <div className="bg-card border border-border p-6 rounded-xl flex items-center gap-4">
          <div className="w-16 h-16 bg-primary/20 text-primary rounded-full flex items-center justify-center">
            <Activity size={32} />
          </div>
          <div>
            <h3 className="text-sm text-muted-foreground">Sesi Latihan Bulan Ini</h3>
            <p className="text-xl font-bold text-white">12 Sesi</p>
          </div>
        </div>
        <div className="bg-card border border-border p-6 rounded-xl flex items-center gap-4">
          <div className="w-16 h-16 bg-primary/20 text-primary rounded-full flex items-center justify-center">
            <CalendarCheck size={32} />
          </div>
          <div>
            <h3 className="text-sm text-muted-foreground">Sisa Sesi PT</h3>
            <p className="text-xl font-bold text-white">1 Sesi</p>
          </div>
        </div>
      </div>

      <div className="bg-[#111] p-8 rounded-2xl border border-border text-center min-h-[300px] flex flex-col justify-center">
         <h2 className="text-2xl font-semibold mb-4 text-white">Sistem Login Diperlukan</h2>
         <p className="text-muted-foreground">Autentikasi belum dihubungkan dengan backend API. Halaman ini adalah tampilan pratonton statis.</p>
      </div>
    </div>
  );
}
