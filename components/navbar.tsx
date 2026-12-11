"use client";
// components/navbar.tsx
// Sticky top bar: logo, desktop links, light/dark toggle, and a slide-out
// menu for mobile. Links come from `navigationLinks` in data/index.ts. 

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useTheme } from "@/components/theme-provider";
import { navigationLinks } from "@/data";

export default function Navbar() {
  const pathname = usePathname(); // current URL, used to highlight the active link
  const [isOpen, setIsOpen] = useState(false); // is the mobile menu open?
  const { theme, setTheme } = useTheme();

  // Flip between light and dark.
  // FIX: removed the two console.log debug lines.
  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo + school name (links home) */}
        <Link href="/" className="flex items-center gap-2">
          {/* FIX: was src="assets/logo-no-bg.png" (relative). On a nested URL such
              as /news/ that resolves to /news/assets/... and the logo breaks.
              A leading "/" always points at the site root. */}
          <img
            src="/assets/logo-no-bg.png"
            alt="Music Do-Re-Mi logo"
            className="h-12 w-16"
          />
          <span className="text-2xl font-bold text-foreground">
            Music Do-Re-Mi
          </span>
        </Link>

        {/* Desktop navigation (hidden on small screens) */}
        <nav className="hidden md:flex gap-6">
          {navigationLinks.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                pathname === route.href
                  ? "text-primary"
                  : "text-muted-foreground"
              )}
            >
              {route.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* Light/dark toggle: the sun shows in light mode, the moon in dark */}
          <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle theme"
            className="mr-2"
            onClick={toggleTheme}
          >
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>

          {/* Mobile menu: a side sheet opened by the hamburger button */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="outline" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col gap-4 mt-8">
                {navigationLinks.map((route) => (
                  <Link
                    key={route.href}
                    href={route.href}
                    className={cn(
                      "text-base font-medium transition-colors hover:text-primary",
                      pathname === route.href
                        ? "text-primary"
                        : "text-muted-foreground"
                    )}
                    onClick={() => setIsOpen(false)} // close the menu after choosing a page
                  >
                    {route.label}
                  </Link>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
