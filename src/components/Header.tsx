
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { 
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Phone, Menu, Droplets, Home, Building, Users, MessageSquare, Wrench, Zap } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    { name: "Emergency Repairs", icon: Zap, href: "#services" },
    { name: "Residential", icon: Home, href: "#services" },
    { name: "Commercial", icon: Building, href: "#services" },
    { name: "Water Systems", icon: Droplets, href: "#services" },
  ];

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`fixed top-0 z-50 w-full transition-all duration-500 ${
      scrolled 
        ? 'bg-white/95 backdrop-blur-lg shadow-medium border-b border-o2-primary/10' 
        : 'bg-white/80 backdrop-blur-sm'
    }`}>
      <div className="container mx-auto px-4">
        <div className={`flex items-center justify-between transition-all duration-500 ${
          scrolled ? 'h-16' : 'h-20'
        }`}>
          {/* Logo */}
          <div 
            className="flex items-center space-x-3 group cursor-pointer"
            onClick={() => handleNavClick('#home')}
          >
            <img 
              src={`${import.meta.env.BASE_URL}plumbing-o2-logo.svg`} 
              alt="Plumbing O2 Logo" 
              className={`transition-all duration-500 group-hover:scale-105 animate-glow ${
                scrolled ? 'h-12 w-auto' : 'h-16 w-auto'
              }`} 
            />
          </div>

          {/* Desktop Navigation */}
          <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList className="space-x-2">
              <NavigationMenuItem>
                <button 
                  onClick={() => handleNavClick('#home')} 
                  className="px-4 py-2 text-sm font-semibold text-o2-dark hover:text-o2-primary transition-all duration-300 hover:scale-105 relative group rounded-lg hover:bg-o2-light"
                >
                  Home
                  <span className="absolute bottom-1 left-1/2 w-0 h-0.5 bg-gradient-primary transition-all duration-300 group-hover:w-8 group-hover:left-1/2 group-hover:-translate-x-1/2 rounded-full"></span>
                </button>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-o2-dark hover:text-o2-primary transition-all duration-300 hover:scale-105 font-semibold">
                  Services
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid w-[450px] gap-2 p-4">
                    {services.map((service) => {
                      const IconComponent = service.icon;
                      return (
                        <button
                          key={service.name}
                          onClick={() => handleNavClick(service.href)}
                          className="flex items-center space-x-3 rounded-xl p-4 hover:bg-gradient-accent transition-all duration-300 hover:scale-105 group w-full text-left shadow-soft hover:shadow-medium"
                        >
                          <div className="bg-gradient-primary p-2 rounded-lg group-hover:animate-glow">
                            <IconComponent className="h-5 w-5 text-white group-hover:scale-110 transition-transform duration-300" />
                          </div>
                          <span className="text-sm font-semibold group-hover:text-o2-primary transition-colors duration-300">{service.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              {['About', 'Team', 'Contact'].map((item) => (
                <NavigationMenuItem key={item}>
                  <button 
                    onClick={() => handleNavClick(`#${item.toLowerCase()}`)} 
                    className="px-4 py-2 text-sm font-semibold text-o2-dark hover:text-o2-primary transition-all duration-300 hover:scale-105 relative group rounded-lg hover:bg-o2-light"
                  >
                    {item}
                    <span className="absolute bottom-1 left-1/2 w-0 h-0.5 bg-gradient-primary transition-all duration-300 group-hover:w-8 group-hover:left-1/2 group-hover:-translate-x-1/2 rounded-full"></span>
                  </button>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          {/* Contact Info & CTA */}
          <div className="hidden lg:flex items-center space-x-6">
            <div className="text-right">
              <p className="font-bold text-o2-dark text-lg">
                (555) O2-PLUMB
              </p>
              <Badge className="text-xs bg-gradient-primary text-white border-0 animate-glow">
                24/7 Emergency
              </Badge>
            </div>
            <Button className="bg-gradient-primary hover:bg-o2-secondary text-white font-semibold px-6 py-3 rounded-xl shadow-medium hover:shadow-strong transition-all duration-300 hover:scale-105 animate-glow">
              <Phone className="mr-2 h-4 w-4" />
              Call Now
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden hover:scale-110 transition-transform duration-300 rounded-xl hover:bg-o2-light">
                <Menu className="h-6 w-6 text-o2-dark" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[350px] bg-white">
              <div className="flex flex-col space-y-6 mt-8">
                <div className="text-center pb-4 border-b border-o2-primary/20">
                  <img 
                    src={`${import.meta.env.BASE_URL}plumbing-o2-logo.svg`} 
                    alt="Plumbing O2 Logo" 
                    className="h-16 w-auto mx-auto mb-2" 
                  />
                </div>
                
                {[
                  { label: 'Home', href: '#home' },
                  { label: 'Services', href: '#services' },
                  { label: 'About', href: '#about' },
                  { label: 'Team', href: '#team' },
                  { label: 'Contact', href: '#contact' }
                ].map((item, index) => (
                  <button
                    key={item.label}
                    onClick={() => handleNavClick(item.href)}
                    className="text-lg font-semibold text-o2-dark hover:text-o2-primary transition-all duration-300 hover:translate-x-2 text-left p-3 rounded-xl hover:bg-gradient-accent animate-slide-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {item.label}
                  </button>
                ))}

                <div className="border-t border-o2-primary/20 pt-6 mt-6 animate-slide-up" style={{ animationDelay: '500ms' }}>
                  <p className="text-xl font-bold text-o2-dark mb-2">(555) O2-PLUMB</p>
                  <Badge className="mb-4 bg-gradient-primary text-white border-0 animate-glow">
                    24/7 Emergency Service
                  </Badge>
                  <Button className="w-full bg-gradient-primary hover:bg-o2-secondary text-white font-semibold py-3 rounded-xl shadow-medium hover:shadow-strong transition-all duration-300 hover:scale-105">
                    <Phone className="mr-2 h-4 w-4" />
                    Call Now
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
