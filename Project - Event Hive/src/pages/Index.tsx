import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  const navigate = useNavigate();

  const scrollToServices = () => {
    const element = document.getElementById("services");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection onExplore={scrollToServices} />
      <AboutSection />
      <ServicesSection />
      <ContactSection />

      {/* Footer CTA */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-light mb-6">Ready to Create Your Event?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join Event Hive and start planning unforgettable moments
          </p>
          <Button
            onClick={() => navigate("/auth")}
            size="lg"
            className="bg-primary hover:bg-primary/90 rounded-full px-8 py-6 text-lg"
          >
            Get Started
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Index;
