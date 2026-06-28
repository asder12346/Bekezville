import { Link, useLocation } from "react-router-dom";
import { Menu, X, Heart } from "lucide-react";
import { useState } from "react";
import { cn } from "../utils/cn";
import { useProperty } from "../context/PropertyContext";
import logoUrl from "../assets/images/bekezville_logo_1782550107391.jpg";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { favorites } = useProperty();

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "Properties", path: "/listings" },
    { name: "Sell with us", path: "/sell" },
    { name: "Blog", path: "/blog" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <img src={logoUrl} alt="Bekezville Logo" className="h-10 w-10 object-contain rounded-lg" referrerPolicy="no-referrer" />
              <span className="font-serif text-2xl font-semibold text-zinc-900 tracking-tight">Bekezville</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-zinc-900",
                  location.pathname === link.path ? "text-zinc-900" : "text-zinc-500"
                )}
              >
                {link.name}
              </Link>
            ))}
            
            <div className="flex items-center gap-4 border-l border-zinc-200 pl-8">
              <Link 
                to="/listings" 
                className="relative p-2 text-zinc-500 hover:text-red-500 transition-colors"
                aria-label="Saved properties"
              >
                <Heart className={cn("h-5 w-5", favorites.length > 0 ? "fill-red-500 text-red-500" : "")} />
                {favorites.length > 0 && (
                  <span className="absolute top-0 right-0 bg-zinc-900 text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center border-2 border-white">
                    {favorites.length}
                  </span>
                )}
              </Link>
              <Link
                to="/contact"
                className="bg-gradient-to-r from-zinc-900 to-zinc-800 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:from-zinc-800 hover:to-zinc-700 transition-all duration-300 shadow-lg shadow-zinc-900/20 hover:shadow-xl hover:shadow-zinc-900/30 transform hover:-translate-y-0.5 whitespace-nowrap"
              >
                Schedule Consultation
              </Link>
            </div>
          </div>

          {/* Tablet & Mobile Right Side */}
          <div className="flex items-center lg:hidden gap-2 md:gap-4">
            <Link 
              to="/listings" 
              className="relative p-2 text-zinc-500 hover:text-red-500 transition-colors"
              aria-label="Saved properties"
            >
              <Heart className={cn("h-5 w-5", favorites.length > 0 ? "fill-red-500 text-red-500" : "")} />
              {favorites.length > 0 && (
                <span className="absolute top-0 right-0 bg-zinc-900 text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center border-2 border-white">
                  {favorites.length}
                </span>
              )}
            </Link>
            
            <Link
              to="/contact"
              className="hidden md:flex bg-gradient-to-r from-zinc-900 to-zinc-800 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:from-zinc-800 hover:to-zinc-700 transition-all duration-300 shadow-lg shadow-zinc-900/20 hover:shadow-xl hover:shadow-zinc-900/30 transform hover:-translate-y-0.5 whitespace-nowrap"
            >
              Schedule Consultation
            </Link>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-zinc-500 hover:text-zinc-900 focus:outline-none p-1 md:ml-2"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-b border-zinc-200">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "block px-3 py-3 rounded-md text-base font-medium",
                  location.pathname === link.path
                    ? "bg-zinc-50 text-zinc-900"
                    : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="mt-4 block w-full text-center md:hidden bg-gradient-to-r from-zinc-900 to-zinc-800 text-white px-6 py-3 rounded-xl text-base font-medium shadow-md"
            >
              Schedule Consultation
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
