import { Eye, Package, PackagePlus, Pencil, ShoppingCart, Trash2, Users, Wallet } from "lucide-react";
import type { StatProps } from "../component/StatCard";

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  image: string;
  stock: number;
}



export const stats: StatProps[] = [
  {
    id: 1,
    title: "Total Revenue",
    value: "₦2,450,000",
    percentage: "+12.5%",
    icon: Wallet,
    color: "green",
  },
  {
    id: 2,
    title: "Total Orders",
    value: "1,284",
    percentage: "+8.2%",
    icon: ShoppingCart,
    color: "blue",
  },
  {
    id: 3,
    title: "Total Products",
    value: "356",
    percentage: "+4.3%",
    icon: Package,
    color: "purple",
  },
  {
    id: 4,
    title: "Total Customers",
    value: "892",
    percentage: "+10.4%",
    icon: Users,
    color: "amber",
  },
];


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

export interface ProductCardProps extends Product {
 isOpen: boolean
  handleProductOptionClick: (id:number)=> void
}


export type StockStatus = "In-stock" | "Low-stock" | "Out-of-stock";

export type StockFilter = "all" | StockStatus;

export const stockOptions: {
  label: string;
  value: StockFilter;
}[] = [
  { label: "All stock", value: "all" },
  { label: "In stock", value: "In-stock" },
  { label: "Low stock", value: "Low-stock" },
  { label: "Out of stock", value: "Out-of-stock" },
];

  export const stockStyling = {
    "Out-of-stock": {
      className: "bg-red-200 text-red-700",
      label: "Out-of-stock",
    },
    "Low-stock": {
      className: "bg-amber-200 text-amber-700",
      label: "Low-stock",
    },
    "In-stock": {
      className: "bg-green-200 text-green-700 ",
      label: "In-stock",
    },
  };


export const dropdownListActions = [
  {
    id: "view",
    label: "View details",
    icon: Eye,
  },
  {
    id: "edit",
    label: "Edit product",
    icon: Pencil,
  },
  {
    id: "stock",
    label: "Update stock",
    icon: PackagePlus,
  },
  {
    id: "delete",
    label: "Delete product",
    icon: Trash2,
  },
];
