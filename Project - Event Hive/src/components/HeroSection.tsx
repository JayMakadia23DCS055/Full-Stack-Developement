import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";

interface HeroSectionProps {
  onExplore: () => void;
}

const HeroSection = ({ onExplore }: HeroSectionProps) => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scale = 1 + scrollY * 0.0005;

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      {/* Background with zoom effect */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-accent/20 via-background to-secondary/30 scroll-zoom"
        style={{ transform: `scale(${scale})` }}
      />

      <div className="container mx-auto px-6 relative z-10 text-center animate-fade-in-up">
        <h1 className="text-6xl md:text-8xl font-light mb-6 text-foreground">
          Event Hive
        </h1>
        <p className="text-2xl md:text-3xl text-muted-foreground mb-12 font-light">
          Unforgettable Events Start Here
        </p>
        <Button
          size="lg"
          onClick={onExplore}
          className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all"
        >
          Explore
          <ArrowDown className="ml-2 w-5 h-5" />
        </Button>
      </div>
    </section>
  );
};

export default HeroSection;
