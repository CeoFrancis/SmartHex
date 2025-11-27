import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import metalGateImage from "@/assets/metal-gate.jpg";
import fabricationImage from "@/assets/fabrication.jpg";
import weldingRepairImage from "@/assets/welding-repair.jpg";

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const projects = [
    {
      id: 1,
      title: "Modern Commercial Gate Installation",
      category: "Gates",
      image: metalGateImage,
      description: "Custom sliding gate for commercial property with automated access control",
      location: "Nairobi CBD",
    },
    {
      id: 2,
      title: "Industrial Steel Structure",
      category: "Fabrication",
      image: fabricationImage,
      description: "Complete steel framework for warehouse expansion project",
      location: "Mombasa Road",
    },
    {
      id: 3,
      title: "Residential Security Upgrade",
      category: "Security",
      image: weldingRepairImage,
      description: "Comprehensive security solution including gates, grills, and burglar bars",
      location: "Karen",
    },
    {
      id: 4,
      title: "Custom Metal Staircase",
      category: "Fabrication",
      image: metalGateImage,
      description: "Modern floating staircase design for luxury residential property",
      location: "Westlands",
    },
    {
      id: 5,
      title: "Commercial Building Grills",
      category: "Grills",
      image: fabricationImage,
      description: "Decorative window grills for multi-story office building",
      location: "Upperhill",
    },
    {
      id: 6,
      title: "Factory Equipment Repair",
      category: "Repairs",
      image: weldingRepairImage,
      description: "Emergency welding repair service for industrial machinery",
      location: "Thika",
    },
  ];

  const categories = ["All", "Gates", "Fabrication", "Security", "Grills", "Repairs"];

  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter((project) => project.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-6 animate-fade-in">
            Our Projects
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto">
            Showcasing our commitment to excellence through completed projects
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <Badge
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                className={`px-6 py-2 cursor-pointer text-base transition-colors ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-primary hover:text-primary-foreground"
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <Card
                key={project.id}
                className="group overflow-hidden hover:shadow-spark hover:-translate-y-2 transition-all duration-300"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4">
                      <Badge className="bg-secondary-foreground text-secondary mb-2">
                        {project.category}
                      </Badge>
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-2">{project.title}</h3>
                  <p className="text-muted-foreground mb-3">{project.description}</p>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <span className="w-2 h-2 bg-primary rounded-full mr-2"></span>
                    {project.location}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-primary mb-2">500+</div>
              <div className="text-muted-foreground">Projects Completed</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-primary mb-2">300+</div>
              <div className="text-muted-foreground">Happy Clients</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-primary mb-2">15+</div>
              <div className="text-muted-foreground">Years Experience</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-primary mb-2">99%</div>
              <div className="text-muted-foreground">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Projects;
