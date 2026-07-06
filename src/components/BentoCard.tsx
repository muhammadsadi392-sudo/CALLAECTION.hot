import { ReactNode } from "react";

interface BentoCardProps {
  children: ReactNode;
  className?: string;
}

export default function BentoCard({ children, className = "" }: BentoCardProps) {
  return (
    <div className={`bg-surface bento-border rounded-bento p-8 relative overflow-hidden flex flex-col ${className}`}>
      {children}
    </div>
  );
}
