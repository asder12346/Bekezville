import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Property } from '../data/mockData';

interface PropertyContextType {
  favorites: string[];
  toggleFavorite: (id: string) => void;
  compareList: Property[];
  toggleCompare: (property: Property) => void;
  removeFromCompare: (id: string) => void;
  clearCompare: () => void;
}

const PropertyContext = createContext<PropertyContextType | undefined>(undefined);

export function PropertyProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [compareList, setCompareList] = useState<Property[]>([]);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fId => fId !== id) : [...prev, id]
    );
  };

  const toggleCompare = (property: Property) => {
    setCompareList(prev => {
      const exists = prev.some(p => p.id === property.id);
      if (exists) {
        return prev.filter(p => p.id !== property.id);
      }
      if (prev.length >= 3) {
        alert("You can only compare up to 3 properties at a time.");
        return prev;
      }
      return [...prev, property];
    });
  };

  const removeFromCompare = (id: string) => {
    setCompareList(prev => prev.filter(p => p.id !== id));
  };

  const clearCompare = () => setCompareList([]);

  return (
    <PropertyContext.Provider value={{
      favorites, toggleFavorite, compareList, toggleCompare, removeFromCompare, clearCompare
    }}>
      {children}
    </PropertyContext.Provider>
  );
}

export function useProperty() {
  const context = useContext(PropertyContext);
  if (context === undefined) {
    throw new Error('useProperty must be used within a PropertyProvider');
  }
  return context;
}
