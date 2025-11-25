import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CreditCard, Wallet, DollarSign } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { useData } from "@/contexts/DataContext";

const Checkout = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { cart, products, placeOrder } = useData();
  const [step, setStep] = useState(1);
  
  // Form state
  const [shippingInfo, setShippingInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    zip: ''
  });
  
  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: '',
    expiry: '',
    cvv: ''
  });
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('card');

  useEffect(() => {
    if (!user) {
      toast.error("Please log in to proceed with checkout");
      navigate('/auth');
      return;
    }

    if (cart.length === 0) {
      toast.error("Your cart is empty");
      navigate('/cart');
      return;
    }
  }, [user, cart, navigate]);

  if (!user || cart.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Redirecting...</h2>
          <p className="text-muted-foreground">Please log in to continue with checkout.</p>
        </div>
      </div>
    );
  }

  const cartItems = cart.map(cartItem => {
    const product = products.find(p => p.id === cartItem.productId);
    return product ? { ...product, quantity: cartItem.quantity } : null;
  }).filter(Boolean);

  const subtotal = cartItems.reduce((sum, item) => sum + (item?.price || 0) * (item?.quantity || 0), 0);
  const shipping = 0;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  // Validation functions
  const isShippingInfoComplete = () => {
    return shippingInfo.firstName.trim() !== '' &&
           shippingInfo.lastName.trim() !== '' &&
           shippingInfo.email.trim() !== '' &&
           shippingInfo.address.trim() !== '' &&
           shippingInfo.city.trim() !== '' &&
           shippingInfo.zip.trim() !== '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (step === 1) {
      if (!isShippingInfoComplete()) {
        toast.error("Please fill in all shipping information fields");
        return;
      }
      setStep(2);
    } else if (step === 2) {
      // Validate payment info based on selected method
      if (selectedPaymentMethod === 'card') {
        if (!paymentInfo.cardNumber || !paymentInfo.expiry || !paymentInfo.cvv) {
          toast.error("Please fill in all card details");
          return;
        }
      }
      // COD doesn't require validation
      setStep(3);
    } else if (step === 3) {
      if (user) {
        const orderId = placeOrder(user.id, user.email);
        toast.success(`Order ${orderId} placed successfully!`);
        setTimeout(() => navigate("/account/orders"), 1500);
      }
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Checkout</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {/* Progress Steps */}
            <div className="flex items-center justify-between mb-8">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                      s <= step
                        ? "bg-primary text-primary-foreground neon-glow"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {s}
                  </div>
                  {s < 3 && (
                    <div
                      className={`h-1 w-20 mx-2 ${
                        s < step ? "bg-primary" : "bg-muted"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmit}>
              {/* Step 1: Shipping */}
              {step === 1 && (
                <Card className="p-6 border-border bg-card">
                  <h2 className="text-2xl font-bold mb-6">Shipping Information</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name</Label>
                      <Input 
                        id="firstName" 
                        value={shippingInfo.firstName}
                        onChange={(e) => setShippingInfo(prev => ({ ...prev, firstName: e.target.value }))}
                        required 
                        className="mt-2" 
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input 
                        id="lastName" 
                        value={shippingInfo.lastName}
                        onChange={(e) => setShippingInfo(prev => ({ ...prev, lastName: e.target.value }))}
                        required 
                        className="mt-2" 
                      />
                    </div>
                    <div className="md:col-span-2">
                      <Label htmlFor="email">Email</Label>
                      <Input 
                        id="email" 
                        type="email" 
                        value={shippingInfo.email}
                        onChange={(e) => setShippingInfo(prev => ({ ...prev, email: e.target.value }))}
                        required 
                        className="mt-2" 
                      />
                    </div>
                    <div className="md:col-span-2">
                      <Label htmlFor="address">Address</Label>
                      <Input 
                        id="address" 
                        value={shippingInfo.address}
                        onChange={(e) => setShippingInfo(prev => ({ ...prev, address: e.target.value }))}
                        required 
                        className="mt-2" 
                      />
                    </div>
                    <div>
                      <Label htmlFor="city">City</Label>
                      <Input 
                        id="city" 
                        value={shippingInfo.city}
                        onChange={(e) => setShippingInfo(prev => ({ ...prev, city: e.target.value }))}
                        required 
                        className="mt-2" 
                      />
                    </div>
                    <div>
                      <Label htmlFor="zip">ZIP Code</Label>
                      <Input 
                        id="zip" 
                        value={shippingInfo.zip}
                        onChange={(e) => setShippingInfo(prev => ({ ...prev, zip: e.target.value }))}
                        required 
                        className="mt-2" 
                      />
                    </div>
                  </div>
                  <Button 
                    type="submit" 
                    className="mt-6 neon-glow"
                    disabled={!isShippingInfoComplete()}
                  >
                    Continue to Payment
                  </Button>
                </Card>
              )}

              {/* Step 2: Payment */}
              {step === 2 && (
                <Card className="p-6 border-border bg-card">
                  <h2 className="text-2xl font-bold mb-6">Payment Method</h2>
                  <Tabs defaultValue="card" value={selectedPaymentMethod} onValueChange={setSelectedPaymentMethod}>
                    <TabsList className="mb-6 grid w-full grid-cols-3">
                      <TabsTrigger value="card">
                        <CreditCard className="mr-2 h-4 w-4" />
                        Card
                      </TabsTrigger>
                      <TabsTrigger value="digital">
                        <Wallet className="mr-2 h-4 w-4" />
                        Digital Wallet
                      </TabsTrigger>
                      <TabsTrigger value="cod">
                        <DollarSign className="mr-2 h-4 w-4" />
                        Cash on Delivery
                      </TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="card">
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="cardNumber">Card Number</Label>
                          <Input 
                            id="cardNumber" 
                            placeholder="1234 5678 9012 3456" 
                            value={paymentInfo.cardNumber}
                            onChange={(e) => setPaymentInfo(prev => ({ ...prev, cardNumber: e.target.value }))}
                            required 
                            className="mt-2" 
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="expiry">Expiry Date</Label>
                            <Input 
                              id="expiry" 
                              placeholder="MM/YY" 
                              value={paymentInfo.expiry}
                              onChange={(e) => setPaymentInfo(prev => ({ ...prev, expiry: e.target.value }))}
                              required 
                              className="mt-2" 
                            />
                          </div>
                          <div>
                            <Label htmlFor="cvv">CVV</Label>
                            <Input 
                              id="cvv" 
                              placeholder="123" 
                              value={paymentInfo.cvv}
                              onChange={(e) => setPaymentInfo(prev => ({ ...prev, cvv: e.target.value }))}
                              required 
                              className="mt-2" 
                            />
                          </div>
                        </div>
                      </div>
                    </TabsContent>
                    
                    <TabsContent value="digital">
                      <div className="space-y-4">
                        <Button variant="outline" className="w-full justify-start" type="button">
                          PayPal
                        </Button>
                        <Button variant="outline" className="w-full justify-start" type="button">
                          Apple Pay
                        </Button>
                        <Button variant="outline" className="w-full justify-start" type="button">
                          Google Pay
                        </Button>
                      </div>
                    </TabsContent>
                    
                    <TabsContent value="cod">
                      <div className="space-y-4">
                        <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
                          <div className="flex items-center gap-3 mb-2">
                            <DollarSign className="h-5 w-5 text-green-600" />
                            <h3 className="font-semibold text-green-600">Cash on Delivery</h3>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Pay in cash when your order is delivered to your doorstep. No payment required now.
                          </p>
                          <div className="mt-3 text-sm">
                            <p className="font-medium">Benefits:</p>
                            <ul className="list-disc list-inside mt-1 space-y-1 text-muted-foreground">
                              <li>No upfront payment required</li>
                              <li>Pay only when you receive your order</li>
                              <li>Inspect items before payment</li>
                              <li>Secure and convenient</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                  <div className="flex gap-4 mt-6">
                    <Button type="button" variant="outline" onClick={() => setStep(1)}>
                      Back
                    </Button>
                    <Button type="submit" className="flex-1 neon-glow">
                      Continue to Review
                    </Button>
                  </div>
                </Card>
              )}

              {/* Step 3: Review */}
              {step === 3 && (
                <Card className="p-6 border-border bg-card">
                  <h2 className="text-2xl font-bold mb-6">Review Order</h2>
                  <div className="space-y-4 mb-6">
                    <div className="border-b border-border pb-4">
                      <h3 className="font-semibold mb-2">Shipping Address</h3>
                      <p className="text-sm text-muted-foreground">
                        {shippingInfo.firstName} {shippingInfo.lastName}<br />
                        {shippingInfo.address}<br />
                        {shippingInfo.city}, {shippingInfo.zip}
                      </p>
                    </div>
                    <div className="border-b border-border pb-4">
                      <h3 className="font-semibold mb-2">Payment Method</h3>
                      <p className="text-sm text-muted-foreground">
                        {selectedPaymentMethod === 'card' && `Card ending in ${paymentInfo.cardNumber.slice(-4)}`}
                        {selectedPaymentMethod === 'digital' && 'Digital Wallet'}
                        {selectedPaymentMethod === 'cod' && 'Cash on Delivery'}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Button type="button" variant="outline" onClick={() => setStep(2)}>
                      Back
                    </Button>
                    <Button type="submit" className="flex-1 neon-glow">
                      Place Order
                    </Button>
                  </div>
                </Card>
              )}
            </form>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="p-6 border-border bg-card sticky top-24">
              <h2 className="text-xl font-bold mb-6">Order Summary</h2>
              <div className="space-y-2 mb-6">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{item.name} x{item.quantity}</span>
                    <span>₱{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-4 mb-6 border-t border-border pt-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>₱{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-primary">Free</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax</span>
                  <span>₱{tax.toFixed(2)}</span>
                </div>
                <div className="border-t border-border pt-4">
                  <div className="flex justify-between text-lg">
                    <span className="font-bold">Total</span>
                    <span className="font-bold text-primary">₱{total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Checkout;
