import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useRef } from "react";
import { 
  Wrench, 
  Droplets, 
  Zap, 
  Home, 
  Building, 
  ShieldCheck,
  Phone,
  ArrowRight
} from "lucide-react";

// Import service images
import leakRepairImage from "@/assets/leak-repair.jpg";
import waterHeaterImage from "@/assets/water-heater-service.jpg";
import sewerDrainImage from "@/assets/sewer-drain-service.jpg";
import kitchenBathImage from "@/assets/kitchen-bath.jpg";
import commercialImage from "@/assets/commercial-plumbing.jpg";
import waterPurificationImage from "@/assets/water-purification.jpg";
import leakDetectionImage from "@/assets/leak-detection.jpg";
import remodelingImage from "@/assets/remodeling.jpg";

const services = [
  {
    id: 1,
    title: "Emergency Leak Repair",
    description: "Fast response to stop water damage in its tracks. Available 24/7 for urgent repairs.",
    price: "Starting at $89",
    image: leakRepairImage,
    icon: Droplets,
    features: ["24/7 Emergency Service", "Licensed Technicians", "Same-Day Repairs"],
    badge: "Emergency"
  },
  {
    id: 2,
    title: "Water Heater Service",
    description: "Installation, repair, and maintenance of traditional and tankless water heaters.",
    price: "Starting at $150",
    image: waterHeaterImage,
    icon: Zap,
    features: ["Tank & Tankless", "Energy Efficient", "Warranty Included"],
    badge: "Popular"
  },
  {
    id: 3,
    title: "Sewer & Drain Cleaning",
    description: "Professional drain cleaning and sewer line services using advanced equipment.",
    price: "Starting at $120",
    image: sewerDrainImage,
    icon: Wrench,
    features: ["Camera Inspection", "Hydro Jetting", "Root Removal"],
    badge: null
  },
  {
    id: 4,
    title: "Kitchen & Bath Plumbing",
    description: "Complete plumbing solutions for kitchen and bathroom renovations.",
    price: "Custom Quote",
    image: kitchenBathImage,
    icon: Home,
    features: ["Custom Design", "Quality Fixtures", "Professional Install"],
    badge: null
  },
  {
    id: 5,
    title: "Commercial Plumbing",
    description: "Comprehensive plumbing services for businesses and commercial properties.",
    price: "Custom Quote",
    image: commercialImage,
    icon: Building,
    features: ["Code Compliance", "Preventive Maintenance", "Emergency Service"],
    badge: "Commercial"
  },
  {
    id: 6,
    title: "Water Purification",
    description: "Clean, safe drinking water with our advanced filtration systems.",
    price: "Starting at $200",
    image: waterPurificationImage,
    icon: ShieldCheck,
    features: ["Water Testing", "Multiple Options", "Installation Included"],
    badge: null
  },
  {
    id: 7,
    title: "Leak Detection",
    description: "Advanced technology to locate hidden leaks without damage to your property.",
    price: "Starting at $95",
    image: leakDetectionImage,
    icon: Droplets,
    features: ["Non-Invasive", "Electronic Detection", "Accurate Results"],
    badge: "Advanced"
  },
  {
    id: 8,
    title: "Bathroom Remodeling",
    description: "Complete bathroom renovation with modern fixtures and professional installation.",
    price: "Custom Quote",
    image: remodelingImage,
    icon: Home,
    features: ["Complete Renovation", "Modern Fixtures", "Project Management"],
    badge: "Premium"
  }
];

export default function Services() {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setVisibleCards(prev => [...prev, index]);
          }
        });
      },
      { threshold: 0.1 }
    );

    cardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="py-20 bg-plumbing-dark">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4 animate-in slide-in-from-bottom-8 duration-1000">
            Our Professional Services
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto animate-in fade-in-0 duration-1000 delay-300">
            From emergency repairs to complete installations, we provide comprehensive 
            plumbing solutions for homes and businesses.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            const isVisible = visibleCards.includes(index);

            return (
              <Card 
                key={service.id} 
                ref={el => cardRefs.current[index] = el}
                data-index={index}
                className={`group hover:shadow-2xl transition-all duration-500 overflow-hidden cursor-pointer hover:-translate-y-2 border-0 hover:border-blue-200 ${
                  isVisible ? 'animate-in slide-in-from-bottom-8 duration-700' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Service Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent group-hover:from-black/70 transition-all duration-300"></div>

                  {/* Badge */}
                  {service.badge && (
                    <Badge className="absolute top-4 left-4 bg-blue-600 text-white hover:bg-blue-700 transition-colors duration-300 animate-pulse">
                      {service.badge}
                    </Badge>
                  )}

                  {/* Icon */}
                  <div className="absolute top-4 right-4 bg-white/90 p-2 rounded-full group-hover:bg-white group-hover:scale-110 transition-all duration-300">
                    <IconComponent className="h-6 w-6 text-blue-600 group-hover:text-blue-700" />
                  </div>

                  {/* Price */}
                  <div className="absolute bottom-4 left-4">
                    <Badge variant="secondary" className="bg-white/90 text-gray-900 font-semibold group-hover:bg-white group-hover:scale-105 transition-all duration-300">
                      {service.price}
                    </Badge>
                  </div>
                </div>

                <CardHeader className="pb-3">
                  <CardTitle className="text-xl group-hover:text-blue-600 transition-colors duration-300">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                    {service.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="pt-0">
                  {/* Features */}
                  <ul className="space-y-2 mb-4">
                    {service.features.map((feature, featureIndex) => (
                      <li 
                        key={featureIndex} 
                        className="flex items-center text-sm text-gray-600 group-hover:text-gray-700 transition-colors duration-300"
                        style={{ animationDelay: `${(index * 100) + (featureIndex * 50)}ms` }}
                      >
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-3 group-hover:bg-blue-700 group-hover:scale-125 transition-all duration-300"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Action Buttons */}
                  <div className="flex flex-col gap-2">
                    <Button className="w-full bg-blue-600 hover:bg-blue-700 group/btn hover:scale-105 transition-all duration-300 hover:shadow-lg">
                      Get Quote
                      <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform duration-200" />
                    </Button>
                    <Button variant="outline" size="sm" className="w-full hover:bg-blue-50 hover:border-blue-300 hover:scale-105 transition-all duration-300">
                      <Phone className="mr-2 h-4 w-4" />
                      Call Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <Card className="max-w-2xl mx-auto bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 transition-all duration-500 hover:scale-105 hover:shadow-2xl animate-in slide-in-from-bottom-8 duration-1000 delay-500">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">Need Emergency Service?</h3>
              <p className="text-blue-100 mb-6">
                Our experienced plumbers are standing by 24/7 to help with any plumbing emergency.
              </p>
              <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100 hover:scale-105 transition-all duration-300 hover:shadow-lg">
                <Phone className="mr-2 h-5 w-5 animate-pulse" />
                Call (555) 123-PIPE
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}