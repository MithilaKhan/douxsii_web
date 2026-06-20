import React from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "../ui/Button";
import { HeroStats } from "./HeroStats";
import { HeroImage } from "./HeroImage";

export const Banner: React.FC = () => {
  return (
    <section className="w-full max-w-7xl mx-auto min-h-[calc(100vh-300px)] grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center pt-16 px-6 sm:px-12 z-10 relative">
      {/* Soft warm light red glowing backgrounds */}
      <div className="absolute top-[15%] left-[5%] w-[45%] h-[45%] rounded-full bg-[#ff3b5c]/12 blur-[130px] pointer-events-none -z-10" />
      <div className="absolute bottom-[10%] right-[10%] w-[40%] h-[40%] rounded-full bg-[#ff4a68]/8 blur-[120px] pointer-events-none -z-10" />

      {/* Left Content Column */}
      <div className="lg:col-span-7 flex flex-col items-start text-left">
        {/* Luxury pill badge */}
        <span className="inline-flex px-4 py-1.5 rounded-full border border-[#63000E]/40 bg-[#46000B]/25 text-red-400 text-xs font-bold uppercase tracking-wider mb-6">
          Luxury Marketplace
        </span>

        {/* Serif premium typography header */}
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6 text-white leading-[1.1] font-serif">
          Grow Your Business <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-red-400 via-rose-500 to-amber-500">
            with Douxsii
          </span>
        </h1>

        {/* Body content */}
        <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed max-w-lg mb-8">
          Join the luxury flower & gifting marketplace and reach thousands of customers.
          Sell flowers, perfumes, chocolates, and premium gifts to an audience that loves luxury.
        </p>

        {/* Figma styled button */}
        <Button variant="primary" className="group">
          Become a Vendor{" "}
          <ArrowRight
            size={16}
            className="group-hover:translate-x-1 transition-transform duration-250"
          />
        </Button>

        {/* Separated stats config module */}
        <HeroStats />
      </div>

      {/* Right Graphics Column */}
      <div className="lg:col-span-5 flex justify-center lg:justify-end">
        <HeroImage />
      </div>
    </section>
  );
};
export default Banner;
