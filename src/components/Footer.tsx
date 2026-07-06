import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full max-w-7xl mx-auto px-6 py-12 border-t border-divider flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
      <div className="flex flex-col items-center md:items-start space-y-2">
        <Link href="/" className="font-plus-jakarta text-lg font-extrabold tracking-tighter">
          STUDIO<span className="text-primary">_</span>NEO
        </Link>
        <p className="text-label-sm text-on-surface/40 font-medium">
          © 2026 STUDIO_NEO. ALL RIGHTS RESERVED.
        </p>
      </div>

      <div className="flex items-center space-x-8">
        <Link href="#" className="text-label-sm font-semibold hover:text-primary transition-colors">TWITTER</Link>
        <Link href="#" className="text-label-sm font-semibold hover:text-primary transition-colors">DRIBBBLE</Link>
        <Link href="#" className="text-label-sm font-semibold hover:text-primary transition-colors">LINKEDIN</Link>
        <Link href="#" className="text-label-sm font-semibold hover:text-primary transition-colors">LEGAL</Link>
      </div>
    </footer>
  );
}
