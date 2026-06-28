import { useProperty } from '../context/PropertyContext';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';

export function CompareBar() {
  const { compareList, removeFromCompare, clearCompare } = useProperty();

  if (compareList.length === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-zinc-200 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-50 p-4 transform transition-transform">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 custom-scrollbar">
          <span className="font-medium text-zinc-900 whitespace-nowrap">Compare ({compareList.length}/3)</span>
          {compareList.map(p => (
            <div key={p.id} className="flex items-center bg-zinc-50 border border-zinc-200 rounded-lg p-2 gap-3 min-w-[200px]">
              <img src={p.images[0]} alt={p.title} className="w-10 h-10 rounded object-cover" referrerPolicy="no-referrer" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-zinc-900 truncate">{p.title}</p>
                <p className="text-xs text-zinc-500">${p.price.toLocaleString()}</p>
              </div>
              <button 
                onClick={() => removeFromCompare(p.id)} 
                className="text-zinc-400 hover:text-zinc-900 p-1"
                aria-label={`Remove ${p.title} from comparison`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <button 
            onClick={clearCompare} 
            className="text-sm font-medium text-zinc-500 hover:text-zinc-900 px-4 py-2"
          >
            Clear All
          </button>
          <Link 
            to="/compare" 
            className="bg-zinc-900 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-zinc-800 transition-colors whitespace-nowrap"
          >
            Compare Properties
          </Link>
        </div>
      </div>
    </div>
  );
}
