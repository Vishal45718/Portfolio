import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface ContactButtonProps {
  label?: string;
  href?: string;
  className?: string;
}

export const ContactButton: React.FC<ContactButtonProps> = ({
  label = 'LinkedIn / Connect',
  href = 'https://www.linkedin.com/in/vishal-v-ab8a2131b/',
  className = '',
}) => {
  const isExternal = href.startsWith('http');

  return (
    <a
      href={href}
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`group relative inline-flex items-center justify-center gap-2.5 border border-[#FF5A1F] bg-[#101013] px-5 py-2.5 sm:px-7 sm:py-3 text-xs sm:text-sm font-mono font-semibold uppercase tracking-widest text-[#D7E2EA] whitespace-nowrap transition-colors duration-200 hover:bg-[#FF5A1F] hover:text-[#0C0C0C] ${className}`}
      style={{
        clipPath:
          'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)',
      }}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 bg-[#FF5A1F] transition-colors duration-200 group-hover:bg-[#0C0C0C]"
      />
      <span>{label}</span>
      <ArrowUpRight
        className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </a>
  );
};
