
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Phone, Award, Clock, Shield, Zap, Droplets, Wrench } from "lucide-react";
import heroImage from "@/assets/hero-plumber.jpg";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-20 h-20 bg-o2-accent/20 rounded-full animate-float blur-xl"></div>
        <div className="absolute top-40 right-20 w-32 h-32 bg-o2-primary/15 rounded-full animate-float blur-2xl" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-40 left-20 w-24 h-24 bg-o2-secondary/20 rounded-full animate-float blur-xl" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Background Image with Modern Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat animate-fade-in"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-o2-dark/90 via-o2-dark/70 to-o2-primary/80"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-o2-dark/50 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <Badge 
          className="mb-6 bg-gradient-primary text-white hover:bg-o2-secondary border-0 px-6 py-2 text-sm font-semibold rounded-full animate-glow animate-slide-up shadow-medium"
        >
          ⚡ Licensed & Certified Professionals
        </Badge>

        <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight animate-slide-up" style={{ animationDelay: '0.2s' }}>
          Modern Plumbing
          <span className="block bg-gradient-to-r from-o2-accent to-o2-primary bg-clip-text text-transparent animate-glow">
            Solutions O2
          </span>
        </h1>

        <p className="text-xl md:text-2xl mb-10 max-w-4xl mx-auto text-gray-200 font-medium animate-slide-up" style={{ animationDelay: '0.4s' }}>
          Experience the future of plumbing with our advanced O2 technology solutions. 
          Fast, reliable, and environmentally conscious service.
        </p>

        <div className="flex justify-center mb-16 animate-slide-up" style={{ animationDelay: '0.6s' }}>
          <Button 
            size="lg" 
            className="bg-gradient-primary hover:bg-o2-secondary text-white font-bold text-lg px-10 py-4 rounded-2xl shadow-strong hover:shadow-medium transition-all duration-300 hover:scale-105 animate-glow"
          >
            <Phone className="mr-3 h-6 w-6" />
            Call (555) O2-PLUMB
          </Button>
        </div>

        {/* Modern Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            {
              icon: Zap,
              title: "24/7 Emergency",
              description: "Instant response with O2-powered solutions",
              delay: '0.8s'
            },
            {
              icon: Award,
              title: "Certified Experts",
              description: "Advanced O2 technology specialists",
              delay: '1.0s'
            },
            {
              icon: Shield,
              title: "100% Guarantee",
              description: "Modern solutions, traditional reliability",
              delay: '1.2s'
            }
          ].map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card 
                key={index}
                className="glass border-white/10 hover:border-o2-primary/30 transition-all duration-500 hover:scale-105 hover-lift shadow-medium hover:shadow-strong animate-slide-up group"
                style={{ animationDelay: feature.delay }}
              >
                <CardContent className="p-8 text-center">
                  <div className="bg-gradient-primary p-4 rounded-2xl mx-auto mb-6 w-fit group-hover:animate-glow">
                    <IconComponent className="h-8 w-8 text-white group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white group-hover:text-o2-accent transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Floating Action Elements */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-float">
          <div className="flex space-x-4">
            <div className="bg-gradient-primary p-3 rounded-full shadow-medium animate-glow">
              <Droplets className="h-6 w-6 text-white" />
            </div>
            <div className="bg-gradient-primary p-3 rounded-full shadow-medium animate-glow" style={{ animationDelay: '1s' }}>
              <Wrench className="h-6 w-6 text-white" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
