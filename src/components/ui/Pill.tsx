import React from "react";

interface PillProps {
  children: React.ReactNode;
  className?: string;
}

export const Pill: React.FC<PillProps> = ({ children, className = "" }) => {
  return (
    <span
      className={`inline-flex px-4 py-1.5 rounded-full border border-[#63000E]/40 bg-[#46000B]/25 text-[#ff4a68] text-[11px] font-bold uppercase tracking-widest mb-6 shadow-[0_0_15px_rgba(70,0,11,0.15)] animate-fade-in ${className}`}
    >
      {children}
    </span>
  );
};
