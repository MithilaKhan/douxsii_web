import React from "react";
import Image from "next/image";
import { Button } from "../ui/Button";

// Navigation links config - satisfying the requirement: "repeated thing keep inside array or object"
const NAV_LINKS = [
  { label: "Home", href: "#" },
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const Navbar: React.FC = () => {
  return (
    <header className="w-full max-w-7xl mx-auto flex justify-between items-center z-20 py-5 px-6 sm:px-12">
      {/* Brand logo */}
      <div className="flex items-center gap-3 select-none">
        <div className="relative h-10 w-10 flex items-center justify-center">
          <Image
            src="/logo.png"
            alt="Douxsii Logo"
            width={40}
            height={40}
            priority
            className="object-contain"
          />
        </div>
        <span className="font-extrabold text-2xl tracking-wide text-white font-serif">
          Douxsii
        </span>
      </div>

      {/* Navigation middle links */}
      <nav className="hidden md:flex items-center gap-8 text-[14px] font-medium text-slate-300">
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="hover:text-white transition-colors duration-250 font-sans tracking-wide"
          >
            {link.label}
          </a>
        ))}
      </nav>

      {/* Actions */}
      <div className="flex items-center gap-4">
        <Button variant="outline" className="hidden sm:inline-flex !h-[42px] px-6 py-2">
          Sign In
        </Button>
        <Button variant="primary" className="!h-[42px] px-5 py-2 !text-xs">
          Become a Seller
        </Button>
      </div>
    </header>
  );
};
