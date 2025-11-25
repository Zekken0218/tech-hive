import { Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { ArrowRight, Smartphone, Laptop, Headphones, Watch } from "lucide-react";
import { useData } from "@/contexts/DataContext";
import heroPhone from "@/assets/hero-phone.jpg";

const Index = () => {
  const { products } = useData();
  const featuredProducts = products.slice(0, 4);
  const newArrivals = products.slice(2, 6);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-border">
          <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-card" />
          <div className="container mx-auto px-4 py-20 lg:py-32 relative">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="inline-block">
                  <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20 neon-glow">
                    New Release
                  </span>
                </div>
                <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                  Experience the
                  <span className="block text-primary neon-text">Future of Tech</span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-md">
                  Discover cutting-edge gadgets and innovations that redefine your digital lifestyle.
                </p>
                <div className="flex gap-4">
                  <Button size="lg" className="neon-glow" asChild>
                    <Link to="/products">
                      Shop Now
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <Link to="/products?category=phones">View Collection</Link>
                  </Button>
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
                <img
                  src={heroPhone}
                  alt="Featured Product"
                  className="relative rounded-2xl card-glow"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="container mx-auto px-4 py-20">
          <h2 className="text-3xl font-bold mb-8">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: "Smartphones", icon: Smartphone, link: "/products?category=phones" },
              { name: "Laptops", icon: Laptop, link: "/products?category=laptops" },
              { name: "Audio", icon: Headphones, link: "/products?category=accessories" },
              { name: "Wearables", icon: Watch, link: "/products?category=wearables" }
            ].map((category) => (
              <Link
                key={category.name}
                to={category.link}
                className="group p-8 rounded-xl bg-card border border-border hover:card-glow transition-all hover:-translate-y-1"
              >
                <category.icon className="h-8 w-8 text-primary mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold group-hover:text-primary transition-colors">
                  {category.name}
                </h3>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Products */}
        <section className="container mx-auto px-4 py-20">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Best Sellers</h2>
            <Button variant="ghost" asChild>
              <Link to="/products">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </section>

        {/* New Arrivals */}
        <section className="container mx-auto px-4 py-20">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">New Arrivals</h2>
            <Button variant="ghost" asChild>
              <Link to="/products">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-4 py-20">
          <div className="rounded-2xl bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 border border-primary/20 p-12 text-center neon-glow">
            <h2 className="text-4xl font-bold mb-4">Join the Tech Revolution</h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Get exclusive access to new releases, special offers, and tech insights.
            </p>
            <Button size="lg" className="neon-glow" asChild>
              <Link to="/auth">Create Account</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
