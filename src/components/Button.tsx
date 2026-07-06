import Link from "next/link";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary";
  className?: string;
}

export default function Button({
  children,
  href,
  variant = "primary",
  className = ""
}: ButtonProps) {
  const baseStyles = "inline-flex items-center justify-center px-8 py-4 rounded-btn text-label-md font-bold transition-all duration-300";

  const variants = {
    primary: "bg-primary text-white hover:scale-[1.02] active:scale-[0.98]",
    secondary: "bg-transparent border border-on-surface text-on-surface hover:bg-on-surface hover:text-white"
  };

  const combinedClassName = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedClassName}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClassName}>
      {children}
    </button>
  );
}
