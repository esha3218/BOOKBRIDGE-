import React, { useState, useEffect } from 'react';
import { MapPin, Library, Store, Navigation, Search, Info, CheckCircle2, Phone, Compass, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';

interface Place {
  id: number;
  name: string;
  type: 'library' | 'store' | 'ngo';
  distance: string;
  address: string;
  books: number;
  featuredBook: string;
  phone: string;
  topCoordinates: string; // % relative for maps pin placement
  leftCoordinates: string; // % relative for maps pin placement
}

export const MapsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [gpsSimulated, setGpsSimulated] = useState(false);

  const places: Place[] = [
    { 
      id: 1, 
      name: 'Central Public Library', 
      type: 'library', 
      distance: '1.2 km', 
      address: 'Main St, adjacent to Sector 4 Public Park', 
      books: 1200,
      featuredBook: 'High-School Mathematics (Rentals)',
      phone: '+91 98450 12345',
      topCoordinates: '24%',
      leftCoordinates: '35%'
    },
    { 
      id: 2, 
      name: 'Old Book Corner', 
      type: 'store', 
      distance: '0.8 km', 
      address: 'Market Lane Shop No 3, Bangalore', 
      books: 450,
      featuredBook: 'Data Science Handbook (2nd Hand)',
      phone: '+91 97410 88992',
      topCoordinates: '45%',
      leftCoordinates: '60%'
    },
    { 
      id: 3, 
      name: 'Academic Emporium', 
      type: 'store', 
      distance: '2.5 km', 
      address: 'University Road, Block A Campus', 
      books: 3000,
      featuredBook: 'UPSC Laxmikanth Polity & Geography Guides',
      phone: '+91 80234 56789',
      topCoordinates: '65%',
      leftCoordinates: '20%'
    },
    { 
      id: 4, 
      name: 'NGO Book Bank Hub', 
      type: 'ngo', 
      distance: '3.1 km', 
      address: 'Community Welfare Center Hall B', 
      books: 800,
      featuredBook: 'Physics H.C. Verma (Free for Underprivileged Students)',
      phone: '+91 99000 77112',
      topCoordinates: '75%',
      leftCoordinates: '55%'
    },
  ];

  const filteredPlaces = places.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.featuredBook.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSimulateGPS = () => {
    setGpsSimulated(true);
    setTimeout(() => {
      setGpsSimulated(false);
      alert('📍 GPS Coordinates ground calibrated! Showing closest portal: Old Book Corner (0.8 km)');
    }, 1500);
  };

  return (
    <div className="p-4 space-y-6 pb-24 bg-zinc-50 dark:bg-zinc-950 min-h-screen text-zinc-900 dark:text-zinc-50">
      <header className="space-y-2">
        <span className="text-emerald-500 text-xs font-bold uppercase tracking-widest bg-emerald-50 dark:bg-emerald-900/20 px-3 py-1 rounded-full inline-block">
          Hyper-Local Map Finder
        </span>
        <h1 className="text-3xl font-black tracking-tight text-zinc-950 dark:text-zinc-50">Map-Powered Book Discovery</h1>
        <p className="text-zinc-500 text-sm">
          Search for study guides or literature and immediately see bookstores, renting libraries, and peers with coordinate pins.
        </p>
      </header>

      {/* Main Map View & Listing Section Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Animated Simulated Map Canvas (Col 8) */}
        <div className="lg:col-span-8 bg-zinc-100 dark:bg-zinc-900 rounded-3xl relative overflow-hidden border border-zinc-200 dark:border-zinc-805 shadow-inner h-[50vh] min-h-[400px]">
          {/* Grid coordinates decorative background */}
          <div className="absolute inset-0 opacity-15 dark:opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#10b981 1.5px, transparent 1.5px)', backgroundSize: '24px 24px' }} />
          
          {/* Landmark lines */}
          <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
            <path d="M 0,150 Q 300,300 900,100" stroke="#10b981" strokeWidth="2" fill="none" />
            <path d="M 120,0 Q 250,450 600,600" stroke="#6366f1" strokeWidth="1.5" fill="none" />
          </svg>

          {/* User home coordinate */}
          <div className="absolute top-[50%] left-[45%] -translate-x-1/2 -translate-y-1/2 text-center z-10">
            <div className="w-5 h-5 bg-indigo-500 rounded-full flex items-center justify-center text-white ring-8 ring-indigo-500/20 animate-pulse">
              📍
            </div>
            <span className="bg-indigo-900 text-indigo-50 text-[8px] font-bold px-1.5 py-0.5 rounded-full uppercase mt-1 inline-block whitespace-nowrap">
              You (My Location)
            </span>
          </div>

          {/* Map interactive coordinate Pins */}
          {filteredPlaces.map((place) => (
            <button 
              key={place.id}
              onClick={() => setSelectedPlace(place)}
              className="absolute focus:outline-none transition-transform hover:scale-125 cursor-pointer z-10"
              style={{ top: place.topCoordinates, left: place.leftCoordinates }}
            >
              <div className="relative group/pin">
                <div className={cn(
                  "p-2.5 rounded-2xl shadow-xl flex items-center justify-center text-white",
                  place.type === 'library' ? "bg-blue-500" :
                  place.type === 'store' ? "bg-emerald-500" : "bg-orange-550 bg-amber-500"
                )}>
                  {place.type === 'library' ? <Library className="w-4 h-4" /> : <Store className="w-4 h-4" />}
                </div>

                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-40 bg-zinc-950 text-white p-2.5 rounded-xl text-[10px] leading-tight opacity-0 group-hover/pin:opacity-100 transition-opacity z-20 pointer-events-none shadow-2xl space-y-1 border border-zinc-800">
                  <p className="font-extrabold text-[11px] leading-none truncate">{place.name}</p>
                  <p className="opacity-75">{place.distance} away • {place.books} Books</p>
                  <p className="text-emerald-400 font-bold truncate">✨ {place.featuredBook}</p>
                </div>
              </div>
            </button>
          ))}

          {/* Map Controls */}
          <div className="absolute bottom-4 right-4 flex flex-col gap-2 z-20">
            <button 
              onClick={handleSimulateGPS}
              className="p-3.5 bg-white dark:bg-zinc-850 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-2xl shadow-xl transition-all text-emerald-500 flex items-center justify-center border border-zinc-200/80 dark:border-zinc-700 font-bold text-xs gap-2 cursor-pointer active:scale-95"
            >
              <Navigation className={cn("w-5 h-5", gpsSimulated && "animate-spin")} />
              <span>{gpsSimulated ? 'Calibrating...' : 'Simulate GPS'}</span>
            </button>
          </div>
        </div>

        {/* Detailed portal listings alongside (Col 4) */}
        <div className="lg:col-span-4 bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800 p-5 rounded-3xl shadow-sm space-y-4 overflow-y-auto max-h-[50vh] min-h-[400px]">
          <h3 className="text-sm font-extrabold uppercase tracking-widest text-zinc-400">Available Portals</h3>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filter by subject / library name..." 
              className="w-full pl-9 pr-3 py-2 bg-zinc-50 dark:bg-zinc-800 text-xs border border-zinc-200 dark:border-zinc-700/60 rounded-xl outline-none"
            />
          </div>

          <div className="space-y-2">
            {filteredPlaces.map(place => (
              <button
                key={place.id}
                onClick={() => setSelectedPlace(place)}
                className={cn(
                  "w-full p-3.5 rounded-2xl border transition-all text-left flex flex-col justify-between space-y-2 cursor-pointer",
                  selectedPlace?.id === place.id 
                    ? "bg-emerald-500/5 border-emerald-500 text-zinc-900 dark:text-zinc-50" 
                    : "bg-zinc-50 dark:bg-zinc-850/40 border-zinc-150 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                )}
              >
                <div className="flex items-center justify-between w-full">
                  <span className={cn(
                    "px-2 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider text-white",
                    place.type === 'library' ? "bg-blue-500" :
                    place.type === 'store' ? "bg-emerald-500" : "bg-amber-500"
                  )}>
                    {place.type}
                  </span>
                  <span className="text-[10px] font-extrabold text-emerald-500">{place.distance} away</span>
                </div>
                
                <div>
                  <h4 className="font-extrabold text-xs">{place.name}</h4>
                  <p className="text-[10px] text-zinc-400 dark:text-zinc-400">{place.address}</p>
                </div>

                <div className="flex items-center justify-between text-[10px] pt-1 border-t border-zinc-200/10 text-zinc-400">
                  <span>Available stock: <b>{place.books} books</b></span>
                  <span className="text-emerald-500 font-bold flex items-center gap-0.5">View →</span>
                </div>
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Selected pin detailed overlay board */}
      <AnimatePresence>
        {selectedPlace && (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            className="bg-zinc-900 text-zinc-100 rounded-3xl p-6 border border-zinc-800 shadow-xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-lg">🗺️</span>
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">PORTAL SPECIFICATION SHEET</span>
              </div>
              <button 
                onClick={() => setSelectedPlace(null)}
                className="text-xs font-bold text-zinc-400 hover:text-white px-3 py-1 bg-zinc-800 rounded-full"
              >
                Close Spec ✕
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div>
                <h4 className="font-black text-sm text-white mb-1">{selectedPlace.name}</h4>
                <p className="text-zinc-400">{selectedPlace.address}</p>
                <p className="text-zinc-500 mt-2">Active Coordinates: Lat 12.9716, Lng 77.5946</p>
              </div>

              <div className="bg-zinc-800/60 p-4 rounded-2xl border border-zinc-70s0 space-y-1.5 flex flex-col justify-between">
                <div>
                  <span className="text-[9px] text-emerald-400 font-bold uppercase tracking-wider">FEATURED TITLE AVAILABLE</span>
                  <h5 className="font-bold text-white mt-0.5">{selectedPlace.featuredBook}</h5>
                </div>
                <div className="flex items-center justify-between text-[10px] pt-1 text-zinc-400">
                  <span>Active Inventory: {selectedPlace.books} Stock</span>
                  <span className="text-rose-400 font-bold">100% Guaranteed</span>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-2 bg-emerald-950/40 p-4 rounded-2xl border border-emerald-900 text-[11px]">
                <p className="text-emerald-200 font-medium">Verify handover or hours of operations before heading out. Direct contact information is fully protected.</p>
                <div className="flex gap-2">
                  <a href={`tel:${selectedPlace.phone}`} className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2 px-3 rounded-xl text-center flex items-center justify-center gap-1.5">
                    <Phone className="w-3.5 h-3.5" /> Call Portal
                  </a>
                  <button className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-100 font-bold py-2 px-3 rounded-xl">
                    Directions
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
