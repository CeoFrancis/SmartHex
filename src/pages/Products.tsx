import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import metalGateImage from "@/assets/metal-gate.jpg";
import fabricationImage from "@/assets/fabrication.jpg";

const Products = () => {
  const products = [
    {
      id: 1,
      name: "Custom Sliding Gate",
      category: "Gates",
      image: metalGateImage,
      description: "Heavy-duty sliding gate with modern geometric design",
      specs: ["Width: 4-6 meters", "Height: 2-2.5 meters", "Powder-coated finish", "Automated option"],
      priceRange: "KSh 45,000 - 75,000",
    },
    {
      id: 2,
      name: "Decorative Window Grills",
      category: "Grills",
      image: fabricationImage,
      description: "Elegant window grills with custom patterns",
      specs: ["Various sizes available", "Multiple designs", "Rust-resistant coating", "Professional installation"],
      priceRange: "KSh 3,500 - 8,000",
    },
    {
      id: 3,
      name: "Security Burglar Bars",
      category: "Security",
      image: metalGateImage,
      description: "Heavy-duty burglar bars for enhanced security",
      specs: ["Custom fit", "High-strength steel", "Weather resistant", "Color options available"],
      priceRange: "KSh 2,500 - 5,000",
    },
    {
      id: 4,
      name: "Steel Swing Gate",
      category: "Gates",
      image: fabricationImage,
      description: "Classic double swing gate with ornamental design",
      specs: ["Width: 3-5 meters", "Height: 2-2.5 meters", "Durable construction", "Customizable design"],
      priceRange: "KSh 35,000 - 60,000",
    },
    {
      id: 5,
      name: "Metal Staircase",
      category: "Structures",
      image: metalGateImage,
      description: "Industrial-style metal staircase for commercial spaces",
      specs: ["Custom dimensions", "Handrails included", "Anti-slip treads", "Structural certification"],
      priceRange: "KSh 80,000 - 150,000",
    },
    {
      id: 6,
      name: "Custom Security Door",
      category: "Doors",
      image: fabricationImage,
      description: "Heavy-duty security door with modern aesthetics",
      specs: ["Standard/custom sizes", "Multiple lock points", "Soundproof option", "Various finishes"],
      priceRange: "KSh 25,000 - 45,000",
    },
  ];

  const categories = ["All", "Gates", "Grills", "Security", "Structures", "Doors"];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-6 animate-fade-in">
            Our Products
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto">
            Premium metalwork products crafted with precision and quality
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
                variant="outline"
                className="px-6 py-2 cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors text-base"
              >
                {category}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <Card
                key={product.id}
                className="group overflow-hidden hover:shadow-spark hover:-translate-y-2 transition-all duration-300"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <Badge className="absolute top-4 right-4 bg-primary">{product.category}</Badge>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold text-foreground mb-3">{product.name}</h3>
                  <p className="text-muted-foreground mb-4">{product.description}</p>
                  <div className="space-y-2 mb-4">
                    {product.specs.map((spec, index) => (
                      <div key={index} className="flex items-center text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>
                        {spec}
                      </div>
                    ))}
                  </div>
                  <div className="text-xl font-bold text-primary">{product.priceRange}</div>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <WhatsAppButton
                    message={`Hello! I'm interested in the ${product.name}. Can you provide more details?`}
                    className="w-full"
                  />
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Order CTA */}
      <section className="py-20 bg-gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-primary-foreground mb-6">
            Don't See What You Need?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            We specialize in custom orders. Contact us to discuss your unique requirements
          </p>
          <WhatsAppButton
            message="Hello! I'd like to inquire about a custom product order."
            className="text-lg px-8 py-6 bg-secondary-foreground hover:bg-secondary-foreground/90"
          />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Products;
