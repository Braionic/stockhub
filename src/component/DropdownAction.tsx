import { Eye, Package, Pencil, Trash } from "lucide-react";
import React from "react";

const DropedownAction = () => {
  return (
    <ul
      className={`border [&>li]:cursor-pointer border-green-500 text-gray-500 px-2 [&>li:last-child]:text-red-500 py-2 rounded-lg bg-white text-xs space-y-1 `}
    >
      <li className="flex items-center gap-1 hover:text-green-500">
        <Eye size={15} /> View details
      </li>
      <li className="flex items-center gap-1 hover:text-green-300">
        <Pencil size={15} />
        Edit Product
      </li>
      <li className="flex items-center gap-1 hover:text-green-500">
        <Package size={15} />
        Update Stock
      </li>
      <li className="flex items-center gap-1 border-t border-t-gray-300 pt-3 hover:text-green-700">
        <Trash size={15} />
        Delete product
      </li>
    </ul>
  );
};

export default DropedownAction;
