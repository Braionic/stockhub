export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  image: string;
  stock: number;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Wireless Headphones",
    category: "Electronics",
    price: 45000,
    oldPrice: 55000,
    image: "/headphone.jpeg",
    stock: 24,
  },
  {
    id: 2,
    name: "An amaxing Smart Watch you will love",
    category: "Electronics",
    price: 32000,
    oldPrice: 40000,
    image: "/images2.jpeg",
    stock: 3,
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: 18000,
    image: "/speaker.jpeg",
    stock: 0,
  },
  {
    id: 4,
    name: "Laptop Backpack",
    category: "Accessories",
    price: 25000,
    image: "/bag2.jpeg",
    stock: 15,
  },
];

export const stockOptions = [
  { label: "All stock", value: "all" },
  { label: "In stock", value: "in-stock" },
  { label: "Low stock", value: "low-stock" },
  { label: "Out of stock", value: "out-of-stock" },
];