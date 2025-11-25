export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  rating: number;
  reviews: number;
  category: string;
  description: string;
  specs: Record<string, string>;
  inStock: boolean;
}

import heroPhone from "@/assets/hero-phone.jpg";
import productEarbuds from "@/assets/product-earbuds.jpg";
import productWatch from "@/assets/product-watch.jpg";
import productLaptop from "@/assets/product-laptop.jpg";

export const products: Product[] = [
  {
    id: 1,
    name: "HyperPhone X Pro",
    price: 999.99,
    image: heroPhone,
    rating: 4.8,
    reviews: 342,
    category: "Smartphones",
    description: "Experience the future with holographic display technology and AI-powered performance.",
    specs: {
      "Display": "6.7\" AMOLED, 120Hz",
      "Processor": "QuantumCore X1",
      "RAM": "12GB",
      "Storage": "256GB",
      "Camera": "108MP Triple Lens",
      "Battery": "5000mAh"
    },
    inStock: true
  },
  {
    id: 2,
    name: "NeonBuds Pro",
    price: 199.99,
    image: productEarbuds,
    rating: 4.6,
    reviews: 156,
    category: "Accessories",
    description: "Premium wireless earbuds with active noise cancellation and immersive sound.",
    specs: {
      "Driver": "11mm Dynamic",
      "ANC": "Active Noise Cancellation",
      "Battery Life": "8 hours (30 with case)",
      "Bluetooth": "5.3",
      "Water Resistance": "IPX7"
    },
    inStock: true
  },
  {
    id: 3,
    name: "ChronoWatch Elite",
    price: 349.99,
    image: productWatch,
    rating: 4.7,
    reviews: 289,
    category: "Wearables",
    description: "Advanced smartwatch with health monitoring and sleek OLED display.",
    specs: {
      "Display": "1.4\" OLED",
      "Battery": "7 days",
      "Water Resistance": "5ATM",
      "Sensors": "Heart Rate, SpO2, GPS",
      "Connectivity": "Bluetooth, WiFi"
    },
    inStock: true
  },
  {
    id: 4,
    name: "GameForce Laptop",
    price: 1899.99,
    image: productLaptop,
    rating: 4.9,
    reviews: 427,
    category: "Laptops",
    description: "Ultimate gaming laptop with RGB keyboard and powerful graphics.",
    specs: {
      "Display": "15.6\" 240Hz",
      "Processor": "Intel i9-13900H",
      "GPU": "RTX 4080",
      "RAM": "32GB DDR5",
      "Storage": "2TB NVMe SSD",
      "Cooling": "Advanced Vapor Chamber"
    },
    inStock: true
  },
  {
    id: 5,
    name: "UltraPhone 15",
    price: 899.99,
    image: heroPhone,
    rating: 4.5,
    reviews: 512,
    category: "Smartphones",
    description: "Flagship smartphone with advanced camera system and all-day battery.",
    specs: {
      "Display": "6.5\" Super Retina XDR",
      "Processor": "A16 Bionic",
      "RAM": "8GB",
      "Storage": "128GB",
      "Camera": "48MP Main + 12MP Ultra Wide",
      "Battery": "4500mAh"
    },
    inStock: true
  },
  {
    id: 6,
    name: "ProTab Max",
    price: 799.99,
    image: productWatch,
    rating: 4.6,
    reviews: 198,
    category: "Tablets",
    description: "Professional tablet for creators with stylus support.",
    specs: {
      "Display": "12.9\" Liquid Retina",
      "Processor": "M2 Chip",
      "RAM": "8GB",
      "Storage": "256GB",
      "Stylus": "Included",
      "Battery": "10 hours"
    },
    inStock: true
  }
];
