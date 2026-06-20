
import { Navbar } from "../components/navbar/Navbar";
import { Banner } from "../components/banner/Banner";
import { FeaturesSection } from "../components/features/FeaturesSection";
import { StatsSection } from "../components/stats/StatsSection";
import { GradientDivider } from "../components/ui/GradientDivider";

export default function Home() {
  return (
    <div className=" w-full h-full  flex flex-col items-center justify-between font-sans  relative  scroll-smooth">
      {/* Header and navigation */}
      <Navbar />

      {/* Content layout: components separated by exactly 100px gap */}
      <main className="flex-1 w-full flex flex-col items-center justify-center z-10 gap-[100px]">
        <Banner />
        <FeaturesSection />
        <GradientDivider />
        <StatsSection />
      </main>
    </div>
  );
}
