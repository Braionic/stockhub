import type { ChangeEvent } from "react";
import { stockOptions } from "../utils/data";

const ProductSearchInput = ({
  search,
  handleSearch,
  stockFilter,
  handleStockSelect,
}: {
  search: string;
  handleSearch: (e: ChangeEvent<HTMLInputElement>) => void;
  stockFilter: string;
  handleStockSelect: (e: ChangeEvent<HTMLSelectElement>) => void;
}) => {
  return (
    <form className="flex flex-col">
      <input
        className="py-1 px-4 w-full border-1 border-gray-300 outline-0 focus-visible:ring-1 focus-visible: ring-gray-400 rounded-2xl"
        type="input"
        name="text"
        value={search}
        placeholder="Search products..."
        onChange={handleSearch}
      />
      <select
        onChange={handleStockSelect}
        value={stockFilter}
        className="px-4 py-1 border-1 border-gray-300 rounded-2xl self-end"
      >
        {stockOptions.map((option) => (
          <option className="px-2" value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </form>
  );
};

export default ProductSearchInput;
