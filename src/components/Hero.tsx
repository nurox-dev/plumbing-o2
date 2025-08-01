import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Phone, Award, Clock, Shield } from "lucide-react";
import heroImage from "@/assets/hero-plumber.jpg";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat animate-in fade-in-0 duration-1000"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <Badge 
          variant="secondary" 
          className="mb-4 bg-blue-600 text-white hover:bg-blue-700 animate-in slide-in-from-top-5 duration-700 delay-300 hover:scale-105 transition-transform"
        >
          Licensed & Insured Plumbers
        </Badge>

        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight animate-in slide-in-from-bottom-8 duration-1000 delay-500">
          Expert Plumbing Services
          <span className="block text-blue-400 animate-in slide-in-from-bottom-8 duration-1000 delay-700">You Can Trust</span>
        </h1>

        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-gray-200 animate-in fade-in-0 duration-1000 delay-1000">
          Professional plumbing solutions for your home and business. 
          Available 24/7 for emergency repairs.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-in slide-in-from-bottom-8 duration-1000 delay-1300">
          <Button 
            size="lg" 
            className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-3 hover:scale-105 transition-all duration-300 hover:shadow-xl"
          >
            <Phone className="mr-2 h-5 w-5 animate-pulse" />
            Call Now: (555) 123-PIPE
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="text-lg px-8 py-3 border-white text-white hover:bg-white hover:text-black hover:scale-105 transition-all duration-300"
          >
            Get Free Quote
          </Button>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-xl animate-in slide-in-from-left-8 duration-1000 delay-1500 group">
            <CardContent className="p-6 text-center">
              <Clock className="h-12 w-12 text-blue-400 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-xl font-semibold mb-2">24/7 Emergency</h3>
              <p className="text-gray-200">Round-the-clock service for urgent plumbing issues</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-xl animate-in slide-in-from-bottom-8 duration-1000 delay-1700 group">
            <CardContent className="p-6 text-center">
              <Award className="h-12 w-12 text-blue-400 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-xl font-semibold mb-2">Licensed Experts</h3>
              <p className="text-gray-200">Certified professionals with years of experience</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-xl animate-in slide-in-from-right-8 duration-1000 delay-1900 group">
            <CardContent className="p-6 text-center">
              <Shield className="h-12 w-12 text-blue-400 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
              <h3 className="text-xl font-semibold mb-2">Guaranteed Work</h3>
              <p className="text-gray-200">100% satisfaction guarantee on all services</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}