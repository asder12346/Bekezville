/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { Listings } from "./pages/Listings";
import { PropertyDetails } from "./pages/PropertyDetails";
import { Agents } from "./pages/Agents";
import { Contact } from "./pages/Contact";
import { Compare } from "./pages/Compare";
import { About } from "./pages/About";
import { Sell } from "./pages/Sell";
import { Blog } from "./pages/Blog";
import { PropertyProvider } from "./context/PropertyContext";
import { CompareBar } from "./components/CompareBar";

export default function App() {
  return (
    <PropertyProvider>
      <Router>
        <div className="flex flex-col min-h-screen font-sans text-zinc-900">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/listings" element={<Listings />} />
              <Route path="/property/:id" element={<PropertyDetails />} />
              <Route path="/agents" element={<Agents />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/compare" element={<Compare />} />
              <Route path="/about" element={<About />} />
              <Route path="/sell" element={<Sell />} />
              <Route path="/blog" element={<Blog />} />
            </Routes>
          </main>
          <Footer />
          <CompareBar />
        </div>
      </Router>
    </PropertyProvider>
  );
}
