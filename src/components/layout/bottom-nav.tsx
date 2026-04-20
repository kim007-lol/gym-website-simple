"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Calendar, UserPlus, User } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Beranda", href: "/#beranda", icon: Home },
  { name: "Fasilitas", href: "/#fasilitas", icon: Calendar },
  { name: "Daftar", href: "https://wa.me/6281216115104", icon: UserPlus },
  { name: "Profil Tim", href: "/#tim", icon: User },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 z-50 w-full border-t border-border bg-background/80 backdrop-blur-md md:hidden">
      <div className="flex h-16 items-center justify-around px-4 pb-safe-area">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex h-11 min-w-[44px] flex-col items-center justify-center space-y-1 rounded-md text-xs font-medium transition-colors hover:text-primary",
                isActive ? "text-primary" : "text-muted-foreground"
              )}
              aria-current={isActive ? "page" : undefined}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
