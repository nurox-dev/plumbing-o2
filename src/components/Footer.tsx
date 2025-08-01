
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, Droplets, Zap } from "lucide-react";

const Footer = () => {
  const services = [
    "O2 Water Heater Systems",
    "Smart Drain Solutions", 
    "AI Leak Detection",
    "Emergency O2 Repairs",
    "Modern Kitchen & Bath",
    "Smart Remodeling",
    "O2 Water Purification",
    "Commercial O2 Systems"
  ];

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "O2 Services", href: "#services" },
    { name: "Our Team", href: "#team" },
    { name: "Contact Us", href: "#contact" },
    { name: "Technology", href: "#services" },
    { name: "Emergency Service", href: "#contact" },
    { name: "Get Quote", href: "#contact" }
  ];

  return (
    <footer className="bg-gradient-to-br from-o2-dark via-slate-900 to-o2-dark text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-o2-primary/10 rounded-full -translate-x-48 -translate-y-48 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-o2-secondary/10 rounded-full translate-x-48 translate-y-48 blur-3xl"></div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-8">
            <div>
              <img 
                src={`${import.meta.env.BASE_URL}plumbing-o2-logo.svg`} 
                alt="Plumbing O2 Logo" 
                className="h-16 w-auto mb-6 animate-glow" 
              />
              <p className="text-gray-300 leading-relaxed text-lg">
                Revolutionizing plumbing with advanced O2 technology. 
                Over 25 years of innovation delivering modern, efficient, 
                and eco-friendly plumbing solutions.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4 group hover:translate-x-2 transition-transform duration-300">
                <div className="bg-gradient-primary p-2 rounded-lg group-hover:animate-glow">
                  <Phone className="h-5 w-5 text-white" />
                </div>
                <div>
                  <span className="font-bold text-lg">(555) O2-PLUMB</span>
                  <Badge className="ml-2 bg-green-500 text-white text-xs">24/7</Badge>
                </div>
              </div>
              
              <div className="flex items-center gap-4 group hover:translate-x-2 transition-transform duration-300">
                <div className="bg-gradient-primary p-2 rounded-lg group-hover:animate-glow">
                  <Mail className="h-5 w-5 text-white" />
                </div>
                <span className="text-gray-300">info@plumbingo2.com</span>
              </div>
              
              <div className="flex items-center gap-4 group hover:translate-x-2 transition-transform duration-300">
                <div className="bg-gradient-primary p-2 rounded-lg group-hover:animate-glow">
                  <MapPin className="h-5 w-5 text-white" />
                </div>
                <span className="text-gray-300">Serving Metro Area & Beyond</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <Droplets className="h-6 w-6 text-o2-accent" />
              O2 Services
            </h3>
            <div className="space-y-3">
              {services.map((service, index) => (
                <a 
                  key={index}
                  href="#services"
                  className="block text-gray-300 hover:text-o2-accent transition-all duration-300 hover:translate-x-2 hover:font-semibold"
                >
                  {service}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <Zap className="h-6 w-6 text-o2-accent" />
              Quick Links
            </h3>
            <div className="space-y-3">
              {quickLinks.map((link, index) => (
                <a 
                  key={index}
                  href={link.href} 
                  className="block text-gray-300 hover:text-o2-accent transition-all duration-300 hover:translate-x-2 hover:font-semibold"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Newsletter & Social */}
          <div>
            <h3 className="text-2xl font-bold mb-8">Stay Connected</h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Get the latest O2 technology updates, maintenance tips, 
              and exclusive offers delivered to your inbox.
            </p>
            
            <div className="space-y-4 mb-8">
              <Input 
                type="email"
                placeholder="Your email address"
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 rounded-xl h-12 focus:border-o2-accent focus:ring-o2-accent"
              />
              <Button className="w-full bg-gradient-primary hover:bg-o2-secondary text-white font-semibold py-3 rounded-xl shadow-medium hover:shadow-strong transition-all duration-300 hover:scale-105 animate-glow">
                Subscribe to O2 Updates
              </Button>
            </div>

            {/* Social Links */}
            <div>
              <p className="text-sm text-gray-300 mb-4 font-semibold">Follow Our Journey</p>
              <div className="flex gap-3">
                {[Facebook, Twitter, Instagram, Linkedin].map((Icon, index) => (
                  <a 
                    key={index}
                    href="#"
                    className="bg-white/10 p-3 rounded-xl hover:bg-gradient-primary transition-all duration-300 hover:scale-110 group shadow-soft hover:shadow-medium"
                  >
                    <Icon className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 relative z-10">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-sm text-gray-300 flex items-center gap-2">
              <Droplets className="h-4 w-4 text-o2-accent" />
              © 2025 Plumbing O2 Solutions. All rights reserved.
            </div>
            
            <div className="flex gap-8 text-sm text-gray-300">
              {[
                "Privacy Policy",
                "Terms of Service", 
                "O2 Technology",
                "Licensing"
              ].map((link, index) => (
                <a 
                  key={index}
                  href="#" 
                  className="hover:text-o2-accent transition-colors duration-300 hover:font-semibold"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
          
          <div className="text-center mt-6 pt-6 border-t border-white/10">
            <Badge className="bg-gradient-primary text-white border-0 px-4 py-2 rounded-full animate-glow">
              Powered by Advanced O2 Technology
            </Badge>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
