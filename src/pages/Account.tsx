import { Link, useNavigate } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { User, Package, Heart, Settings, LogOut } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useEffect } from "react";

const Account = () => {
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAdmin) {
      navigate('/admin');
    }
  }, [isAdmin, navigate]);

  if (isAdmin) {
    return null;
  }
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">My Account</h1>

        <div className="grid md:grid-cols-4 gap-6">
          <Card className="p-6 border-border bg-card hover:card-glow transition-all hover:-translate-y-1">
            <User className="h-8 w-8 text-primary mb-4" />
            <h3 className="font-semibold mb-2">Profile</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Manage your personal information
            </p>
            <Button variant="outline" className="w-full">View Profile</Button>
          </Card>

          <Link to="/account/orders">
            <Card className="p-6 border-border bg-card hover:card-glow transition-all hover:-translate-y-1">
              <Package className="h-8 w-8 text-primary mb-4" />
              <h3 className="font-semibold mb-2">Orders</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Track and manage your orders
              </p>
              <Button variant="outline" className="w-full">View Orders</Button>
            </Card>
          </Link>

          <Card className="p-6 border-border bg-card hover:card-glow transition-all hover:-translate-y-1">
            <Heart className="h-8 w-8 text-primary mb-4" />
            <h3 className="font-semibold mb-2">Wishlist</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Your saved products
            </p>
            <Button variant="outline" className="w-full">View Wishlist</Button>
          </Card>

          <Card className="p-6 border-border bg-card hover:card-glow transition-all hover:-translate-y-1">
            <Settings className="h-8 w-8 text-primary mb-4" />
            <h3 className="font-semibold mb-2">Settings</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Update your preferences
            </p>
            <Button variant="outline" className="w-full">Manage Settings</Button>
          </Card>
        </div>

        <Card className="mt-8 p-6 border-border bg-card">
          <h2 className="text-2xl font-bold mb-4">Account Information</h2>
          <div className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Name</p>
                <p className="font-medium">John Doe</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Email</p>
                <p className="font-medium">john.doe@example.com</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Phone</p>
                <p className="font-medium">+1 (555) 123-4567</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Member Since</p>
                <p className="font-medium">January 2024</p>
              </div>
            </div>
            <div className="flex gap-4 pt-4">
              <Button variant="outline">Edit Profile</Button>
              <Button variant="outline" className="text-destructive hover:text-destructive">
                <LogOut className="mr-2 h-4 w-4" />
                Sign Out
              </Button>
            </div>
          </div>
        </Card>
      </main>

      <Footer />
    </div>
  );
};

export default Account;
