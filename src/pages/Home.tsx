import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Search, MapPin, Home as HomeIcon, Key } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { MOCK_PROPERTIES } from "../data/mockData";
import { PropertyCard } from "../components/PropertyCard";

export function Home() {
  const featuredProperties = MOCK_PROPERTIES.slice(0, 3);
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/listings?city=${encodeURIComponent(searchQuery)}`);
    } else {
      navigate('/listings');
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/seed/luxuryhome/1920/1080"
            alt="Luxury Home"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-zinc-900/40" />
        </div>
        
        <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-serif font-medium text-white mb-6 tracking-tight"
          >
            Welcome to <br className="hidden md:block" />
            <span className="italic">Bekezville</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-zinc-200 mb-10 max-w-2xl mx-auto font-light"
          >
            Your one-stop sure plug for everything property and real estate investment
          </motion.p>

          <motion.form 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            onSubmit={handleSearch}
            className="bg-white p-2 rounded-full shadow-2xl flex items-center max-w-2xl mx-auto"
          >
            <div className="flex-1 flex items-center px-4">
              <MapPin className="h-5 w-5 text-zinc-400 mr-2" />
              <input
                type="text"
                placeholder="Search by city, neighborhood, or ZIP..."
                className="w-full bg-transparent border-none focus:ring-0 text-zinc-900 placeholder-zinc-500 py-3 outline-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button 
              type="submit"
              className="bg-zinc-900 text-white px-8 py-3.5 rounded-full font-medium hover:bg-zinc-800 transition-colors flex items-center"
            >
              <Search className="h-4 w-4 mr-2" />
              Search
            </button>
          </motion.form>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-zinc-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <HomeIcon className="h-8 w-8 text-zinc-900" />
              </div>
              <h3 className="text-xl font-semibold text-zinc-900 mb-3">Curated Properties</h3>
              <p className="text-zinc-500 leading-relaxed">We handpick every property in our portfolio to ensure it meets our rigorous standards of luxury and design.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-zinc-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Key className="h-8 w-8 text-zinc-900" />
              </div>
              <h3 className="text-xl font-semibold text-zinc-900 mb-3">Exclusive Access</h3>
              <p className="text-zinc-500 leading-relaxed">Gain access to off-market listings and private showings before properties hit the public market.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-zinc-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Search className="h-8 w-8 text-zinc-900" />
              </div>
              <h3 className="text-xl font-semibold text-zinc-900 mb-3">Expert Guidance</h3>
              <p className="text-zinc-500 leading-relaxed">Our seasoned agents provide unparalleled market insights and negotiation expertise.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="py-24 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-serif font-medium text-zinc-900 mb-4 tracking-tight">Featured Properties</h2>
              <p className="text-zinc-500 text-lg">Explore our handpicked selection of premium real estate.</p>
            </div>
            <Link to="/listings" className="hidden md:flex items-center text-zinc-900 font-medium hover:text-zinc-600 transition-colors">
              View all properties <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
          
          <div className="mt-10 text-center md:hidden">
            <Link to="/listings" className="inline-flex items-center text-zinc-900 font-medium hover:text-zinc-600 transition-colors">
              View all properties <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-serif font-medium text-zinc-900 mb-12 text-center tracking-tight">What Our Clients Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-zinc-50 p-8 rounded-2xl">
              <p className="text-zinc-600 mb-6 italic">"At first, I didn’t trust agents because many had disappointed me. But this agent was different. They helped me find a nice 3-bedroom flat in Lekki that fit my budget. Everything went smoothly. I now tell my friends to use them too."</p>
              <div>
                <p className="font-semibold text-zinc-900">Chinedu Okafor</p>
                <p className="text-zinc-500 text-sm">Lekki, Lagos - Home buyer</p>
              </div>
            </div>
            <div className="bg-zinc-50 p-8 rounded-2xl">
              <p className="text-zinc-600 mb-6 italic">"I’m always busy with work, so I needed someone who could handle everything. This agent listened to what I wanted and showed me only good houses. In less than one week, I got a lovely duplex in Ikeja GRA. No stress at all!"</p>
              <div>
                <p className="font-semibold text-zinc-900">Aisha Bello</p>
                <p className="text-zinc-500 text-sm">Ikeja GRA, Lagos - Home buyer</p>
              </div>
            </div>
            <div className="bg-zinc-50 p-8 rounded-2xl">
              <p className="text-zinc-600 mb-6 italic">"Before I met them, I was tired of agents wasting my time. But this one was honest and professional. I found a clean, serviced apartment in Ajah and they helped me with all the documents. Very good service"</p>
              <div>
                <p className="font-semibold text-zinc-900">Tunde Adebayo</p>
                <p className="text-zinc-500 text-sm">Ajah, Lagos - Home buyer</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
