import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "motion/react";
import { Search, SlidersHorizontal, Map as MapIcon, LayoutGrid } from "lucide-react";
import { MOCK_PROPERTIES } from "../data/mockData";
import { PropertyCard } from "../components/PropertyCard";
import { PropertyCardSkeleton } from "../components/Skeleton";

export function Listings() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [view, setView] = useState<"grid" | "map">("grid");
  const [isLoading, setIsLoading] = useState(true);
  
  const initialCity = searchParams.get("city") || "";
  const initialType = searchParams.get("type") || "";
  const initialStatus = searchParams.get("status") || "";

  const [city, setCity] = useState(initialCity);
  const [type, setType] = useState(initialType);
  const [status, setStatus] = useState(initialStatus);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [beds, setBeds] = useState("");

  useEffect(() => {
    // Simulate network request
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const filteredProperties = useMemo(() => {
    return MOCK_PROPERTIES.filter((p) => {
      if (city && !p.city.toLowerCase().includes(city.toLowerCase())) return false;
      if (type && p.type !== type) return false;
      if (status && p.status !== status) return false;
      if (minPrice && p.price < parseInt(minPrice)) return false;
      if (maxPrice && p.price > parseInt(maxPrice)) return false;
      if (beds && p.beds < parseInt(beds)) return false;
      return true;
    });
  }, [city, type, status, minPrice, maxPrice, beds]);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;
  const totalPages = Math.ceil(filteredProperties.length / itemsPerPage);
  const paginatedProperties = filteredProperties.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="min-h-screen bg-zinc-50 pt-8 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Filters */}
        <div className="mb-8">
          <h1 className="text-4xl font-serif font-medium text-zinc-900 mb-8 tracking-tight">Search Properties</h1>
          
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-zinc-100">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label htmlFor="city-search" className="block text-sm font-medium text-zinc-700 mb-1.5">Location</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                  <input
                    id="city-search"
                    type="text"
                    placeholder="City, neighborhood..."
                    className="w-full pl-10 pr-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent transition-all"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="property-type" className="block text-sm font-medium text-zinc-700 mb-1.5">Property Type</label>
                <select
                  id="property-type"
                  className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent transition-all appearance-none"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                >
                  <option value="">All Types</option>
                  <option value="House">House</option>
                  <option value="Apartment">Apartment</option>
                  <option value="Condo">Condo</option>
                  <option value="Townhouse">Townhouse</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1.5">Price Range</label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    placeholder="Min"
                    aria-label="Minimum price"
                    className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent transition-all"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                  />
                  <span className="text-zinc-400">-</span>
                  <input
                    type="number"
                    placeholder="Max"
                    aria-label="Maximum price"
                    className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent transition-all"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="beds-filter" className="block text-sm font-medium text-zinc-700 mb-1.5">Beds</label>
                <select
                  id="beds-filter"
                  className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-zinc-900 focus:border-transparent transition-all appearance-none"
                  value={beds}
                  onChange={(e) => setBeds(e.target.value)}
                >
                  <option value="">Any</option>
                  <option value="1">1+ Beds</option>
                  <option value="2">2+ Beds</option>
                  <option value="3">3+ Beds</option>
                  <option value="4">4+ Beds</option>
                  <option value="5">5+ Beds</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Results Header */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-zinc-600">
            {isLoading ? "Searching properties..." : (
              <>Showing <span className="font-semibold text-zinc-900">{filteredProperties.length}</span> properties</>
            )}
          </p>
          <div className="flex items-center bg-white rounded-lg p-1 border border-zinc-200">
            <button
              onClick={() => setView("grid")}
              className={`p-2 rounded-md transition-colors ${view === "grid" ? "bg-zinc-100 text-zinc-900" : "text-zinc-500 hover:text-zinc-900"}`}
              aria-label="Grid view"
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setView("map")}
              className={`p-2 rounded-md transition-colors ${view === "map" ? "bg-zinc-100 text-zinc-900" : "text-zinc-500 hover:text-zinc-900"}`}
              aria-label="Map view"
            >
              <MapIcon className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Content Area */}
        {view === "grid" ? (
          <>
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {Array.from({ length: 6 }).map((_, i) => (
                  <PropertyCardSkeleton key={i} />
                ))}
              </div>
            ) : paginatedProperties.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {paginatedProperties.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            ) : (
              <div className="text-center py-24 bg-white rounded-2xl border border-zinc-100">
                <Search className="h-12 w-12 text-zinc-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-zinc-900 mb-2">No properties found</h3>
                <p className="text-zinc-500">Try adjusting your search criteria to find what you're looking for.</p>
              </div>
            )}

            {/* Pagination */}
            {!isLoading && totalPages > 1 && (
              <div className="mt-12 flex justify-center gap-2">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-medium transition-colors ${
                      currentPage === i + 1
                        ? "bg-zinc-900 text-white"
                        : "bg-white text-zinc-600 hover:bg-zinc-100 border border-zinc-200"
                    }`}
                    aria-label={`Page ${i + 1}`}
                    aria-current={currentPage === i + 1 ? "page" : undefined}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="bg-white rounded-2xl border border-zinc-200 h-[600px] flex items-center justify-center overflow-hidden relative">
            <img 
              src="https://picsum.photos/seed/map/1200/800?blur=2" 
              alt="Map Placeholder" 
              className="absolute inset-0 w-full h-full object-cover opacity-50"
              referrerPolicy="no-referrer"
            />
            <div className="relative z-10 bg-white/90 backdrop-blur-md p-6 rounded-xl shadow-lg text-center max-w-sm">
              <MapIcon className="h-10 w-10 text-zinc-900 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-zinc-900 mb-2">Interactive Map View</h3>
              <p className="text-zinc-500 text-sm">Map integration would go here. Showing {filteredProperties.length} properties in the current viewport.</p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
