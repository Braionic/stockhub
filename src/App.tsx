import Navbar from "./component/Navbar";
import ProductCard from "./component/ProductCard";

import StatCard, { type StatProps } from "./component/StatCard";

import {
  Wallet,
  ShoppingCart,
  Package,
  Users,
  Plus,
  PlusIcon,
} from "lucide-react";

import { products } from "./utils/data";
import ProductSearchInput from "./component/ProductSearchInput";


const stats: StatProps[] = [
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
const App = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <main className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 ">
        <div className="flex flex-col justify-between md:flex-row md:items-center gap-2">
          <div>
            <h1 className="text-2xl font-medium my-3">Dashboard</h1>
            <p className="text-sm text-gray-500">
              Here's what's happening with your store today
            </p>
          </div>
          <button
            className="bg-green-600 flex items-center justify-center rounded-lg text-white p-2 w-full md:w-auto"
            onClick={() => window.alert("hello Ize")}
          >
            <PlusIcon /> Add Product
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
          {stats.map((stat) => (
            <StatCard
              key={stat.id}
              percentage={stat.percentage}
              icon={stat.icon}
              title={stat.title}
              value={stat.value}
              color={stat.color}
            />
          ))}
        </div>
        <button className="fixed flex right-6 bottom-6 p-5 bg-green-500 text-white rounded-full items-center justify-center hover:bg-green-700">
          <Plus size={30} />
        </button>
        <h2 className="text-2xl font-semibold mt-6">Products</h2>
        <p className="text-sm my-2">Manage your product inventory.</p>
        <ProductSearchInput/>
        <div className="grid grid-cols-1 min-[400px]:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mt-6">
          {products.map((val) => (
            <ProductCard key={val.id} {...val} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default App;
