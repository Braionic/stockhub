import type { ChangeEvent, MouseEvent } from "react";
import { stockOptions } from "../utils/data";
import { Search } from "lucide-react";

interface ProductSearchInputProps {
  search: string;
  clearSearch: (e: React.MouseEvent<HTMLButtonElement>) => void;
  handleSearch: (e: ChangeEvent<HTMLInputElement>) => void;
  stockFilter: string;
  handleStockSelect: (e: ChangeEvent<HTMLSelectElement>) => void;
}

const ProductSearchInput = ({
  search,
  handleSearch,
  stockFilter,
  handleStockSelect,
  //clearSearch,
}: ProductSearchInputProps) => {
  return (
    <form className="flex flex-col gap-3 sm:flex-row">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
        <input
          className="py-2 px-10 w-full text-base md:text-sm border-1 border-gray-300 outline-none focus:ring-2 focus:ring-green-500 rounded-2xl"
          type="search"
          name="text"
          aria-label="Search products"
          value={search}
          placeholder="Search products..."
          onChange={handleSearch}
        />
        {/* <button className="absolute top-2 right-2"
          onClick={(e: React.MouseEvent<HTMLButtonElement>) => clearSearch(e)}
        >
          {" "}
          {search && (
            <Trash size={20} color="gray" />
          )}
        </button> */}
      </div>
      <select
        onChange={handleStockSelect}
        value={stockFilter}aria-label="filter by stock status"
        className="px-4 py-1 border-1 border-gray-300 outline-none focus:ring-2 focus:ring-green-500 rounded-2xl self-end"
      >
        {stockOptions.map((option) => (
          <option className="px-2" key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </form>
  );
};

export default ProductSearchInput;
