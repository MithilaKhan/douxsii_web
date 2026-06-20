import React from "react";

export type StatColorTheme = "red" | "purple" | "pink" | "amber";

interface StatCardProps {
  icon: React.ReactNode;
  value: string;
  label: string;
  colorTheme?: StatColorTheme;
  className?: string;
}

const STAT_THEMES = {
  red: {
    border: "border-t-red-500/80",
    text: "text-red-400",
    shadow: "hover:shadow-[0_10px_30px_-5px_rgba(239,83,80,0.15)]",
  },
  purple: {
    border: "border-t-purple-500/80",
    text: "text-purple-400",
    shadow: "hover:shadow-[0_10px_30px_-5px_rgba(171,71,188,0.15)]",
  },
  pink: {
    border: "border-t-pink-500/80",
    text: "text-pink-400",
    shadow: "hover:shadow-[0_10px_30px_-5px_rgba(236,72,153,0.15)]",
  },
  amber: {
    border: "border-t-amber-500/80",
    text: "text-amber-400",
    shadow: "hover:shadow-[0_10px_30px_-5px_rgba(255,167,38,0.15)]",
  },
};

export const StatCard: React.FC<StatCardProps> = ({
  icon,
  value,
  label,
  colorTheme = "red",
  className = "",
}) => {
  const theme = STAT_THEMES[colorTheme];

  return (
    <div
      className={`flex flex-col items-center text-center p-8 rounded-3xl bg-[#180906]/80 border border-white/5 ${theme.border} backdrop-blur-md transition-all duration-300 ${theme.shadow} hover:bg-[#180906]/90 w-full ${className}`}
    >
      {/* Icon container */}
      <div className={`text-2xl ${theme.text} mb-4 flex items-center justify-center`}>
        {icon}
      </div>

      {/* Large stat metric */}
      <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
        {value}
      </h3>

      {/* Label descriptor */}
      <p className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase mt-2 font-sans">
        {label}
      </p>
    </div>
  );
};
export default StatCard;
