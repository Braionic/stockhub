import { Ellipsis } from "lucide-react";
import React from "react";

const ProductCard = () => {
  return (
    <div className="w-full max-w-sm rounded-xl mx-auto border border-gray-200 shadow-lg overflow-hidden">
      <img
        src="./headphone.jpeg"
        alt="headphone"
        className="object-cover aspect-4/3 rounded-lg"
      />
      <div className="p-3 bg-white border-t border-gray-200">
        <span className="inline-block mt-2 rounded-lg p-1 text-xs bg-green-200 text-green-700">
          In stock
        </span>
        <h2 className="font-semibold text-lg mt-3">Wireless Headphones</h2>
        <p className="text-xs text-gray-400 mt-2">Electronics</p>
        <div className="flex items-center justify-start gap-3 mt-2">
          <p className="font-semibold">N45,000</p>
          <span className="text-gray-400 text-sm line-through">N55,000</span>
        </div>
        <div className="flex items-center justify-between border-t border-t-gray-200 my-4 py-3">
          <p className="text-sm text-gray-400">3 units left</p>{" "}
          <Ellipsis className="text-gray-500" />
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
