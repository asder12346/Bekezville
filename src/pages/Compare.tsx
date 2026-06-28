import { useProperty } from '../context/PropertyContext';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check, X } from 'lucide-react';

export function Compare() {
  const { compareList, removeFromCompare } = useProperty();

  if (compareList.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-zinc-50">
        <h2 className="text-2xl font-serif font-medium text-zinc-900 mb-4">No properties to compare</h2>
        <Link to="/listings" className="text-zinc-600 hover:text-zinc-900 underline">Browse listings</Link>
      </div>
    );
  }

  const allAmenities = Array.from(new Set(compareList.flatMap(p => p.amenities))).sort();

  return (
    <div className="min-h-screen bg-white pt-8 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link to="/listings" className="inline-flex items-center text-sm font-medium text-zinc-500 hover:text-zinc-900 transition-colors mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to listings
          </Link>
          <h1 className="text-4xl font-serif font-medium text-zinc-900 tracking-tight">Compare Properties</h1>
        </div>

        <div className="overflow-x-auto pb-8 custom-scrollbar">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr>
                <th className="p-4 border-b border-zinc-200 w-1/4 bg-zinc-50/50"></th>
                {compareList.map(p => (
                  <th key={p.id} className="p-4 border-b border-zinc-200 w-1/4 align-top relative">
                    <button 
                      onClick={() => removeFromCompare(p.id)}
                      className="absolute top-6 right-6 p-1.5 bg-white/90 backdrop-blur-sm rounded-full shadow-sm border border-zinc-200 text-zinc-500 hover:text-zinc-900 z-10"
                      aria-label={`Remove ${p.title} from comparison`}
                    >
                      <X className="h-4 w-4" />
                    </button>
                    <img src={p.images[0]} alt={p.title} className="w-full aspect-[4/3] object-cover rounded-xl mb-4" referrerPolicy="no-referrer" />
                    <h3 className="text-lg font-semibold text-zinc-900 mb-1">{p.title}</h3>
                    <p className="text-2xl font-serif text-zinc-900 mb-2">₦{p.price.toLocaleString()}</p>
                    <p className="text-sm text-zinc-500 mb-4">{p.address}, {p.city}</p>
                    <Link to={`/property/${p.id}`} className="block w-full text-center bg-zinc-100 text-zinc-900 px-4 py-2 rounded-lg text-sm font-medium hover:bg-zinc-200 transition-colors">
                      View Details
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              <tr>
                <td className="p-4 font-medium text-zinc-900 bg-zinc-50/50">Property Type</td>
                {compareList.map(p => <td key={p.id} className="p-4 text-zinc-600">{p.type}</td>)}
              </tr>
              <tr>
                <td className="p-4 font-medium text-zinc-900 bg-zinc-50/50">Status</td>
                {compareList.map(p => <td key={p.id} className="p-4 text-zinc-600">{p.status}</td>)}
              </tr>
              <tr>
                <td className="p-4 font-medium text-zinc-900 bg-zinc-50/50">Bedrooms</td>
                {compareList.map(p => <td key={p.id} className="p-4 text-zinc-600">{p.beds}</td>)}
              </tr>
              <tr>
                <td className="p-4 font-medium text-zinc-900 bg-zinc-50/50">Bathrooms</td>
                {compareList.map(p => <td key={p.id} className="p-4 text-zinc-600">{p.baths}</td>)}
              </tr>
              <tr>
                <td className="p-4 font-medium text-zinc-900 bg-zinc-50/50">Square Feet</td>
                {compareList.map(p => <td key={p.id} className="p-4 text-zinc-600">{p.sqft.toLocaleString()} sqft</td>)}
              </tr>
              <tr>
                <td className="p-4 font-medium text-zinc-900 bg-zinc-50/50">Price per sqft</td>
                {compareList.map(p => <td key={p.id} className="p-4 text-zinc-600">₦{Math.round(p.price / (p.sqft || 1)).toLocaleString()}</td>)}
              </tr>
              <tr>
                <td className="p-4 font-medium text-zinc-900 bg-zinc-50/50 pt-8 pb-4" colSpan={compareList.length + 1}>
                  Amenities
                </td>
              </tr>
              {allAmenities.map(amenity => (
                <tr key={amenity}>
                  <td className="p-4 text-zinc-600 bg-zinc-50/50">{amenity}</td>
                  {compareList.map(p => (
                    <td key={p.id} className="p-4 text-center">
                      {p.amenities.includes(amenity) ? (
                        <Check className="h-5 w-5 text-emerald-600 mx-auto" />
                      ) : (
                        <span className="text-zinc-300">-</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
