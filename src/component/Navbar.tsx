
import {
  ShoppingBag,
  Bell,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

import NavDropdown from "./NavDropdown";
import { useState } from "react";

const Navbar = () => {
  const [profileDropdown, setProfileDropdown] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleProfileToggle = () => {
    setProfileDropdown(prev => !prev);
    setIsOpen(false);
  };

  const handleMenuToggle = () => {
    setIsOpen(prev => !prev);
    setProfileDropdown(false);
  };

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 shadow-sm sm:px-6">

      {/* Logo */}
      <div className="flex items-center gap-2">

        <button
          type="button"
          className="cursor-pointer md:hidden"
          onClick={handleMenuToggle}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X /> : <Menu />}
        </button>

        <div className="rounded-lg bg-green-500 p-2">
          <ShoppingBag className="size-5 text-white" />
        </div>

        <h3 className="text-base font-bold text-gray-900 sm:text-lg">
          StockHub
        </h3>
      </div>

      {/* Navigation */}
      <nav
        className={`absolute inset-x-0 top-full border-b border-gray-200 bg-white shadow-sm md:static md:border-0 md:shadow-none ${
          isOpen ? "block" : "hidden"
        } md:block`}
      >
        <ul className="flex flex-col gap-2 p-4 text-sm font-medium md:flex-row md:items-center md:gap-6 md:p-0">

          <li>
            <a
              href="#dashboard"
              onClick={() => setIsOpen(false)}
              className="block rounded-md p-2 text-green-600 hover:bg-green-50 md:p-0"
            >
              Dashboard
            </a>
          </li>

          <li>
            <a
              href="#products"
              onClick={() => setIsOpen(false)}
              className="block rounded-md p-2 text-gray-600 hover:text-green-600 md:p-0"
            >
              Products
            </a>
          </li>

          <li>
            <a
              href="#orders"
              onClick={() => setIsOpen(false)}
              className="block rounded-md p-2 text-gray-600 hover:text-green-600 md:p-0"
            >
              Orders
            </a>
          </li>

        </ul>
      </nav>

      {/* Profile section */}
      <div className="flex shrink-0 items-center gap-3 sm:gap-4">

        <button
          type="button"
          aria-label="3 notifications"
          className="relative cursor-pointer"
        >
          <Bell className="size-6 text-gray-600" />

          <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-red-500 text-xs text-white">
            3
          </span>
        </button>

        <div className="relative">
          <button
            type="button"
            onClick={handleProfileToggle}
            aria-label="Account options"
            aria-expanded={profileDropdown}
            className="flex cursor-pointer items-center gap-1"
          >
            <span className="flex size-8 items-center justify-center rounded-full bg-green-100 text-sm font-semibold text-green-700">
              AD
            </span>

            <ChevronDown
              className={`size-4 text-gray-500 transition-transform duration-200 ${
                profileDropdown ? "rotate-180" : "rotate-0"
              }`}
            />
          </button>

          {profileDropdown && <NavDropdown />}
        </div>

      </div>
    </header>
  );
};

export default Navbar;
