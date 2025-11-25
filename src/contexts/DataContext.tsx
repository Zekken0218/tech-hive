import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  inStock: boolean;
}

export interface Order {
  id: string;
  userId: string;
  userEmail: string;
  items: { productId: string; quantity: number; price: number }[];
  total: number;
  status: 'Processing' | 'Shipped' | 'Delivered';
  date: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

interface DataContextType {
  products: Product[];
  orders: Order[];
  users: { id: string; email: string; name: string; role: 'admin' | 'user' }[];
  cart: CartItem[];
  addToCart: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  placeOrder: (userId: string, userEmail: string) => string;
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  updateOrderStatus: (id: string, status: Order['status']) => void;
  getStats: () => {
    totalProducts: number;
    totalUsers: number;
    totalOrders: number;
    totalRevenue: number;
  };
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// Mock initial data
const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Quantum Phone X',
    price: 1299,
    category: 'phones',
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300&h=300&fit=crop',
    description: 'The latest quantum technology phone with advanced features.',
    inStock: true,
  },
  {
    id: '2',
    name: 'NeoBook Pro',
    price: 2499,
    category: 'laptops',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=300&fit=crop',
    description: 'Professional laptop with cutting-edge performance.',
    inStock: true,
  },
  {
    id: '3',
    name: 'Smart Watch Ultra',
    price: 599,
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop',
    description: 'Advanced smartwatch with health monitoring.',
    inStock: true,
  },
  {
    id: '4',
    name: 'Wireless Earbuds Pro',
    price: 299,
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=300&h=300&fit=crop',
    description: 'Premium wireless earbuds with noise cancellation.',
    inStock: true,
  },
];

const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-001',
    userId: '2',
    userEmail: 'user@example.com',
    items: [{ productId: '1', quantity: 1, price: 1299 }],
    total: 1299,
    status: 'Delivered',
    date: '2024-01-15',
  },
  {
    id: 'ORD-002',
    userId: '2',
    userEmail: 'user@example.com',
    items: [{ productId: '2', quantity: 1, price: 2499 }],
    total: 2499,
    status: 'Shipped',
    date: '2024-01-10',
  },
];

const INITIAL_USERS = [
  { id: '1', email: 'admin@example.com', name: 'Admin User', role: 'admin' as const },
  { id: '2', email: 'user@example.com', name: 'John Doe', role: 'user' as const },
];

export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [users, setUsers] = useState(INITIAL_USERS);
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    const savedProducts = localStorage.getItem('products');
    const savedOrders = localStorage.getItem('orders');
    const savedUsers = localStorage.getItem('users');
    const savedCart = localStorage.getItem('cart');

    // Force reload products with new image URLs
    localStorage.setItem('products', JSON.stringify(INITIAL_PRODUCTS));
    setProducts(INITIAL_PRODUCTS);

    if (savedOrders) {
      try {
        setOrders(JSON.parse(savedOrders));
      } catch (error) {
        console.error('Error parsing saved orders:', error);
        localStorage.setItem('orders', JSON.stringify(INITIAL_ORDERS));
        setOrders(INITIAL_ORDERS);
      }
    } else {
      setOrders(INITIAL_ORDERS);
      localStorage.setItem('orders', JSON.stringify(INITIAL_ORDERS));
    }

    if (savedUsers) {
      try {
        setUsers(JSON.parse(savedUsers));
      } catch (error) {
        console.error('Error parsing saved users:', error);
        localStorage.setItem('users', JSON.stringify(INITIAL_USERS));
        setUsers(INITIAL_USERS);
      }
    } else {
      localStorage.setItem('users', JSON.stringify(INITIAL_USERS));
    }

    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (error) {
        console.error('Error parsing saved cart:', error);
        localStorage.removeItem('cart');
        setCart([]);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (productId: string, quantity: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.productId === productId);
      if (existing) {
        return prev.map(item =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { productId, quantity }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.productId !== productId));
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.productId === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const placeOrder = (userId: string, userEmail: string): string => {
    const user = users.find(u => u.id === userId);
    if (!user) return '';

    const orderItems = cart.map(item => {
      const product = products.find(p => p.id === item.productId);
      return {
        productId: item.productId,
        quantity: item.quantity,
        price: product?.price || 0,
      };
    });

    const total = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const newOrder: Order = {
      id: `ORD-${String(orders.length + 1).padStart(3, '0')}`,
      userId,
      userEmail,
      items: orderItems,
      total,
      status: 'Processing',
      date: new Date().toISOString().split('T')[0],
    };

    setOrders(prev => [...prev, newOrder]);
    clearCart();
    return newOrder.id;
  };

  const addProduct = (product: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...product,
      id: String(products.length + 1),
    };
    setProducts(prev => [...prev, newProduct]);
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts(prev =>
      prev.map(product =>
        product.id === id ? { ...product, ...updates } : product
      )
    );
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(product => product.id !== id));
  };

  const updateOrderStatus = (id: string, status: Order['status']) => {
    setOrders(prev =>
      prev.map(order =>
        order.id === id ? { ...order, status } : order
      )
    );
  };

  const getStats = () => {
    const totalProducts = products.length;
    const totalUsers = users.filter(u => u.role === 'user').length;
    const totalOrders = orders.length;
    const totalRevenue = orders
      .filter(order => order.status === 'Delivered')
      .reduce((sum, order) => sum + order.total, 0);

    return { totalProducts, totalUsers, totalOrders, totalRevenue };
  };

  return (
    <DataContext.Provider
      value={{
        products,
        orders,
        users,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        placeOrder,
        addProduct,
        updateProduct,
        deleteProduct,
        updateOrderStatus,
        getStats,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within DataProvider');
  }
  return context;
};