import { Link, useNavigate, useLocation } from "react-router-dom";
import { ShoppingCart, User, Search, Menu, Zap, LogOut, Shield, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useData } from "@/contexts/DataContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { toast } from "sonner";

export const Header = () => {
  const { user, logout, isAdmin } = useAuth();
  const { cart, clearCart } = useData();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isAdminPage = location.pathname.startsWith('/admin');
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleLogout = () => {
    logout();
    clearCart();
    toast.success("Logged out successfully");
    navigate('/');
  };

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2 group">
              <Zap className="h-6 w-6 text-primary neon-glow transition-all group-hover:scale-110" />
              <span className="text-xl font-bold neon-text">Tech Hive</span>
            </Link>
            
            {!isAdminPage && (
              <nav className="hidden md:flex items-center gap-6">
                <Link to="/products" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                  Products
                </Link>
                <Link to="/products?category=phones" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                  Phones
                </Link>
                <Link to="/products?category=laptops" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                  Laptops
                </Link>
                <Link to="/products?category=accessories" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                  Accessories
                </Link>
              </nav>
            )}
          </div>

          <div className="hidden lg:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search for gadgets..."
                className="pl-10 bg-card border-border focus-visible:ring-primary"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="hidden lg:flex hover:bg-card">
                    <User className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <div className="px-2 py-1.5 text-sm">
                    <p className="font-medium">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </div>
                  <DropdownMenuSeparator />
                  {!isAdmin && (
                    <DropdownMenuItem asChild>
                      <Link to="/account" className="cursor-pointer">
                        <User className="mr-2 h-4 w-4" />
                        Account
                      </Link>
                    </DropdownMenuItem>
                  )}
                  {isAdmin && (
                    <DropdownMenuItem asChild>
                      <Link to="/admin" className="cursor-pointer">
                        <Shield className="mr-2 h-4 w-4" />
                        Admin Panel
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button variant="ghost" size="icon" asChild className="hidden lg:flex hover:bg-card">
                <Link to="/auth">
                  <User className="h-5 w-5" />
                </Link>
              </Button>
            )}
            
            {!isAdminPage && (
              <Button variant="ghost" size="icon" asChild className="relative hover:bg-card">
                <Link to="/cart">
                  <ShoppingCart className="h-5 w-5" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-medium neon-glow">
                      {cartCount}
                    </span>
                  )}
                </Link>
              </Button>
            )}

            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <div className="flex flex-col gap-6 mt-6">
                  {/* Mobile Search */}
                  <div className="flex items-center gap-2 bg-muted rounded-md px-3 py-2">
                    <Search className="h-4 w-4 text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder="Search products..."
                      className="bg-transparent border-none outline-none text-sm placeholder:text-muted-foreground flex-1"
                    />
                  </div>
                  
                  {/* Mobile Navigation */}
                  {!isAdminPage && (
                    <nav className="flex flex-col gap-4">
                      <Link to="/products" className="text-sm font-medium hover:text-primary transition-colors" onClick={closeMobileMenu}>
                        Products
                      </Link>
                      <Link to="/products?category=phones" className="text-sm font-medium hover:text-primary transition-colors" onClick={closeMobileMenu}>
                        Phones
                      </Link>
                      <Link to="/products?category=laptops" className="text-sm font-medium hover:text-primary transition-colors" onClick={closeMobileMenu}>
                        Laptops
                      </Link>
                      <Link to="/products?category=accessories" className="text-sm font-medium hover:text-primary transition-colors" onClick={closeMobileMenu}>
                        Accessories
                      </Link>
                    </nav>
                  )}
                  
                  {/* Mobile Cart */}
                  {!isAdminPage && (
                    <Button variant="outline" className="justify-start" onClick={() => { navigate('/cart'); closeMobileMenu(); }}>
                      <ShoppingCart className="mr-2 h-4 w-4" />
                      Cart ({cartCount})
                    </Button>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};
