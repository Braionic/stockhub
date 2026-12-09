import type { Product } from "../utils/data";
import { clalculateStock, formatPrice } from "../utils/helperFunction";

const ProductCard2 = ({ name, price, stock, oldPrice, image }: Product) => {
  return (
    <div className="w-full max-w-sm rounded-xl border border-gray-200 bg-white p-6 shadow-xl mx-auto">
      <img
        src={image}
        alt="Wireless Headphones"
        className="w-full  aspect-[4/3] rounded-lg object-cover"
      />
      <p className="mt-4 text-xs font-semibold uppercase text-green-600">
        {clalculateStock(stock)}
      </p>
      <h2 className="mt-2 text-2xl font-bold text-gray-900">
        {name}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-gray-500 line-clamp-2">
        Premium wireless headphones with active noise cancellation and
        long-lasting battery life.
      </p>
      <p className="mt-4 text-2xl font-bold text-gray-900">{formatPrice(price)}</p>{" "}
      <p className="line-through"> {oldPrice}</p>
      <button className="mt-4 w-full rounded-lg bg-blue-600 px-4 py-3 font-medium text-white hover:bg-green-700">
        View Product
      </button>
    </div>
  );
};

export default ProductCard2