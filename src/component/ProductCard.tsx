import { Ellipsis } from "lucide-react";
import React from "react";
import type { Product } from "../utils/data";
import { clalculateStock, formatPrice } from "../utils/helperFunction";


const ProductCard = ({
  name,
  category,
  price,
  stock,
  oldPrice,
  image,
}: Product) => {
  return (
    <div className="w-full max-w-sm rounded-xl mx-auto border border-gray-200 shadow-lg overflow-hidden">
      <img
        src={image}
        alt="headphone"
        className="object-cover aspect-4/3 rounded-lg"
      />
      <div className="p-3 bg-white border-t border-gray-200">
        <span
          className={`inline-block mt-2 rounded-lg p-1 text-xs ${stock <= 0 ? "bg-red-200 text-red-700" : stock <= 5 ? "bg-amber-200 text-amber-700" : "bg-green-200 text-green-700 "}`}
        >
          {clalculateStock(stock)}
        </span>
        <h2 className="font-semibold text-lg mt-3">{name}</h2>
        <p className="text-xs text-gray-400 mt-2">{category}</p>
        <div className="flex items-center justify-start gap-3 mt-2">
          <p className="font-semibold">{formatPrice(price)}</p>
          <span className="text-gray-400 text-sm line-through">{formatPrice(price)}</span>
        </div>
        <div className="flex items-center justify-between border-t border-t-gray-200 my-4 py-3">
          <p className="text-sm text-gray-400">{stock} units left</p>{" "}
          <Ellipsis className="text-gray-500" />
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
