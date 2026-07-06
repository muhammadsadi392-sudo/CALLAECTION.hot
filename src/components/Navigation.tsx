"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { name: "Work", href: "/" },
  { name: "Process", href: "/process" },
  { name: "About", href: "/about" },
];

export default function Navigation() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6">
      <div className="glass w-full max-w-7xl rounded-2xl border border-white/20 px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="font-plus-jakarta text-xl font-extrabold tracking-tighter">
          STUDIO<span className="text-primary">_</span>NEO
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`relative text-label-md font-semibold transition-colors hover:text-primary ${
                (link.href === "/" ? pathname === "/" || pathname.startsWith("/work") : pathname === link.href)
                ? "text-on-surface"
                : "text-on-surface/60"
              }`}
            >
              {link.name}
              {((link.href === "/" ? pathname === "/" || pathname.startsWith("/work") : pathname === link.href)) && (
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
              )}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="flex items-center space-x-4">
          <Link
            href="/contact"
            className="hidden md:block bg-primary text-white px-6 py-2.5 rounded-lg text-label-md font-bold transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Let&apos;s Talk
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-canvas/95 md:hidden flex flex-col items-center justify-center space-y-8">
           {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`relative text-display-lg font-bold transition-colors ${
                (link.href === "/" ? pathname === "/" || pathname.startsWith("/work") : pathname === link.href)
                ? "text-primary"
                : "text-on-surface"
              }`}
            >
              {link.name}
              {(link.href === "/" ? pathname === "/" || pathname.startsWith("/work") : pathname === link.href) && (
                <span className="absolute -left-8 top-1/2 -translate-y-1/2 w-3 h-3 bg-primary rounded-full" />
              )}
            </Link>
          ))}
          <button
            className="absolute top-10 right-10"
            onClick={() => setIsOpen(false)}
          >
             <span className="material-symbols-outlined text-4xl">close</span>
          </button>
        </div>
      )}
    </nav>
  );
}
