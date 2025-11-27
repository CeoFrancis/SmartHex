import { useEffect, useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Flame, Wrench, Shield, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-welding.jpg";
import metalGateImage from "@/assets/metal-gate.jpg";
import fabricationImage from "@/assets/fabrication.jpg";
import weldingRepairImage from "@/assets/welding-repair.jpg";

const Index = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      image: heroImage,
      title: "Precision Welding",
      subtitle: "Expert craftsmanship for all your welding needs",
    },
    {
      image: fabricationImage,
      title: "Metal Fabrication",
      subtitle: "Custom solutions built to last",
    },
    {
      image: weldingRepairImage,
      title: "Professional Repairs",
      subtitle: "Fast and reliable maintenance services",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const services = [
    {
      icon: Flame,
      title: "Welding Services",
      description: "Expert MIG, TIG, and Arc welding for all metal types",
    },
    {
      icon: Wrench,
      title: "Metal Fabrication",
      description: "Custom metalwork and structural fabrication",
    },
    {
      icon: Shield,
      title: "Repairs & Maintenance",
      description: "Professional repair services for metal structures",
    },
    {
      icon: Zap,
      title: "Custom Solutions",
      description: "Tailored metalwork for unique project requirements",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Carousel */}
      <section className="relative h-screen overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-secondary/80 to-transparent" />
            </div>
            <div className="relative h-full flex items-center">
              <div className="container mx-auto px-4">
                <div className="max-w-2xl text-primary-foreground animate-fade-in">
                  <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                    {slide.title}
                  </h1>
                  <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90">
                    {slide.subtitle}
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <WhatsAppButton className="text-lg px-8 py-6" />
                    <Button
                      asChild
                      variant="outline"
                      className="text-lg px-8 py-6 border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                    >
                      <Link to="/projects">View Projects</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Carousel Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "bg-primary-foreground w-8"
                  : "bg-primary-foreground/50 hover:bg-primary-foreground/75"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Tagline Section */}
      <section className="py-20 bg-gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
            Precision. Strength. Innovation.
          </h2>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto">
            SmartHex Kenya delivers exceptional welding and fabrication services across Kenya, 
            combining traditional craftsmanship with modern techniques.
          </p>
        </div>
      </section>

      {/* Services Highlight */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Our Core Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive metalwork solutions for residential and commercial projects
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="group hover:shadow-spark hover:-translate-y-2 transition-all duration-300 border-2 hover:border-primary"
              >
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-primary rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-foreground">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg" className="bg-gradient-primary hover:shadow-spark">
              <Link to="/services">View All Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Product */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src={metalGateImage}
                alt="Custom Metal Gate"
                className="rounded-lg shadow-metallic w-full"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6">
                Custom Metal Products
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                From elegant gates to intricate grills, we craft custom metal products that 
                combine security, durability, and aesthetic appeal. Each piece is designed 
                and fabricated to your exact specifications.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-foreground">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Custom Design & Fabrication
                </li>
                <li className="flex items-center text-foreground">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Premium Quality Materials
                </li>
                <li className="flex items-center text-foreground">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Professional Installation
                </li>
              </ul>
              <Button asChild size="lg" className="bg-gradient-primary hover:shadow-spark">
                <Link to="/products">Browse Products</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-primary-foreground mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Get a free quote today and let our experts bring your metalwork vision to life
          </p>
          <WhatsAppButton className="text-lg px-8 py-6 bg-secondary-foreground hover:bg-secondary-foreground/90" />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
