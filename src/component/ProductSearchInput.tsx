
import React, { useState } from 'react'
import { stockOptions} from '../utils/data';

const ProductSearchInput = () => {
  const [search, setSearch] = useState("");

  const [stockFilter, setStockFilter] = useState("all");

  return (
    <form className="flex flex-col">
      <input
        className="py-1 px-4 w-full border-1 border-gray-300 outline-0 focus-visible:ring-1 focus-visible: ring-gray-400 rounded-2xl"
        type="input"
        name="text"
        value={search}
        placeholder="Search products..."
        onChange={(e)=> setSearch(e.target.value)}
      />
      <select onChange={(e)=> setStockFilter(e.target.value)} value={stockFilter} className="px-4 py-1 border-1 border-gray-300 rounded-2xl self-end">
        <option value="all" className="px-2">
          All stock
        </option>
        {stockOptions.map((option) => (
          <option value={option.value}>{option.label}</option>
        ))}
      </select>
    </form>
  );
}

export default ProductSearchInput