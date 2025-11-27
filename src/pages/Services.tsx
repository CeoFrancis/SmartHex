import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Card, CardContent } from "@/components/ui/card";
import { Flame, Wrench, Shield, Hammer, Grid, Building } from "lucide-react";
import fabricationImage from "@/assets/fabrication.jpg";
import weldingRepairImage from "@/assets/welding-repair.jpg";
import metalGateImage from "@/assets/metal-gate.jpg";

const Services = () => {
  const services = [
    {
      icon: Flame,
      title: "Professional Welding",
      image: weldingRepairImage,
      description: "Expert welding services using MIG, TIG, and Arc welding techniques for all metal types.",
      features: [
        "MIG, TIG & Arc Welding",
        "Stainless Steel Welding",
        "Aluminum Welding",
        "Cast Iron Welding",
        "Emergency Repair Services",
      ],
    },
    {
      icon: Wrench,
      title: "Metal Fabrication",
      image: fabricationImage,
      description: "Custom metal fabrication services for residential and commercial projects.",
      features: [
        "Structural Steel Fabrication",
        "Sheet Metal Work",
        "Custom Metal Parts",
        "Precision Cutting & Bending",
        "Assembly Services",
      ],
    },
    {
      icon: Grid,
      title: "Gates & Grills",
      image: metalGateImage,
      description: "Custom-designed gates, grills, and security features for homes and businesses.",
      features: [
        "Sliding & Swing Gates",
        "Window Grills",
        "Burglar Bars",
        "Decorative Metalwork",
        "Security Doors",
      ],
    },
    {
      icon: Shield,
      title: "Repairs & Maintenance",
      image: weldingRepairImage,
      description: "Fast and reliable repair services for all types of metal structures and equipment.",
      features: [
        "Structural Repairs",
        "Equipment Maintenance",
        "Corrosion Treatment",
        "Preventive Maintenance",
        "Emergency Callouts",
      ],
    },
    {
      icon: Building,
      title: "Steel Structures",
      image: fabricationImage,
      description: "Complete steel structure solutions for industrial and commercial buildings.",
      features: [
        "Steel Frame Construction",
        "Mezzanine Floors",
        "Steel Staircases",
        "Canopies & Awnings",
        "Industrial Platforms",
      ],
    },
    {
      icon: Hammer,
      title: "Custom Metalwork",
      image: metalGateImage,
      description: "Bespoke metal solutions tailored to your unique specifications and design.",
      features: [
        "Custom Design Services",
        "Artistic Metalwork",
        "Furniture Frames",
        "Signage & Displays",
        "Special Projects",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-6 animate-fade-in">
            Our Services
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto">
            Comprehensive welding and fabrication solutions for every need
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="space-y-20">
            {services.map((service, index) => (
              <div
                key={index}
                className={`grid md:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "md:order-2" : ""}>
                  <Card className="overflow-hidden shadow-metallic hover:shadow-spark transition-shadow duration-300">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-80 object-cover"
                    />
                  </Card>
                </div>
                <div className={index % 2 === 1 ? "md:order-1" : ""}>
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-gradient-primary rounded-lg flex items-center justify-center shadow-spark mr-4">
                      <service.icon className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <h2 className="text-4xl font-bold text-foreground">{service.title}</h2>
                  </div>
                  <p className="text-lg text-muted-foreground mb-6">{service.description}</p>
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-foreground">
                        <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <WhatsAppButton
                    message={`Hello! I'm interested in your ${service.title} service.`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-primary-foreground mb-6">
            Need a Custom Solution?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Let's discuss your specific requirements and create the perfect solution
          </p>
          <WhatsAppButton className="text-lg px-8 py-6 bg-secondary-foreground hover:bg-secondary-foreground/90" />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
