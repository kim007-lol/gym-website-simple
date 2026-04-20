import { Metadata } from "next";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Harga Paket | New Icon Gym",
  description: "Bandingkan paket keanggotaan mulai dari Dasar hingga Elit (Personal Training).",
};

export default function HargaPage() {
  return (
    <div className="container mx-auto px-4 py-20 min-h-screen">
      <h1 className="text-4xl font-bold text-primary mb-6">Paket Keanggotaan</h1>
      <p className="text-muted-foreground text-lg mb-12">Berinvestasi pada kesehatan Anda dengan harga transparan tanpa biaya tersembunyi.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">
        {/* Mirroring Homepage Pricing Component Structure for consistency */}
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
          </ul>
          <Button className="w-full font-bold text-primary-foreground py-6 text-lg">Dapatkan Premium</Button>
        </div>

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
          </ul>
          <Link href="/daftar" className="flex h-10 items-center justify-center rounded-md border border-input bg-transparent px-4 py-2 text-sm font-bold text-white hover:bg-white hover:text-black transition-colors w-full">Konsultasi Elit</Link>
        </div>
      </div>
    </div>
  );
}
