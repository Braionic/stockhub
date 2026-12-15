import { Ellipsis } from "lucide-react";

import type { Product } from "../utils/data";
import { calculateStock, formatPrice } from "../utils/helperFunction";
import DropedownAction from "./DropedownAction";

const ProductCard = ({
  name,
  category,
  price,
  stock,
  oldPrice,
  image,
  id,
  isOpen,
  handleProductOptionClick,
}: Product) => {
  const stockStyling = {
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

  return (
    <div className="group flex flex-col w-full  rounded-xl border bg-white border-gray-200 shadow-sm">
      <div className="overflow-hidden rounded-t-xl">
        <img
          src={image}
          alt={name}
          className="w-full object-cover aspect-4/3 transition-transform group-hover:scale-110 duration-300 group-active:scale-102"
        />
      </div>
      <div className="flex flex-1 flex-col p-3 bg-white border-t border-gray-200">
        <span
          className={`inline-block self-start mt-2 rounded-lg p-1 text-xs ${stockStyling[calculateStock(stock)].className}`}
        >
          {stockStyling[calculateStock(stock)].label}
        </span>
        <h2 className="font-semibold text-lg mt-3 line-clamp-2 group-hover:text-gray-500">{name}</h2>
        <p className="text-xs text-gray-400 mt-2">{category}</p>
        <div className="flex items-center justify-start gap-3 mt-2">
          <p className="font-semibold">{formatPrice(price)}</p>
          {oldPrice !== undefined && (
            <span className="text-sm text-gray-400 line-through">
              {formatPrice(oldPrice)}
            </span>
          )}
        </div>
        {/* card footer*/}
        <div className="flex items-center justify-between border-t border-t-gray-200 mt-auto py-3 relative">
          <p className="text-sm text-gray-400">{`${stock} units left`}</p>
          <button
            className="text-gray-500 cursor-pointer"
            aria-label={name}
            onClick={() => handleProductOptionClick?.(id)}
          >
            <Ellipsis />
          </button>
          {isOpen && (
            <div className={`absolute top-full right-0 `}>
              <DropedownAction />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
