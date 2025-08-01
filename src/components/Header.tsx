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
import { Phone, Menu, Wrench, Home, Building, Users, MessageSquare } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    { name: "Emergency Repairs", icon: Wrench, href: "#services" },
    { name: "Residential", icon: Home, href: "#services" },
    { name: "Commercial", icon: Building, href: "#services" },
  ];

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
      scrolled 
        ? 'bg-white/95 backdrop-blur-lg shadow-lg' 
        : 'bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60'
    }`}>
      <div className="container mx-auto px-4">
        <div className={`flex items-center justify-between transition-all duration-300 ${
          scrolled ? 'h-14' : 'h-16'
        }`}>
          {/* Logo */}
          <div className="flex items-center space-x-2 group cursor-pointer">
            <div className={`flex items-center justify-center bg-blue-600 rounded-lg transition-all duration-300 group-hover:bg-blue-700 group-hover:scale-110 group-hover:rotate-12 ${
              scrolled ? 'w-8 h-8' : 'w-10 h-10'
            }`}>
              <Wrench className={`text-white transition-all duration-300 ${
                scrolled ? 'h-4 w-4' : 'h-6 w-6'
              }`} />
            </div>
            <div>
              <h1 className={`font-bold text-gray-900 transition-all duration-300 group-hover:text-blue-600 ${
                scrolled ? 'text-lg' : 'text-xl'
              }`}>
                NuroX Plumbing
              </h1>
              <p className={`text-gray-500 transition-all duration-300 ${
                scrolled ? 'text-xs' : 'text-xs'
              }`}>
                Professional Service
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <NavigationMenu className="hidden md:flex">
            <NavigationMenuList>
              <NavigationMenuItem>
                <button 
                  onClick={() => handleNavClick('#home')} 
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition-all duration-300 hover:scale-105 relative group"
                >
                  Home
                  <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                </button>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-gray-700 hover:text-blue-600 transition-all duration-300 hover:scale-105">
                  Services
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid w-[400px] gap-3 p-4">
                    {services.map((service) => {
                      const IconComponent = service.icon;
                      return (
                        <button
                          key={service.name}
                          onClick={() => handleNavClick(service.href)}
                          className="flex items-center space-x-3 rounded-lg p-3 hover:bg-gray-50 transition-all duration-300 hover:scale-105 group w-full text-left"
                        >
                          <IconComponent className="h-5 w-5 text-blue-600 group-hover:scale-110 transition-transform duration-300" />
                          <span className="text-sm font-medium group-hover:text-blue-600 transition-colors duration-300">{service.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <button 
                  onClick={() => handleNavClick('#about')} 
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition-all duration-300 hover:scale-105 relative group"
                >
                  About
                  <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                </button>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <button 
                  onClick={() => handleNavClick('#team')} 
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition-all duration-300 hover:scale-105 relative group"
                >
                  Team
                  <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                </button>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <button 
                  onClick={() => handleNavClick('#contact')} 
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition-all duration-300 hover:scale-105 relative group"
                >
                  Contact
                  <span className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full group-hover:left-0"></span>
                </button>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* Contact Info & CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="text-right">
              <p className={`font-semibold text-gray-900 transition-all duration-300 ${
                scrolled ? 'text-sm' : 'text-sm'
              }`}>
                (555) 123-PIPE
              </p>
              <Badge variant="secondary" className="text-xs bg-green-100 text-green-800 animate-pulse">
                24/7 Emergency
              </Badge>
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700 hover:scale-105 transition-all duration-300 hover:shadow-lg">
              <Phone className="mr-2 h-4 w-4 animate-pulse" />
              Call Now
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden hover:scale-110 transition-transform duration-300">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px]">
              <div className="flex flex-col space-y-4 mt-8">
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
                    className="text-lg font-medium text-gray-900 hover:text-blue-600 transition-all duration-300 hover:translate-x-2 text-left animate-in slide-in-from-right-5"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {item.label}
                  </button>
                ))}

                <div className="border-t pt-4 mt-4 animate-in slide-in-from-right-5" style={{ animationDelay: '500ms' }}>
                  <p className="text-lg font-semibold text-gray-900 mb-2">(555) 123-PIPE</p>
                  <Badge variant="secondary" className="mb-4 bg-green-100 text-green-800 animate-pulse">
                    24/7 Emergency Service
                  </Badge>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 hover:scale-105 transition-all duration-300">
                    <Phone className="mr-2 h-4 w-4 animate-pulse" />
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