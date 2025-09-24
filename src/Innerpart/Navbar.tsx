import { useState } from "react";
import { Menu, X, User } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { to: "/dashboard", label: "Dashboard" },
    { to: "/properties", label: "Properties" },
    { to: "/profile", label: "User Profile" },
  ];

  return (
    <header className="fixed top-0 w-full bg-black text-white z-50 shadow-[0_0_10px_2px_rgba(255,255,255,0.4)]">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">

        <div className="flex space-x-10">
        <Link to="/" className="flex">
          <img src="logo.png" alt="Logo" className="h-10 w-10 md:h-12 md:w-12" />
        </Link>

        <nav className="hidden md:flex space-x-8 mt-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `transition-colors hover:text-green-400 ${
                  isActive ? "text-green-500 font-semibold" : "text-gray-300"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        </div>


        <div className="hidden md:flex items-center">
          <Link
            to="/profile"
            className="flex items-center justify-center w-10 h-10 bg-white rounded-full hover:bg-gray-200 transition"
          >
            <User className="text-black" size={22} />
          </Link>
        </div>

        <button
          className="md:hidden text-white ml-auto"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-black bg-opacity-95 text-white flex flex-col items-center space-y-6 py-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `text-lg font-medium transition-colors hover:text-green-400 ${
                  isActive ? "text-green-500 font-semibold" : ""
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Link
            to="/profile"
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-center w-10 h-10 bg-white rounded-full hover:bg-gray-200 transition"
          >
            <User className="text-black" size={22} />
          </Link>
        </div>
      )}
    </header>
  );
};
