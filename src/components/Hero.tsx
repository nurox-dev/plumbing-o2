
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Phone, 
  Shield, 
  Clock, 
  Award,
  CheckCircle,
  Star,
  ArrowRight
} from "lucide-react";
import heroPlumber from "@/assets/hero-plumber.jpg";

export default function Hero() {
  const features = [
    { icon: Shield, text: "Licensed & Insured", color: "text-green-400" },
    { icon: Clock, text: "24/7 Emergency Service", color: "text-blue-400" },
    { icon: Award, text: "15+ Years Experience", color: "text-yellow-400" },
    { icon: CheckCircle, text: "100% Satisfaction Guaranteed", color: "text-purple-400" }
  ];

  const stats = [
    { number: "5000+", label: "Jobs Completed" },
    { number: "4.9/5", label: "Customer Rating" },
    { number: "24/7", label: "Emergency Support" },
    { number: "15+", label: "Years Experience" }
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-o2-darker via-o2-dark to-o2-primary/10"></div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-o2-primary/20 rounded-full blur-3xl animate-pulse-glow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-o2-secondary/20 rounded-full blur-3xl animate-pulse-glow animation-delay-1000"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column - Content */}
          <div className="text-center lg:text-left space-y-8">
            
            {/* Badge */}
            <div className="animate-in slide-in-from-bottom-4 duration-700">
              <Badge className="bg-o2-primary/20 text-o2-primary border-o2-primary/30 px-4 py-2 text-sm font-semibold">
                <Star className="mr-2 h-4 w-4 fill-current" />
                Premium Plumbing Solutions
              </Badge>
            </div>

            {/* Main Heading */}
            <div className="space-y-4 animate-in slide-in-from-bottom-6 duration-1000 delay-200">
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                <span className="text-gradient">Plumbing O2</span>
                <br />
                <span className="text-o2-light">Your Trusted</span>
                <br />
                <span className="text-o2-primary">Plumbing Experts</span>
              </h1>
            </div>

            {/* Subheading */}
            <p className="text-xl text-o2-gray leading-relaxed max-w-2xl animate-in slide-in-from-bottom-8 duration-1000 delay-400">
              Professional plumbing services with cutting-edge technology and unmatched expertise. 
              Available 24/7 for all your emergency repairs and installations.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-in slide-in-from-bottom-10 duration-1000 delay-600">
              <Button 
                size="lg" 
                className="btn-premium text-white text-lg px-8 py-4 hover:scale-105 transition-all duration-300 shadow-glow group"
              >
                <Phone className="mr-2 h-5 w-5 animate-pulse" />
                Call Now: (555) 123-PIPE
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <Button 
                variant="outline" 
                size="lg" 
                className="glass-card text-o2-light border-o2-border hover:border-o2-primary hover:bg-o2-primary/10 text-lg px-8 py-4 hover:scale-105 transition-all duration-300"
              >
                View Our Services
              </Button>
            </div>

            {/* Feature Icons */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-8 animate-in slide-in-from-bottom-12 duration-1000 delay-800">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="flex flex-col items-center text-center p-4 glass rounded-lg hover:bg-o2-primary/10 transition-all duration-300 group"
                >
                  <feature.icon className={`h-6 w-6 ${feature.color} mb-2 group-hover:scale-110 transition-transform`} />
                  <span className="text-sm text-o2-gray group-hover:text-o2-light transition-colors">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Hero Image & Stats */}
          <div className="relative animate-in slide-in-from-right duration-1000 delay-300">
            
            {/* Main Hero Image */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-o2-primary/30 to-o2-secondary/30 rounded-2xl blur-xl"></div>
              <Card className="premium-card overflow-hidden relative z-10 hover-lift">
                <CardContent className="p-0">
                  <img
                    src={heroPlumber}
                    alt="Professional Plumber at Work"
                    className="w-full h-[600px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  
                  {/* Floating Stats Card */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <Card className="glass-card">
                      <CardContent className="p-4">
                        <div className="grid grid-cols-2 gap-4 text-center">
                          {stats.map((stat, index) => (
                            <div key={index} className="space-y-1">
                              <p className="text-2xl font-bold text-o2-primary">{stat.number}</p>
                              <p className="text-xs text-o2-gray">{stat.label}</p>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 animate-float">
              <div className="glass-card p-4 rounded-full">
                <Shield className="h-8 w-8 text-o2-primary" />
              </div>
            </div>
            
            <div className="absolute -bottom-4 -left-4 animate-float animation-delay-2000">
              <div className="glass-card p-4 rounded-full">
                <Award className="h-8 w-8 text-o2-secondary" />
              </div>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-20 text-center animate-in fade-in duration-1000 delay-1000">
          <p className="text-o2-gray mb-8">Trusted by thousands of satisfied customers</p>
          <div className="flex justify-center items-center space-x-8 opacity-60">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} className="h-8 w-8 text-yellow-400 fill-current" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
