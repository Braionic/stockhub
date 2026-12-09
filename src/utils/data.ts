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
    image: "/headphones.jpg",
    stock: 24,
  },
  {
    id: 2,
    name: "Smart Watch",
    category: "Electronics",
    price: 32000,
    oldPrice: 40000,
    image: "/watch.jpg",
    stock: 3,
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    category: "Electronics",
    price: 18000,
    image: "/speaker.jpg",
    stock: 0,
  },
  {
    id: 4,
    name: "Laptop Backpack",
    category: "Accessories",
    price: 25000,
    image: "/backpack.jpg",
    stock: 15,
  },
];