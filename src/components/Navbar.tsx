import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

// Header Component
export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full h-18 md:h-36 z-50 backdrop-blur-sm bg-gradient-to-b from-black to-transparent">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Link to="/">
          <img
            className="w-12 h-12 md:w-20 md:h-20 md:absolute md:left-[105px] md:top-[40px]"
            src="logo.png"
            alt="Logo"
          />
          </Link>
        </div>

        <nav className="hidden md:flex items-center space-x-8">
          <a
            href="/invest"
            className="w-24 left-[666px] top-[69px] absolute justify-start text-white text-xl font-medium font-['Arial']"
          >
            Invest
          </a>
          <a
            href="/about"
            className="w-32 left-[766px] top-[69px] absolute justify-start text-white text-xl font-medium font-['Arial']"
          >
            About us
          </a>
          <a
            href="/contact"
            className="w-40 left-[907px] top-[69px] absolute justify-start text-white text-xl font-medium font-['Arial']"
          >
            Contact Us
          </a>
          <a
            href="/login"
            className="w-24 left-[1073px] top-[66px] absolute justify-start text-white text-2xl font-medium font-['Arial']"
          >
            Sign In
          </a>
        </nav>
        <a
          href="/signup"
          className="hidden md:block bg-green-500 w-32 left-[1233px] top-[61px] text-black px-6 py-1 rounded-2xl font-semibold hover:bg-green-400 transition-colors absolute text-center justify-start text-white text-xl font-medium font-['Arial']"
        >
          Register
        </a>

        <button
          className="md:hidden text-white ml-auto"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-black bg-opacity-90 text-white flex flex-col items-center space-y-6 py-6">
          <a href="/invest" className="text-lg font-medium">
            Invest
          </a>
          <a href="/about" className="text-lg font-medium">
            About Us
          </a>
          <a href="/contact" className="text-lg font-medium">
            Contact Us
          </a>
          <a href="/login" className="text-lg font-medium">
            Sign In
          </a>
          <a
            href="/signup"
            className="bg-green-500 text-white px-6 py-2 rounded-2xl font-semibold hover:bg-green-400 transition-colors"
          >
            Register
          </a>
        </div>
      )}
    </header>
  );
};
