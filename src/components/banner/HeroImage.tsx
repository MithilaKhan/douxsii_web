import React from "react";
import Image from "next/image";
import { ShoppingBag, TrendingUp, Users, Megaphone } from "lucide-react";
import { GlassCard } from "../ui/GlassCard";

// Overlay configuration array
const OVERLAYS = [
  {
    icon: <ShoppingBag size={16} />,
    title: "New Order",
    value: "+24 Today",
    description: "Fresh orchid bouquet",
    position: "top-[10%] left-[-15%] md:left-[-10%]",
  },
  {
    icon: <TrendingUp size={16} />,
    title: "Revenue",
    value: "AED 18,450",
    description: "this month",
    position: "top-[15%] right-[-15%] md:right-[-10%]",
  },
  {
    icon: <Users size={16} />,
    title: "Vendor Growth",
    value: "127 Active",
    description: "New sellers this week: 14",
    position: "bottom-[10%] left-[-15%] md:left-[-10%]",
  },
  {
    icon: <Megaphone size={16} />,
    title: "Sponsored Ads",
    value: "3.2x ROAS",
    description: "Active campaigns: 48",
    position: "bottom-[12%] right-[-15%] md:right-[-10%]",
  },
];

export const HeroImage: React.FC = () => {
  return (
    <div className="relative w-full max-w-[584px] aspect-square flex items-center justify-center select-none z-10 ">
      {/* Rose Bouquet Image container */}
      <div className="relative w-[584px] h-[480px] rounded-[40px] overflow-hidden border-[0.5px] border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
        {/* Image */}
        <Image
          src="/banner.png"
          alt="Luxury flowers"
          fill
          priority
          className="object-cover hover:scale-105 transition-transform duration-[1500ms]"
        />


      </div>

      {/* Glassmorphic Overlay Stats Cards */}
      {OVERLAYS.map((card, idx) => (
        <GlassCard
          key={idx}
          icon={card.icon}
          title={card.title}
          value={card.value}
          description={card.description}
          className={`absolute ${card.position} animate-fade-in`}
        />
      ))}
    </div>
  );
};
