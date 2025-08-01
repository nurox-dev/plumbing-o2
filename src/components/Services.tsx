import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Droplets, 
  Wrench, 
  Zap, 
  Shield, 
  Home, 
  Building, 
  Sparkles,
  ArrowRight,
  Phone
} from "lucide-react";

// Import service images
import waterHeaterImage from "@/assets/water-heater-service.jpg";
import sewerDrainImage from "@/assets/sewer-drain-service.jpg";
import leakDetectionImage from "@/assets/leak-detection.jpg";
import leakRepairImage from "@/assets/leak-repair.jpg";
import kitchenBathImage from "@/assets/kitchen-bath.jpg";
import remodelingImage from "@/assets/remodeling.jpg";
import waterPurificationImage from "@/assets/water-purification.jpg";
import commercialImage from "@/assets/commercial-plumbing.jpg";

export default function Services() {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Check local storage for dark mode preference on initial load
    const storedDarkMode = localStorage.getItem('darkMode');
    if (storedDarkMode === 'enabled') {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark'); // Enable dark mode on document
    }

    // Add or remove 'dark' class based on isDarkMode state
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const services = [
    {
      title: "O2 Water Heaters",
      description: "Next-generation water heating systems with oxygen-enhanced efficiency and smart controls.",
      icon: Droplets,
      image: waterHeaterImage,
      badge: "SMART TECH",
      color: "from-blue-500 to-blue-600"
    },
    {
      title: "Drain Solutions",
      description: "Advanced O2 cleaning technology that eliminates blockages without harsh chemicals.",
      icon: Wrench,
      image: sewerDrainImage,
      badge: "ECO-FRIENDLY",
      color: "from-green-500 to-emerald-600"
    },
    {
      title: "Smart Leak Detection",
      description: "AI-powered leak detection with real-time monitoring and instant alerts.",
      icon: Zap,
      image: leakDetectionImage,
      badge: "AI POWERED",
      color: "from-purple-500 to-purple-600"
    },
    {
      title: "Emergency Repairs",
      description: "24/7 rapid response team with mobile O2 technology for instant solutions.",
      icon: Shield,
      image: leakRepairImage,
      badge: "24/7 SERVICE",
      color: "from-red-500 to-red-600"
    },
    {
      title: "Modern Kitchen & Bath",
      description: "Contemporary plumbing installations with smart fixtures and water-saving technology.",
      icon: Home,
      image: kitchenBathImage,
      badge: "MODERN DESIGN",
      color: "from-indigo-500 to-indigo-600"
    },
    {
      title: "Smart Remodeling",
      description: "Complete plumbing transformations with IoT integration and energy efficiency.",
      icon: Sparkles,
      image: remodelingImage,
      badge: "IOT READY",
      color: "from-teal-500 to-teal-600"
    },
    {
      title: "O2 Water Purification",
      description: "Revolutionary oxygen-based water purification systems for pure, healthy water.",
      icon: Droplets,
      image: waterPurificationImage,
      badge: "PURE TECH",
      color: "from-cyan-500 to-cyan-600"
    },
    {
      title: "Commercial O2 Systems",
      description: "Enterprise-grade plumbing solutions with oxygen technology for maximum efficiency.",
      icon: Building,
      image: commercialImage,
      badge: "ENTERPRISE",
      color: "from-orange-500 to-orange-600"
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setVisibleCards(prev => [...new Set([...prev, index])]);
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = document.querySelectorAll('.service-card');
    cards.forEach(card => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="py-24 bg-gradient-to-br from-o2-light to-white relative overflow-hidden dark:bg-gradient-to-br dark:from-o2-dark-secondary dark:to-o2-dark-primary">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-o2-primary/5 rounded-full -translate-x-48 -translate-y-48 blur-3xl dark:bg-o2-primary/10"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-o2-secondary/5 rounded-full translate-x-48 translate-y-48 blur-3xl dark:bg-o2-secondary/10"></div>

      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-20">
          <Badge className="mb-6 bg-gradient-primary text-white border-0 px-6 py-2 text-sm font-semibold rounded-full animate-glow">
            🚀 Advanced O2 Technology
          </Badge>
          <h2 className="text-4xl md:text-6xl font-black text-o2-dark mb-6 animate-slide-up dark:text-white">
            Revolutionary Plumbing
            <span className="block bg-gradient-to-r from-o2-primary to-o2-secondary bg-clip-text text-transparent dark:from-o2-primary dark:to-o2-secondary">
              O2 Solutions
            </span>
          </h2>
          <p className="text-xl text-o2-gray max-w-4xl mx-auto leading-relaxed animate-slide-up dark:text-o2-light" style={{ animationDelay: '0.2s' }}>
            Experience the future of plumbing with our oxygen-enhanced technology. 
            Faster, cleaner, and more efficient solutions for modern homes and businesses.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            const isVisible = visibleCards.includes(index);

            return (
              <Card 
                key={index}
                data-index={index}
                className={`service-card group cursor-pointer border-0 shadow-soft hover:shadow-strong transition-all duration-500 hover:-translate-y-3 bg-white overflow-hidden rounded-3xl dark:bg-o2-dark-card dark:shadow-none dark:border dark:border-o2-border ${
                  isVisible ? 'animate-slide-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  {/* Badge */}
                  <Badge className={`absolute top-4 left-4 bg-gradient-to-r ${service.color} text-white border-0 text-xs font-bold px-3 py-1 rounded-full shadow-medium`}>
                    {service.badge}
                  </Badge>

                  {/* Icon */}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-full shadow-medium group-hover:animate-glow dark:bg-o2-dark-secondary/80">
                    <IconComponent className="h-5 w-5 text-o2-primary group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </div>

                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-o2-dark mb-3 group-hover:text-o2-primary transition-colors duration-300 dark:text-o2-light">
                    {service.title}
                  </h3>
                  <p className="text-o2-gray leading-relaxed mb-4 text-sm dark:text-o2-gray-light">
                    {service.description}
                  </p>

                  <Button 
                    variant="ghost" 
                    className="p-0 h-auto text-o2-primary hover:text-o2-secondary font-semibold group-hover:translate-x-2 transition-all duration-300 dark:text-o2-primary dark:hover:text-o2-secondary"
                  >
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-20">
          <Card className="bg-gradient-primary text-white border-0 shadow-strong rounded-3xl overflow-hidden max-w-4xl mx-auto dark:bg-o2-dark-card dark:shadow-none dark:border dark:border-o2-border">
            <CardContent className="p-12">
              <div className="flex items-center justify-center mb-6">
                <div className="bg-white/20 p-4 rounded-full animate-glow">
                  <Zap className="h-8 w-8" />
                </div>
              </div>
              <h3 className="text-3xl font-bold mb-4 dark:text-white">
                Ready for O2-Powered Plumbing?
              </h3>
              <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto dark:text-o2-gray-light">
                Transform your plumbing experience with our revolutionary oxygen technology. 
                Get instant quotes and emergency service.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg"
                  className="bg-white text-o2-primary hover:bg-gray-100 font-bold px-8 py-4 rounded-2xl shadow-medium hover:shadow-strong transition-all duration-300 hover:scale-105 dark:bg-o2-light dark:text-o2-dark dark:hover:bg-o2-secondary dark:hover:text-o2-light"
                >
                  <Phone className="mr-2 h-5 w-5" />
                  Call (555) O2-PLUMB
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 font-semibold px-8 py-4 rounded-2xl transition-all duration-300 hover:scale-105 dark:border-o2-border dark:text-o2-light dark:hover:bg-o2-dark-secondary"
                >
                  Get Free Quote
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}