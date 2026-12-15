import React from "react";
import { dropdownListActions } from "../utils/data";

const DropedownAction = () => {
  return (
    <ul
      className={`border [&>li]:cursor-pointer border-green-500 text-gray-500 px-2 [&>li:last-child]:text-red-500 py-3 rounded-lg bg-white text-xs space-y-2`}
    >
      {dropdownListActions.map((list) => (
        <li
          key={list.id}
          className="hover:text-green-500 last:pt-4 last:mt-4 last:border-t-1 last:border-t-gray-300"
        >
          <button className={`flex items-center gap-1 focus-visible:ring-2 focus-visible:ring-green-500`}>
            <list.icon className="size-4 shrink-0" /> {list.label}
          </button>
        </li>
      ))}
    </ul>
  );
};

export default DropedownAction;
