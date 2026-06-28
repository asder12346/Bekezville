import { Bed, Bath, Square, MapPin, Heart, Plus, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { Property } from "../data/mockData";
import { useProperty } from "../context/PropertyContext";
import { cn } from "../utils/cn";

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const { favorites, toggleFavorite, compareList, toggleCompare } = useProperty();
  
  const isFavorite = favorites.includes(property.id);
  const isComparing = compareList.some(p => p.id === property.id);

  return (
    <div className="group block bg-white rounded-2xl overflow-hidden border border-zinc-100 shadow-sm hover:shadow-xl transition-all duration-300 relative">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Link to={`/property/${property.id}`} className="block w-full h-full">
          <img
            src={property.images[0]}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
        </Link>
        <div className="absolute top-4 left-4 flex gap-2 pointer-events-none">
          <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-zinc-900">
            {property.status}
          </span>
          <span className="bg-zinc-900/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-white">
            {property.type}
          </span>
        </div>
        
        {/* Action Buttons */}
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <button 
            onClick={(e) => { e.preventDefault(); toggleFavorite(property.id); }}
            className="p-2.5 bg-white/90 backdrop-blur-sm rounded-full text-zinc-900 hover:bg-white transition-colors shadow-sm"
            aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          >
            <Heart className={cn("h-4 w-4 transition-colors", isFavorite ? "fill-red-500 text-red-500" : "")} />
          </button>
          <button 
            onClick={(e) => { e.preventDefault(); toggleCompare(property); }}
            className={cn(
              "p-2.5 backdrop-blur-sm rounded-full transition-colors shadow-sm",
              isComparing ? "bg-zinc-900 text-white hover:bg-zinc-800" : "bg-white/90 text-zinc-900 hover:bg-white"
            )}
            aria-label={isComparing ? "Remove from compare" : "Add to compare"}
          >
            {isComparing ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          </button>
        </div>

        <Link to={`/property/${property.id}`} className="absolute bottom-4 left-4 right-4 block">
          <div className="bg-white/90 backdrop-blur-sm p-3 rounded-xl">
            <p className="text-2xl font-serif font-semibold text-zinc-900">
              ₦{property.price.toLocaleString()}
            </p>
          </div>
        </Link>
      </div>
      <Link to={`/property/${property.id}`} className="block p-6">
        <h3 className="text-lg font-semibold text-zinc-900 mb-2 truncate">{property.title}</h3>
        <div className="flex items-center text-zinc-500 text-sm mb-4">
          <MapPin className="h-4 w-4 mr-1 flex-shrink-0" />
          <span className="truncate">{property.address}, {property.city}, {property.state}</span>
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-zinc-100 text-sm text-zinc-600">
          <div className="flex items-center gap-1.5">
            <Bed className="h-4 w-4" />
            <span>{property.beds} Beds</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Bath className="h-4 w-4" />
            <span>{property.baths} Baths</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Square className="h-4 w-4" />
            <span>{property.sqft.toLocaleString()} sqft</span>
          </div>
        </div>
      </Link>
    </div>
  );
}
