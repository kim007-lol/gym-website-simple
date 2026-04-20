import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

const desktopNavItems = [
  { name: "Beranda", href: "/#beranda" },
  { name: "Fasilitas", href: "/#fasilitas" },
  { name: "Kelas", href: "/#program" },
  { name: "Harga", href: "/#harga" },
  { name: "Tim", href: "/#tim" },
  { name: "Testimoni", href: "/#testimoni" },
];

const secondaryNavItems = [
  ...desktopNavItems,
  { name: "Kontak", href: "/#kontak" },
];

export function TopNav() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between mx-auto px-4 md:px-8">
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-xl font-bold tracking-tighter text-primary">NEW ICON GYM</span>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          {desktopNavItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              {item.name}
            </Link>
          ))}
          <a href="https://wa.me/6281216115104?text=Halo,%20saya%20ingin%20mendaftar%20member%20New%20Icon%20Gym" target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-primary h-8 px-4 font-bold text-black hover:bg-primary/80 transition-colors">Daftar Sekarang</a>
        </nav>

        {/* Mobile Hamburger Menu dihilangkan karena menggunakan BottomNav */}
      </div>
    </header>
  );
}
