import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Award, Users, TrendingUp } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Precision",
      description: "Every weld, every cut, every detail matters. We deliver excellence in every project.",
    },
    {
      icon: Award,
      title: "Quality",
      description: "Premium materials and expert craftsmanship ensure long-lasting results.",
    },
    {
      icon: Users,
      title: "Customer Focus",
      description: "Your satisfaction is our priority. We listen, adapt, and deliver.",
    },
    {
      icon: TrendingUp,
      title: "Innovation",
      description: "Combining traditional techniques with modern technology for superior results.",
    },
  ];

  const process = [
    { step: "01", title: "Consultation", description: "We discuss your needs and project requirements" },
    { step: "02", title: "Design", description: "Custom designs tailored to your specifications" },
    { step: "03", title: "Fabrication", description: "Expert craftsmanship using premium materials" },
    { step: "04", title: "Installation", description: "Professional installation and quality assurance" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-6 animate-fade-in">
            About SmartHex Kenya
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto">
            Leading the way in welding and metal fabrication services across Kenya
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-foreground mb-8 text-center">Our Story</h2>
            <div className="prose prose-lg max-w-none text-muted-foreground space-y-6">
              <p className="text-lg leading-relaxed">
                SmartHex Kenya was founded with a vision to revolutionize the welding and fabrication 
                industry in Kenya. With years of combined experience and a passion for metalwork, our 
                team has grown to become one of the most trusted names in custom fabrication.
              </p>
              <p className="text-lg leading-relaxed">
                We specialize in providing comprehensive welding solutions for both residential and 
                commercial clients. From intricate custom metalwork to large-scale industrial projects, 
                our commitment to quality and precision has earned us a reputation for excellence.
              </p>
              <p className="text-lg leading-relaxed">
                Today, SmartHex Kenya continues to push the boundaries of what's possible in metal 
                fabrication, combining traditional craftsmanship with cutting-edge technology to 
                deliver outstanding results for every project.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="group hover:shadow-spark hover:-translate-y-2 transition-all duration-300"
              >
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-primary rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <value.icon className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-foreground">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Our Process</h2>
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {process.map((item, index) => (
                <div key={index} className="relative">
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 bg-gradient-primary rounded-full flex items-center justify-center shadow-spark">
                      <span className="text-3xl font-bold text-primary-foreground">{item.step}</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-foreground">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                  {index < process.length - 1 && (
                    <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-gradient-primary transform -translate-x-1/2"></div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gradient-primary">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="text-center md:text-left">
              <h3 className="text-3xl font-bold text-primary-foreground mb-4">Our Mission</h3>
              <p className="text-primary-foreground/90 text-lg leading-relaxed">
                To provide exceptional welding and fabrication services that exceed client expectations, 
                delivering precision-crafted metalwork solutions with uncompromising quality and integrity.
              </p>
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-3xl font-bold text-primary-foreground mb-4">Our Vision</h3>
              <p className="text-primary-foreground/90 text-lg leading-relaxed">
                To be Kenya's most trusted and innovative welding and fabrication company, setting new 
                standards in metalwork excellence and customer satisfaction across all industries we serve.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
