import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Star } from "lucide-react";
import { useData } from "@/contexts/DataContext";
import { toast } from "sonner";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  inStock: boolean;
}

export const ProductCard = ({ id, name, price, image, category, description, inStock }: ProductCardProps) => {
  const { addToCart } = useData();

  const handleAddToCart = () => {
    addToCart(id, 1);
    toast.success(`${name} added to cart!`);
  };

  return (
    <Card className="group overflow-hidden border-border bg-card transition-all hover:card-glow hover:-translate-y-1">
      <Link to={`/product/${id}`}>
        <div className="aspect-square overflow-hidden bg-muted">
          <img
            src={image}
            alt={name}
            className="h-full w-full object-cover transition-transform group-hover:scale-110"
          />
        </div>
      </Link>
      
      <div className="p-4">
        <Link to={`/product/${id}`}>
          <p className="text-xs text-muted-foreground mb-1">{category}</p>
          <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">
            {name}
          </h3>
        </Link>
        
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-primary">₱{price.toFixed(2)}</span>
          <Button size="sm" className="neon-glow" onClick={handleAddToCart} disabled={!inStock}>
            <ShoppingCart className="h-4 w-4 mr-1" />
            {inStock ? 'Add' : 'Out of Stock'}
          </Button>
        </div>
      </div>
    </Card>
  );
};
