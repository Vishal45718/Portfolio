import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface LiveProjectButtonProps {
  href: string;
  label?: string;
  className?: string;
}

export const LiveProjectButton: React.FC<LiveProjectButtonProps> = ({
  href,
  label = 'Repo',
  className = '',
}) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center justify-center gap-1.5 rounded-md border border-[#D7E2EA]/25 bg-[#0C0C0C]/80 px-3 py-1.5 text-[11px] sm:text-xs font-mono font-medium uppercase tracking-wider text-[#D7E2EA] whitespace-nowrap transition-colors duration-200 hover:border-[#FF5A1F] hover:text-[#FF5A1F] ${className}`}
    >
      <span>{label}</span>
      <ArrowUpRight
        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
        aria-hidden="true"
      />
    </a>
  );
};
