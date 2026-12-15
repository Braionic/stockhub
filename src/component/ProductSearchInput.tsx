import type { ChangeEvent, MouseEvent } from "react";
import { stockOptions } from "../utils/data";
import { Trash2 } from "lucide-react";

const ProductSearchInput = ({
  search,
  handleSearch,
  stockFilter,
  handleStockSelect,
  clearSearch,
}: {
  search: string;
  clearSearch: (e: React.MouseEvent<HTMLButtonElement>) => void;
  handleSearch: (e: ChangeEvent<HTMLInputElement>) => void;
  stockFilter: string;
  handleStockSelect: (e: ChangeEvent<HTMLSelectElement>) => void;
}) => {
  return (
    <form className="flex flex-col">
      <div className="relative">
        {" "}
        <input
          className="py-1 px-4 w-full border-1 border-gray-300 outline-0 focus-visible:ring-1 focus-visible: ring-gray-400 rounded-2xl"
          type="input"
          name="text"
          value={search}
          placeholder="Search products..."
          onChange={handleSearch}
        />
        <button
          onClick={(e: React.MouseEvent<HTMLButtonElement>) => clearSearch(e)}
        >
          {" "}
          {search && (
            <Trash2 size={20} color="gray" className="absolute top-2 right-2" />
          )}
        </button>
      </div>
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
