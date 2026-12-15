import Navbar from "./component/Navbar";
import ProductCard from "./component/ProductCard";

import { Plus, PlusIcon } from "lucide-react";

import { products, stats, type StockFilter } from "./utils/data";
import ProductSearchInput from "./component/ProductSearchInput";
import StatCard from "./component/StatCard";
import { useMemo, useState, type ChangeEvent } from "react";
import { calculateStock } from "./utils/helperFunction";
import EmptyState from "./component/EmptyState";

const App = () => {
  const [search, setSearch] = useState("");

  const [stockFilter, setStockFilter] = useState<StockFilter>("all");
  const [activeProductId, setActiveProductId] = useState<number | null>(null);

  const handleProductOptionClick = (id: number) => {
    setActiveProductId((prev) => (prev === id ? null : id));
  };

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  const clearSearch = () => {
    setSearch("");
  };

  {
    /* stock filter dropdown element */
  }
  const handleStockSelect = (e: ChangeEvent<HTMLSelectElement>) => {
    setStockFilter(e.target.value as StockFilter);
  };

  {
    /* strip search string of start and end spaces */
  }
  const searchTerm = search.trim().toLowerCase();

  {
    /* filtered product */
  }
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const searchFilter = product.name.toLowerCase().includes(searchTerm);
      const filteredStock =
        stockFilter === "all" || stockFilter === calculateStock(product.stock);

      return searchFilter && filteredStock;
    });
  }, [searchTerm, stockFilter]);

  const resetProductFilter = () => {
    setActiveProductId(null);
    setSearch("");
    setStockFilter("all");
  };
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
            className="bg-green-600 flex items-center justify-center rounded-lg text-white p-2 w-full md:w-auto cursor-pointer hover:bg-green-500 disabled:bg-gray-400 disabled:text-gray-300 transition-transform duration-150 active:scale-95"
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
        <ProductSearchInput
          handleStockSelect={handleStockSelect}
          stockFilter={stockFilter}
          handleSearch={handleSearch}
          search={search}
          clearSearch={clearSearch}
        />
        <p className="text-green-700 text-sm">
          showing {filteredProducts.length} of {products.length} products
        </p>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mt-6">
            {filteredProducts.map((val) => (
              <ProductCard
                key={val.id}
                {...val}
                isOpen={activeProductId === val.id}
                handleProductOptionClick={handleProductOptionClick}
              />
            ))}
          </div>
        ) : (
          <EmptyState resetProductFilter={resetProductFilter} />
        )}
      </main>
    </div>
  );
};

export default App;
