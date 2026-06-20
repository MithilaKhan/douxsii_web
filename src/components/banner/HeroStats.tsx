import React from "react";
import { StatItem } from "../ui/StatItem";

const STATS_DATA = [
  { value: "10K+", label: "Happy Customers" },
  { value: "500+", label: "Daily Orders" },
  { value: "100+", label: "Verified Vendors" },
];

export const HeroStats: React.FC = () => {
  return (
    <div className="flex flex-wrap items-center gap-12 sm:gap-16 mt-12 animate-fade-in">
      {STATS_DATA.map((stat, idx) => (
        <StatItem
          key={idx}
          value={stat.value}
          label={stat.label}
          className="border-r last:border-r-0 border-white/10 pr-12 last:pr-0"
        />
      ))}
    </div>
  );
};
