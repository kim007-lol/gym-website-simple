import { Metadata } from "next";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Pendaftaran | New Icon Gym",
  description: "Gabung sekarang dan wujudkan kebugaran ideal Anda.",
};

export default function DaftarPage() {
  return (
    <div className="container mx-auto px-4 py-20 min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md bg-card border border-border p-8 rounded-2xl shadow-xl">
        <h1 className="text-3xl font-bold text-center mb-2">Gabung Komunitas</h1>
        <p className="text-muted-foreground text-center mb-8">Buat akun untuk kelola jadwal & membership</p>
        
        <form className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-1 block">Nama Lengkap</label>
            <input type="text" className="w-full bg-background border border-border rounded-md px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none" placeholder="John Doe" />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">Email</label>
            <input type="email" className="w-full bg-background border border-border rounded-md px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none" placeholder="john@example.com" />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">Cabang Utama</label>
            <select className="w-full bg-background border border-border rounded-md px-4 py-2 focus:ring-2 focus:ring-primary focus:outline-none text-foreground">
              <option>The Bronx, NY</option>
              <option>Surabaya, ID</option>
            </select>
          </div>
          <Button className="w-full font-bold mt-4" type="button">Kirim Pendaftaran</Button>
        </form>
      </div>
    </div>
  );
}
