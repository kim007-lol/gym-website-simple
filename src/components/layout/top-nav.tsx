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
} from "@/components/ui/sheet";

const desktopNavItems = [
  { name: "Beranda", href: "/" },
  { name: "Jadwal Kelas", href: "/jadwal" },
  { name: "Pelatih", href: "/pelatih" },
  { name: "Tentang Kami", href: "/tentang" },
];

const secondaryNavItems = [
  ...desktopNavItems,
  { name: "Harga Paket", href: "/harga" },
  { name: "Kebijakan Privasi", href: "/privasi" },
  { name: "Syarat & Ketentuan", href: "/syarat" },
  { name: "FAQ", href: "/faq" },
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
          <Button className="font-bold text-primary-foreground">Gabung Sekarang</Button>
        </nav>

        {/* Mobile Hamburger Menu */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger className="inline-flex h-10 w-10 items-center justify-center rounded-md hover:text-primary transition-colors">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle Menu</span>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] bg-background border-border sm:w-[400px]">
              <SheetHeader>
                <SheetTitle className="text-left text-primary font-bold">Menu Navigasi</SheetTitle>
                <SheetDescription className="text-left">
                  Jelajahi ekosistem kebugaran New Icon Gym.
                </SheetDescription>
              </SheetHeader>
              <div className="flex flex-col space-y-4 mt-8">
                {secondaryNavItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-lg font-medium text-foreground transition-colors hover:text-primary block py-2 border-b border-border"
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="pt-4">
                  <Button className="w-full font-bold text-primary-foreground">Gabung Sekarang</Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
