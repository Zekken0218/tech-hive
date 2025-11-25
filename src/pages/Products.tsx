import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { SlidersHorizontal } from "lucide-react";
import { useData } from "@/contexts/DataContext";

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryFilter = searchParams.get("category");
  const { products } = useData();
  
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    categoryFilter ? categoryFilter.split(",") : []
  );

  // Sync selectedCategories with URL changes
  useEffect(() => {
    if (categoryFilter) {
      setSelectedCategories(categoryFilter.split(","));
    } else {
      setSelectedCategories([]);
    }
  }, [categoryFilter]);

  const categories = ["phones", "laptops", "accessories"];

  const filteredProducts = products.filter((product) => {
    const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);
    return matchesPrice && matchesCategory;
  });

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) => {
      const newSelected = prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category];
      
      // Update URL params
      const newSearchParams = new URLSearchParams(searchParams);
      if (newSelected.length > 0) {
        newSearchParams.set("category", newSelected.join(","));
      } else {
        newSearchParams.delete("category");
      }
      setSearchParams(newSearchParams);
      
      return newSelected;
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <aside className="hidden lg:block w-64 space-y-6">
            <div className="rounded-xl bg-card border border-border p-6">
              <div className="flex items-center gap-2 mb-6">
                <SlidersHorizontal className="h-5 w-5 text-primary" />
                <h2 className="font-semibold text-lg">Filters</h2>
              </div>

              {/* Price Range */}
              <div className="mb-8">
                <h3 className="font-medium mb-4">Price Range</h3>
                <Slider
                  value={priceRange}
                  onValueChange={setPriceRange}
                  max={2000}
                  step={50}
                  className="mb-4"
                />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>₱{priceRange[0]}</span>
                  <span>₱{priceRange[1]}</span>
                </div>
              </div>

              {/* Categories */}
              <div>
                <h3 className="font-medium mb-4">Categories</h3>
                <div className="space-y-3">
                  {categories.map((category) => (
                    <div key={category} className="flex items-center gap-2">
                      <Checkbox
                        id={category}
                        checked={selectedCategories.includes(category)}
                        onCheckedChange={() => toggleCategory(category)}
                      />
                      <label
                        htmlFor={category}
                        className="text-sm cursor-pointer hover:text-primary transition-colors"
                      >
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <Button
                variant="outline"
                className="w-full mt-6"
                onClick={() => {
                  setPriceRange([0, 2000]);
                  setSelectedCategories([]);
                  setSearchParams(new URLSearchParams());
                }}
              >
                Reset Filters
              </Button>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-3xl font-bold">
                {selectedCategories.length === 1 
                  ? `${selectedCategories[0].charAt(0).toUpperCase() + selectedCategories[0].slice(1)}`
                  : selectedCategories.length > 1 
                  ? "Filtered Products"
                  : "All Products"}
              </h1>
              <p className="text-muted-foreground">
                {filteredProducts.length} products
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-20">
                <p className="text-xl text-muted-foreground">No products found</p>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Products;
