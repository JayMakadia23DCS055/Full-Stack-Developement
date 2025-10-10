import { useEffect, useRef, useState } from "react";
import { CheckCircle, CalendarCheck, Bell, Lock } from "lucide-react";

const ServicesSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      icon: CheckCircle,
      title: "Create Public & Private Events",
      description: "Host open events or invite-only gatherings with full control",
    },
    {
      icon: CalendarCheck,
      title: "RSVP Management",
      description: "Track responses with Yes, No, or Maybe options",
    },
    {
      icon: Bell,
      title: "Event Reminders",
      description: "Automatic reminders ensure no one misses your event",
    },
    {
      icon: Lock,
      title: "Secure & Private",
      description: "Your data is protected with enterprise-grade security",
    },
  ];

  return (
    <section
      id="services"
      ref={sectionRef}
      className="min-h-screen flex items-center py-20 bg-secondary/20"
    >
      <div className="container mx-auto px-6">
        <div className={isVisible ? "animate-fade-in-up" : "opacity-0"}>
          <h2 className="text-5xl font-light mb-4 text-center text-foreground">Services</h2>
          <p className="text-xl text-center text-muted-foreground mb-16">
            Everything you need for perfect event management
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="bg-card p-8 rounded-xl shadow-md hover:shadow-xl transition-all hover:-translate-y-1"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <Icon className="w-14 h-14 text-accent mb-4" />
                  <h3 className="text-xl font-medium mb-3">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
