import { HeroSection } from "@/components/home/HeroSection";
import { HomeSections } from "@/components/home/HomeSections";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <HeroSection />
      <HomeSections />
    </div>
  );
}
