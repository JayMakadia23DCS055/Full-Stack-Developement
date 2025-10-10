import { useState } from "react";
import { Menu, X, Hexagon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavigationProps {
  onNavigate?: (section: string) => void;
}

const Navigation = ({ onNavigate }: NavigationProps) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMenuOpen(false);
    onNavigate?.(sectionId);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-sm shadow-sm">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollToSection("hero")}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <Hexagon className="w-6 h-6 text-accent fill-accent/20" />
            <span className="text-sm font-medium text-foreground">Event Hive</span>
          </button>

          {/* Site Name */}
          <div className="absolute left-1/2 transform -translate-x-1/2">
            <h1 className="text-xl font-semibold text-foreground">Event Hive</h1>
          </div>

          {/* Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMenuOpen(!menuOpen)}
            className="hover:bg-accent/10"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </nav>

      {/* Menu Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-card/98 backdrop-blur-md pt-20 menu-overlay">
          <div className="container mx-auto px-6 py-12">
            <nav className="flex flex-col items-center gap-8">
              <button
                onClick={() => scrollToSection("hero")}
                className="text-3xl font-light text-foreground hover:text-accent transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-3xl font-light text-foreground hover:text-accent transition-colors"
              >
                About Us
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="text-3xl font-light text-foreground hover:text-accent transition-colors"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-3xl font-light text-foreground hover:text-accent transition-colors"
              >
                Contact Us
              </button>
            </nav>
          </div>
        </div>
      )}
    </>
  );
};

export default Navigation;
