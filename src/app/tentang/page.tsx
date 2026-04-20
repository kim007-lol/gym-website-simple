import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Tentang Kami | New Icon Gym",
  description: "Sejarah dan misi New Icon Gym di Bronx, NY dan Surabaya, ID.",
};

export default function TentangPage() {
  return (
    <div className="container mx-auto px-4 py-20 min-h-screen">
      <h1 className="text-4xl font-bold text-primary mb-6">Cerita Kami</h1>
      <p className="text-muted-foreground text-lg mb-12 max-w-3xl">Berawal dari The Bronx, New York, New Icon Gym berekspansi secara global hingga ke Surabaya, membawa kultur latihan keras dan solidaritas komunitas fitnes sejati tanpa kompromi.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
        <div className="relative h-80 rounded-2xl overflow-hidden border border-border">
          <Image src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2000&auto=format&fit=crop" alt="Gym Bronx" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover opacity-80" />
          <div className="absolute bottom-4 left-4 bg-black/80 px-4 py-2 rounded text-primary font-bold">Basis: The Bronx, NY</div>
        </div>
        <div className="relative h-80 rounded-2xl overflow-hidden border border-border">
          <Image src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2000&auto=format&fit=crop" alt="Gym Surabaya" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover opacity-80" />
          <div className="absolute bottom-4 left-4 bg-black/80 px-4 py-2 rounded text-primary font-bold">Basis: Surabaya, ID</div>
        </div>
      </div>
    </div>
  );
}
