import { useEffect, useRef, useState } from "react";
import { Calendar, Users, Mail } from "lucide-react";

const AboutSection = () => {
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

  return (
    <section
      id="about"
      ref={sectionRef}
      className="min-h-screen flex items-center py-20 relative overflow-hidden"
    >
      <div className="container mx-auto px-6">
        <div className={`grid md:grid-cols-2 gap-12 items-center ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <div>
            <h2 className="text-5xl font-light mb-6 text-foreground">About Us</h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Event Hive is your all-in-one platform for creating, managing, and attending
              unforgettable events. Whether you're planning an intimate gathering or a large
              celebration, we make it seamless and enjoyable.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our mission is to connect people through meaningful experiences, making event
              planning effortless and attendance tracking simple.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6">
            <div className="bg-card p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <Calendar className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-xl font-medium mb-2">Smart Planning</h3>
              <p className="text-muted-foreground">
                Organize events with ease using our intuitive platform
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <Users className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-xl font-medium mb-2">RSVP Tracking</h3>
              <p className="text-muted-foreground">
                Keep track of attendees and manage responses effortlessly
              </p>
            </div>
            <div className="bg-card p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <Mail className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-xl font-medium mb-2">Email Invitations</h3>
              <p className="text-muted-foreground">
                Send beautiful invitations directly to your guests
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
