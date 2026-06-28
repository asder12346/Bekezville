import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";
import logoUrl from "../assets/images/bekezville_logo_1782550107391.jpg";

export function Footer() {
  return (
    <footer className="bg-zinc-950 text-zinc-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 text-white">
              <img src={logoUrl} alt="Bekezville Logo" className="h-10 w-10 object-contain rounded-lg brightness-0 invert" referrerPolicy="no-referrer" />
              <span className="font-serif text-2xl font-semibold tracking-tight">Bekezville</span>
            </Link>
            <p className="text-sm text-zinc-400 max-w-xs">
              BekezVille Resources Ltd. RC - 1428728<br/>
              Your one-stop sure plug for everything property and real estate investment.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="text-zinc-400 hover:text-white transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="text-zinc-400 hover:text-white transition-colors"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="text-zinc-400 hover:text-white transition-colors"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="text-zinc-400 hover:text-white transition-colors"><Linkedin className="h-5 w-5" /></a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Properties</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/listings" className="hover:text-white transition-colors">All Listings</Link></li>
              <li><Link to="/listings?type=House" className="hover:text-white transition-colors">Houses</Link></li>
              <li><Link to="/listings?type=Condo" className="hover:text-white transition-colors">Condos</Link></li>
              <li><Link to="/listings?type=Apartment" className="hover:text-white transition-colors">Apartments</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link to="/sell" className="hover:text-white transition-colors">Sell with us</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Blog</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li>Headquarters in Lekki</li>
              <li>Lagos, Nigeria</li>
              <li>contact@bekezville.com</li>
              <li>+234 803-666-3555</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-zinc-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-zinc-500">
          <p>&copy; {new Date().getFullYear()} Bekezville - All rights reserved</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
