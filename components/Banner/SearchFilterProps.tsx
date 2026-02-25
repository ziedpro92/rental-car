'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Calendar, MapPin,X } from 'lucide-react';
import styles from "./Banner.module.css";
interface SearchFilterProps {
  onClose: () => void;
}

export const SearchFilter: React.FC<SearchFilterProps> = ({ onClose }) => {
  const [differentReturnLocation, setDifferentReturnLocation] = useState(false);
    const filterRef = useRef<HTMLDivElement>(null);

    const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    setFadeIn(true);

    const handleClickOutside = (event:any) => {
      if (filterRef.current && !filterRef.current.contains(event.target)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  return (
    <div
      ref={filterRef}
      className={`absolute top-full left-0 mt-4 bg-white rounded-xl shadow-2xl p-6 w-full sm:w-[600px] z-20 ${
        fadeIn ? 'fadeAnimation' : ''
      }`}
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-blue-800 w-150 text-lg font-semibold text-center">Find Your Perfect Car</h3>
        <button
          onClick={onClose}
          className="text-gray-500 hover:text-gray-800 focus:outline-none"
        >
          <X />
        </button>
      </div>
      
      <div className="space-y-4">
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700 mb-1">Pickup Location</label>
          <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
            <MapPin size={18} className="text-gray-400 mr-2" />
            <input 
              type="text" 
              placeholder="City, Airport, or Address"
              className="w-full focus:outline-none text-gray-700" 
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-1">Pickup Date</label>
            <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
              <Calendar size={18} className="text-gray-400 mr-2" />
              <input 
                type="date" 
                className="w-full focus:outline-none text-gray-700" 
              />
            </div>
          </div>
          
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-1">Return Date</label>
            <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
              <Calendar size={18} className="text-gray-400 mr-2" />
              <input 
                type="date" 
                className="w-full focus:outline-none text-gray-700" 
              />
            </div>
          </div>
        </div>
        
        <div className="flex items-center mb-2">
          <input 
            type="checkbox" 
            id="different-location" 
            checked={differentReturnLocation}
            onChange={() => setDifferentReturnLocation(!differentReturnLocation)}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label htmlFor="different-location" className="ml-2 block text-sm text-gray-700">
            Different return location
          </label>
        </div>
        
        {differentReturnLocation && (
          <div className="relative mt-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">Return Location</label>
            <div className="flex items-center border border-gray-300 rounded-lg px-3 py-2 focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500">
              <MapPin size={18} className="text-gray-400 mr-2" />
              <input 
                type="text" 
                placeholder="City, Airport, or Address"
                className="w-full focus:outline-none text-gray-700" 
              />
            </div>
          </div>
        )}
        
        <button
          type="submit"
          className={`${styles.scheduleButton} w-full justify-center mt-4`}  >
          Find Available Cars
        </button>
      </div>
    </div>
  );
};

export default SearchFilter;