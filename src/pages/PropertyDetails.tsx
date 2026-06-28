import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { Bed, Bath, Square, MapPin, Check, Calendar, ArrowLeft, Phone, Mail, Heart, Plus, Loader2, CheckCircle2 } from "lucide-react";
import { MOCK_PROPERTIES, MOCK_AGENTS } from "../data/mockData";
import { useState, useEffect } from "react";
import { useProperty } from "../context/PropertyContext";
import { cn } from "../utils/cn";
import { Skeleton } from "../components/Skeleton";

export function PropertyDetails() {
  const { id } = useParams();
  const property = MOCK_PROPERTIES.find(p => p.id === id);
  const [activeImage, setActiveImage] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const { favorites, toggleFavorite, compareList, toggleCompare } = useProperty();
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, [id]);

  const handleSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-4">Property not found</h2>
          <Link to="/listings" className="text-zinc-600 hover:text-zinc-900 underline">Back to listings</Link>
        </div>
      </div>
    );
  }

  const agent = MOCK_AGENTS.find(a => a.id === property.agentId);
  const isFavorite = favorites.includes(property.id);
  const isComparing = compareList.some(p => p.id === property.id);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
          <div className="flex justify-between mb-8">
            <div className="w-2/3">
              <Skeleton className="h-12 w-3/4 mb-4" />
              <Skeleton className="h-6 w-1/2" />
            </div>
            <div className="w-1/3 text-right">
              <Skeleton className="h-12 w-1/2 ml-auto mb-2" />
              <Skeleton className="h-6 w-1/3 ml-auto" />
            </div>
          </div>
          <Skeleton className="w-full h-[60vh] rounded-2xl mb-16" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2 space-y-12">
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-48 w-full" />
            </div>
            <div className="space-y-8">
              <Skeleton className="h-96 w-full rounded-3xl" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pb-24">
      {/* Top Bar */}
      <div className="border-b border-zinc-100 bg-white sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link to="/listings" className="flex items-center text-sm font-medium text-zinc-500 hover:text-zinc-900 transition-colors">
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to search
          </Link>
          <div className="flex gap-3">
            <span className="bg-zinc-100 px-3 py-1 rounded-full text-xs font-semibold text-zinc-900">
              {property.status}
            </span>
            <span className="bg-zinc-900 px-3 py-1 rounded-full text-xs font-semibold text-white">
              {property.type}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-serif font-medium text-zinc-900 mb-4 tracking-tight">{property.title}</h1>
            <div className="flex items-center text-zinc-500 text-lg">
              <MapPin className="h-5 w-5 mr-2 flex-shrink-0" />
              <span>{property.address}, {property.city}, {property.state} {property.zip}</span>
            </div>
          </div>
          <div className="text-left md:text-right flex flex-col items-start md:items-end">
            <p className="text-4xl font-serif font-semibold text-zinc-900">₦{property.price.toLocaleString()}</p>
            <p className="text-zinc-500 mt-1 mb-4">Estimated ₦{(property.price * 0.005).toLocaleString()}/mo</p>
            <div className="flex gap-3">
              <button 
                onClick={() => toggleFavorite(property.id)}
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-200 text-sm font-medium hover:bg-zinc-50 transition-colors"
              >
                <Heart className={cn("h-4 w-4", isFavorite ? "fill-red-500 text-red-500" : "text-zinc-600")} />
                {isFavorite ? "Saved" : "Save"}
              </button>
              <button 
                onClick={() => toggleCompare(property)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium transition-colors",
                  isComparing ? "bg-zinc-900 border-zinc-900 text-white" : "border-zinc-200 text-zinc-900 hover:bg-zinc-50"
                )}
              >
                {isComparing ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4 text-zinc-600" />}
                {isComparing ? "Comparing" : "Compare"}
              </button>
            </div>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-16 h-[60vh] min-h-[400px]">
          <div className="md:col-span-3 rounded-2xl overflow-hidden relative group">
            <img 
              src={property.images[activeImage]} 
              alt={property.title} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="hidden md:flex flex-col gap-4 overflow-y-auto pr-2 custom-scrollbar">
            {property.images.map((img, idx) => (
              <button 
                key={idx}
                onClick={() => setActiveImage(idx)}
                className={`relative rounded-xl overflow-hidden h-32 flex-shrink-0 ${activeImage === idx ? 'ring-2 ring-zinc-900 ring-offset-2' : 'opacity-70 hover:opacity-100 transition-opacity'}`}
                aria-label={`View image ${idx + 1}`}
              >
                <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Key Specs */}
            <div className="flex flex-wrap gap-8 py-6 border-y border-zinc-100">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-zinc-50 rounded-xl"><Bed className="h-6 w-6 text-zinc-900" /></div>
                <div>
                  <p className="text-2xl font-semibold text-zinc-900">{property.beds}</p>
                  <p className="text-sm text-zinc-500 font-medium">Bedrooms</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-zinc-50 rounded-xl"><Bath className="h-6 w-6 text-zinc-900" /></div>
                <div>
                  <p className="text-2xl font-semibold text-zinc-900">{property.baths}</p>
                  <p className="text-sm text-zinc-500 font-medium">Bathrooms</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-zinc-50 rounded-xl"><Square className="h-6 w-6 text-zinc-900" /></div>
                <div>
                  <p className="text-2xl font-semibold text-zinc-900">{property.sqft.toLocaleString()}</p>
                  <p className="text-sm text-zinc-500 font-medium">Square Feet</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <h2 className="text-2xl font-serif font-medium text-zinc-900 mb-4">About this home</h2>
              <p className="text-zinc-600 leading-relaxed text-lg">{property.description}</p>
            </div>

            {/* Amenities */}
            <div>
              <h2 className="text-2xl font-serif font-medium text-zinc-900 mb-6">Amenities & Features</h2>
              <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                {property.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="bg-zinc-100 p-1 rounded-full"><Check className="h-4 w-4 text-zinc-900" /></div>
                    <span className="text-zinc-700">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Neighborhood */}
            <div>
              <h2 className="text-2xl font-serif font-medium text-zinc-900 mb-4">Neighborhood</h2>
              <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-100">
                <p className="text-zinc-600 leading-relaxed">{property.neighborhoodNotes}</p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Schedule Form */}
            <div className="bg-white p-8 rounded-3xl border border-zinc-200 shadow-xl shadow-zinc-200/20 sticky top-40">
              <h3 className="text-xl font-semibold text-zinc-900 mb-6">Schedule a Tour</h3>
              
              {isSuccess ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center" role="alert">
                  <CheckCircle2 className="h-10 w-10 text-emerald-500 mx-auto mb-3" />
                  <h4 className="text-lg font-semibold text-zinc-900 mb-1">Tour Requested!</h4>
                  <p className="text-sm text-zinc-600">The agent will contact you shortly to confirm the time.</p>
                </div>
              ) : (
                <form className="space-y-4" onSubmit={handleSchedule}>
                  <div>
                    <label htmlFor="tourDate" className="block text-sm font-medium text-zinc-700 mb-1.5">Date <span className="text-red-500" aria-hidden="true">*</span></label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-400" />
                      <input 
                        id="tourDate"
                        type="date" 
                        required
                        aria-required="true"
                        className="w-full pl-10 pr-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-zinc-900" 
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="tourName" className="block text-sm font-medium text-zinc-700 mb-1.5">Name <span className="text-red-500" aria-hidden="true">*</span></label>
                    <input 
                      id="tourName"
                      type="text" 
                      placeholder="Your name" 
                      required
                      aria-required="true"
                      className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-zinc-900" 
                    />
                  </div>
                  <div>
                    <label htmlFor="tourEmail" className="block text-sm font-medium text-zinc-700 mb-1.5">Email <span className="text-red-500" aria-hidden="true">*</span></label>
                    <input 
                      id="tourEmail"
                      type="email" 
                      placeholder="you@example.com" 
                      required
                      aria-required="true"
                      className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-zinc-900" 
                    />
                  </div>
                  <div>
                    <label htmlFor="tourPhone" className="block text-sm font-medium text-zinc-700 mb-1.5">Phone</label>
                    <input 
                      id="tourPhone"
                      type="tel" 
                      placeholder="(555) 000-0000" 
                      className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-zinc-900" 
                    />
                  </div>
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-zinc-900 text-white py-4 rounded-xl font-medium hover:bg-zinc-800 transition-colors mt-2 flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="animate-spin h-5 w-5 mr-2" />
                        Requesting...
                      </>
                    ) : (
                      "Request Tour"
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Agent Info */}
            {agent && (
              <div className="bg-zinc-50 p-6 rounded-3xl border border-zinc-100">
                <h3 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-4">Listed By</h3>
                <div className="flex items-center gap-4 mb-4">
                  <img src={agent.image} alt={agent.name} className="w-16 h-16 rounded-full object-cover" referrerPolicy="no-referrer" />
                  <div>
                    <p className="font-semibold text-zinc-900">{agent.name}</p>
                    <p className="text-sm text-zinc-500">{agent.title}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <a href={`tel:${agent.phone}`} className="flex items-center text-sm text-zinc-600 hover:text-zinc-900 transition-colors">
                    <Phone className="h-4 w-4 mr-2" /> {agent.phone}
                  </a>
                  <a href={`mailto:${agent.email}`} className="flex items-center text-sm text-zinc-600 hover:text-zinc-900 transition-colors">
                    <Mail className="h-4 w-4 mr-2" /> {agent.email}
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
