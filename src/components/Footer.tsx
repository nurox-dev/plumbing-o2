
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin,
  Shield,
  Award,
  Star
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" }
  ];

  const quickLinks = [
    { label: "Emergency Service", href: "#emergency" },
    { label: "Residential Plumbing", href: "#residential" },
    { label: "Commercial Plumbing", href: "#commercial" },
    { label: "Water Heater Service", href: "#water-heater" },
    { label: "Leak Detection", href: "#leak-detection" },
    { label: "Drain Cleaning", href: "#drain-cleaning" }
  ];

  const serviceAreas = [
    "Downtown District",
    "North Metro",
    "South Valley",
    "East Side",
    "West Hills",
    "Suburban Areas"
  ];

  return (
    <footer className="bg-gradient-to-b from-o2-darker to-black relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-o2-primary/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-o2-secondary/5 rounded-full blur-3xl"></div>

      <div className="relative z-10">
        
        {/* Emergency Banner */}
        <div className="bg-gradient-primary py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between text-center md:text-left">
              <div className="flex items-center space-x-4 mb-4 md:mb-0">
                <div className="glass p-3 rounded-full">
                  <Phone className="h-6 w-6 text-white animate-pulse" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">24/7 Emergency Service</h3>
                  <p className="text-blue-100">We're here when you need us most</p>
                </div>
              </div>
              <Button 
                size="lg" 
                className="bg-white text-o2-primary hover:bg-blue-50 font-bold px-8 py-3 shadow-strong hover:scale-105 transition-all duration-300"
              >
                <Phone className="mr-2 h-5 w-5" />
                (555) 123-PIPE
              </Button>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
              
              {/* Company Info */}
              <div className="space-y-6">
                <div className="flex items-center space-x-3 mb-6">
                  <img 
                    src="/plumbing-o2-logo.svg" 
                    alt="Plumbing O2" 
                    className="h-12 w-auto"
                  />
                  <div>
                    <h3 className="text-2xl font-bold text-gradient">Plumbing O2</h3>
                    <p className="text-sm text-o2-gray">Premium Solutions</p>
                  </div>
                </div>
                
                <p className="text-o2-gray leading-relaxed">
                  Your trusted plumbing experts providing premium solutions with cutting-edge technology 
                  and unmatched expertise since 2008.
                </p>

                {/* Trust Badges */}
                <div className="flex space-x-4">
                  <div className="glass p-3 rounded-lg text-center">
                    <Shield className="h-6 w-6 text-green-400 mx-auto mb-1" />
                    <p className="text-xs text-o2-gray">Licensed</p>
                  </div>
                  <div className="glass p-3 rounded-lg text-center">
                    <Award className="h-6 w-6 text-yellow-400 mx-auto mb-1" />
                    <p className="text-xs text-o2-gray">Certified</p>
                  </div>
                  <div className="glass p-3 rounded-lg text-center">
                    <Star className="h-6 w-6 text-blue-400 mx-auto mb-1 fill-current" />
                    <p className="text-xs text-o2-gray">5-Star</p>
                  </div>
                </div>

                {/* Social Links */}
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      className="glass p-3 rounded-full hover:bg-o2-primary/20 hover:border-o2-primary/30 transition-all duration-300 group"
                      aria-label={social.label}
                    >
                      <social.icon className="h-5 w-5 text-o2-gray group-hover:text-o2-primary transition-colors" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="text-xl font-bold text-o2-light mb-6">Our Services</h4>
                <ul className="space-y-3">
                  {quickLinks.map((link, index) => (
                    <li key={index}>
                      <a
                        href={link.href}
                        className="text-o2-gray hover:text-o2-primary transition-colors duration-300 flex items-center group"
                      >
                        <span className="w-2 h-2 bg-o2-primary rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Service Areas */}
              <div>
                <h4 className="text-xl font-bold text-o2-light mb-6">Service Areas</h4>
                <ul className="space-y-3">
                  {serviceAreas.map((area, index) => (
                    <li key={index} className="text-o2-gray flex items-center">
                      <MapPin className="h-4 w-4 text-o2-primary mr-3" />
                      {area}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact Info */}
              <div>
                <h4 className="text-xl font-bold text-o2-light mb-6">Contact Info</h4>
                <div className="space-y-4">
                  <Card className="glass-card">
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-3">
                        <Phone className="h-5 w-5 text-o2-primary mt-1" />
                        <div>
                          <p className="text-o2-light font-semibold">Emergency Line</p>
                          <p className="text-o2-primary font-bold">(555) 123-PIPE</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <div className="flex items-start space-x-3">
                    <Mail className="h-5 w-5 text-o2-primary mt-1" />
                    <div>
                      <p className="text-o2-light font-semibold">Email</p>
                      <p className="text-o2-gray">info@plumbingo2.com</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <MapPin className="h-5 w-5 text-o2-primary mt-1" />
                    <div>
                      <p className="text-o2-light font-semibold">Address</p>
                      <p className="text-o2-gray">123 Plumbing Street<br />Metro City, MC 12345</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Clock className="h-5 w-5 text-o2-primary mt-1" />
                    <div>
                      <p className="text-o2-light font-semibold">Business Hours</p>
                      <p className="text-o2-gray">
                        Mon-Fri: 7AM-6PM<br />
                        Sat: 8AM-4PM<br />
                        <span className="text-o2-primary font-semibold">Emergency: 24/7</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-o2-border/30 bg-black/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
              <p className="text-o2-gray mb-4 md:mb-0">
                © {currentYear} Plumbing O2. All rights reserved. | Licensed & Insured Plumbing Professionals
              </p>
              <div className="flex space-x-6 text-sm">
                <a href="#privacy" className="text-o2-gray hover:text-o2-primary transition-colors">Privacy Policy</a>
                <a href="#terms" className="text-o2-gray hover:text-o2-primary transition-colors">Terms of Service</a>
                <a href="#warranty" className="text-o2-gray hover:text-o2-primary transition-colors">Warranty</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
