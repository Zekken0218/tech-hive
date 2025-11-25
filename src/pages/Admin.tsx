import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { useData } from "@/contexts/DataContext";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  Package, 
  Users, 
  ShoppingCart, 
  TrendingUp,
  Settings,
  BarChart3,
  Edit,
  Trash2,
  Eye,
  UserCheck,
  UserX,
  DollarSign,
  Activity,
  Target
} from "lucide-react";

const Admin = () => {
  const { user, isAdmin } = useAuth();
  const { orders, products, users, getStats } = useData();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Give time for AuthContext to restore user from localStorage
    const timer = setTimeout(() => {
      setIsLoading(false);
      if (!user || !isAdmin) {
        navigate('/auth');
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [user, isAdmin, navigate]);

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading admin panel...</p>
        </div>
      </div>
    );
  }

  if (!user || !isAdmin) {
    return null;
  }

  const stats = getStats();

  const recentOrders = orders.slice(-3).reverse().map(order => ({
    id: order.id,
    customer: order.userEmail,
    product: `${order.items.length} item${order.items.length > 1 ? 's' : ''}`,
    amount: `₱${order.total.toFixed(2)}`,
    status: order.status,
  }));

  // Static analytics data
  const analyticsData = {
    monthlyRevenue: [
      { month: 'Jan', revenue: 12500 },
      { month: 'Feb', revenue: 15200 },
      { month: 'Mar', revenue: 18100 },
      { month: 'Apr', revenue: 16800 },
      { month: 'May', revenue: 22300 },
      { month: 'Jun', revenue: 25600 },
    ],
    topProducts: [
      { name: 'Quantum Phone X', sales: 145, revenue: 217500 },
      { name: 'NeoBook Pro', sales: 98, revenue: 235200 },
      { name: 'Smart Watch Ultra', sales: 76, revenue: 22700 },
      { name: 'Wireless Earbuds Pro', sales: 123, revenue: 36900 },
    ],
    userGrowth: [
      { month: 'Jan', users: 120 },
      { month: 'Feb', users: 145 },
      { month: 'Mar', users: 178 },
      { month: 'Apr', users: 203 },
      { month: 'May', users: 245 },
      { month: 'Jun', users: 289 },
    ],
    conversionRate: 3.2,
    averageOrderValue: 1850,
    customerRetention: 68.5,
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold neon-text mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage your Tech Hive store</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: "Total Products", value: stats.totalProducts.toString(), icon: Package, color: "text-neon-blue" },
            { label: "Total Users", value: stats.totalUsers.toString(), icon: Users, color: "text-neon-purple" },
            { label: "Total Orders", value: stats.totalOrders.toString(), icon: ShoppingCart, color: "text-neon-blue" },
            { label: "Revenue", value: `₱${stats.totalRevenue.toFixed(2)}`, icon: TrendingUp, color: "text-neon-purple" },
          ].map((stat) => (
            <Card key={stat.label} className="p-6 border-border card-glow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold">{stat.value}</p>
                </div>
                <stat.icon className={`h-12 w-12 ${stat.color} neon-glow`} />
              </div>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="orders" className="space-y-6">
          <TabsList>
            <TabsTrigger value="orders">Recent Orders</TabsTrigger>
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="orders">
            <Card className="p-6 border-border card-glow">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <ShoppingCart className="h-6 w-6 text-neon-blue neon-glow" />
                Recent Orders
              </h2>
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-4 rounded-lg border border-border hover:border-neon-blue transition-colors">
                    <div className="space-y-1">
                      <p className="font-semibold">{order.id}</p>
                      <p className="text-sm text-muted-foreground">{order.customer}</p>
                      <p className="text-sm">{order.product}</p>
                    </div>
                    <div className="text-right space-y-1">
                      <p className="font-bold text-neon-blue">{order.amount}</p>
                      <span className={`text-xs px-3 py-1 rounded-full ${
                        order.status === 'Delivered' ? 'bg-green-500/20 text-green-400' :
                        order.status === 'Shipped' ? 'bg-blue-500/20 text-blue-400' :
                        'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="products">
            <Card className="p-6 border-border card-glow">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <Package className="h-6 w-6 text-neon-purple neon-glow" />
                  Product Management
                </h2>
                <div className="flex gap-2">
                  <Button className="neon-glow">Add New Product</Button>
                  <Button variant="outline">Import Products</Button>
                  <Button variant="outline">Export Data</Button>
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left p-3 font-semibold">Product</th>
                      <th className="text-left p-3 font-semibold">Category</th>
                      <th className="text-left p-3 font-semibold">Price</th>
                      <th className="text-left p-3 font-semibold">Stock</th>
                      <th className="text-left p-3 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => (
                      <tr key={product.id} className="border-b border-border hover:bg-card/50">
                        <td className="p-3">
                          <div className="flex items-center gap-3">
                            <img 
                              src={product.image} 
                              alt={product.name} 
                              className="w-12 h-12 rounded-lg object-cover"
                            />
                            <div>
                              <p className="font-medium">{product.name}</p>
                              <p className="text-sm text-muted-foreground line-clamp-1">{product.description}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-3">
                          <Badge variant="secondary">{product.category}</Badge>
                        </td>
                        <td className="p-3 font-semibold text-primary">₱{product.price.toFixed(2)}</td>
                        <td className="p-3">
                          <Badge variant={product.inStock ? "default" : "destructive"}>
                            {product.inStock ? "In Stock" : "Out of Stock"}
                          </Badge>
                        </td>
                        <td className="p-3">
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline" className="text-destructive">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <div className="mt-4 text-sm text-muted-foreground">
                Showing {products.length} products
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="users">
            <Card className="p-6 border-border card-glow">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <Users className="h-6 w-6 text-neon-blue neon-glow" />
                  User Management
                </h2>
                <div className="flex gap-2">
                  <Button className="neon-glow">Add New User</Button>
                  <Button variant="outline">Export Users</Button>
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left p-3 font-semibold">User</th>
                      <th className="text-left p-3 font-semibold">Email</th>
                      <th className="text-left p-3 font-semibold">Role</th>
                      <th className="text-left p-3 font-semibold">Status</th>
                      <th className="text-left p-3 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id} className="border-b border-border hover:bg-card/50">
                        <td className="p-3">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                              <Users className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                              <p className="font-medium">{user.name}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-3 text-muted-foreground">{user.email}</td>
                        <td className="p-3">
                          <Badge variant={user.role === 'admin' ? 'default' : 'secondary'}>
                            {user.role === 'admin' ? 'Administrator' : 'Customer'}
                          </Badge>
                        </td>
                        <td className="p-3">
                          <Badge variant="default" className="bg-green-500/20 text-green-400">
                            Active
                          </Badge>
                        </td>
                        <td className="p-3">
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Edit className="h-4 w-4" />
                            </Button>
                            {user.role !== 'admin' && (
                              <Button size="sm" variant="outline" className="text-destructive">
                                <UserX className="h-4 w-4" />
                              </Button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              <div className="mt-4 text-sm text-muted-foreground">
                Showing {users.length} users
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="analytics">
            <div className="space-y-6">
              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6 border-border card-glow">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Conversion Rate</p>
                      <p className="text-3xl font-bold text-primary">{analyticsData.conversionRate}%</p>
                    </div>
                    <Target className="h-8 w-8 text-primary" />
                  </div>
                </Card>
                
                <Card className="p-6 border-border card-glow">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Avg Order Value</p>
                      <p className="text-3xl font-bold text-primary">₱{analyticsData.averageOrderValue}</p>
                    </div>
                    <DollarSign className="h-8 w-8 text-primary" />
                  </div>
                </Card>
                
                <Card className="p-6 border-border card-glow">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Customer Retention</p>
                      <p className="text-3xl font-bold text-primary">{analyticsData.customerRetention}%</p>
                    </div>
                    <Activity className="h-8 w-8 text-primary" />
                  </div>
                </Card>
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Revenue Chart */}
                <Card className="p-6 border-border card-glow">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-neon-purple" />
                    Monthly Revenue
                  </h3>
                  <div className="space-y-3">
                    {analyticsData.monthlyRevenue.map((data) => (
                      <div key={data.month} className="flex items-center justify-between">
                        <span className="text-sm font-medium">{data.month}</span>
                        <div className="flex items-center gap-3">
                          <div className="w-24 bg-muted rounded-full h-2">
                            <div 
                              className="bg-primary h-2 rounded-full" 
                              style={{ width: `${(data.revenue / 30000) * 100}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-bold text-primary">₱{data.revenue.toLocaleString()}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* User Growth Chart */}
                <Card className="p-6 border-border card-glow">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Users className="h-5 w-5 text-neon-blue" />
                    User Growth
                  </h3>
                  <div className="space-y-3">
                    {analyticsData.userGrowth.map((data) => (
                      <div key={data.month} className="flex items-center justify-between">
                        <span className="text-sm font-medium">{data.month}</span>
                        <div className="flex items-center gap-3">
                          <div className="w-24 bg-muted rounded-full h-2">
                            <div 
                              className="bg-neon-blue h-2 rounded-full" 
                              style={{ width: `${(data.users / 300) * 100}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-bold text-neon-blue">{data.users}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              {/* Top Products */}
              <Card className="p-6 border-border card-glow">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Package className="h-5 w-5 text-neon-purple" />
                  Top Performing Products
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left p-3 font-semibold">Product</th>
                        <th className="text-left p-3 font-semibold">Sales</th>
                        <th className="text-left p-3 font-semibold">Revenue</th>
                        <th className="text-left p-3 font-semibold">Performance</th>
                      </tr>
                    </thead>
                    <tbody>
                      {analyticsData.topProducts.map((product, index) => (
                        <tr key={product.name} className="border-b border-border hover:bg-card/50">
                          <td className="p-3 font-medium">{product.name}</td>
                          <td className="p-3">{product.sales} units</td>
                          <td className="p-3 font-semibold text-primary">₱{product.revenue.toLocaleString()}</td>
                          <td className="p-3">
                            <div className="flex items-center gap-2">
                              <div className="w-16 bg-muted rounded-full h-2">
                                <div 
                                  className={`h-2 rounded-full ${
                                    index === 0 ? 'bg-green-500' :
                                    index === 1 ? 'bg-blue-500' :
                                    index === 2 ? 'bg-yellow-500' : 'bg-gray-500'
                                  }`} 
                                  style={{ width: `${100 - index * 20}%` }}
                                ></div>
                              </div>
                              <span className="text-xs text-muted-foreground">
                                {index === 0 ? 'Excellent' : 
                                 index === 1 ? 'Good' : 
                                 index === 2 ? 'Average' : 'Low'}
                              </span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>

      <Footer />
    </div>
  );
};

export default Admin;
