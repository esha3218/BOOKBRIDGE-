import React, { useState } from 'react';
import { useAuth } from '../App';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';
import { BookListing, BookType, BookCondition } from '../types';
import { Camera, Upload, CheckCircle2, AlertCircle, ShoppingBag, Leaf, HelpCircle, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

export const SellPage = () => {
  const { profile } = useAuth();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    description: '',
    price: '',
    category: 'College Books',
    condition: 'good' as BookCondition,
    type: 'sale' as BookType,
    address: 'Indiranagar, Bangalore'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) {
      alert('Please sign in or complete your profile first!');
      return;
    }
    setLoading(true);

    try {
      const bookData: Partial<BookListing> = {
        title: formData.title,
        author: formData.author,
        description: formData.description,
        price: Number(formData.price) || 0,
        category: formData.category,
        condition: formData.condition,
        type: formData.type,
        sellerId: profile.uid,
        sellerName: profile.displayName || 'Bridge Reader',
        images: [`https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=600`],
        location: {
          lat: 12.9716,
          lng: 77.5946,
          address: formData.address || 'Bangalore, India'
        },
        isAvailable: true,
        createdAt: new Date().toISOString(),
      };

      await addDoc(collection(db, 'books'), bookData);
      setSuccess(true);
      setFormData({
        title: '',
        author: '',
        description: '',
        price: '',
        category: 'College Books',
        condition: 'good',
        type: 'sale',
        address: 'Indiranagar, Bangalore'
      });
    } catch (error) {
      console.error('Error adding book:', error);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center space-y-6 h-[70vh] bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50">
        <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center text-emerald-500">
          <CheckCircle2 className="w-12 h-12" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-black">Listing Successful!</h2>
          <p className="text-zinc-500 max-w-sm">
            Your book has been formatted and pushed to adjacent readers using high-integrity models. It is now live on the BookBridge platform.
          </p>
        </div>
        <button 
          onClick={() => setSuccess(false)}
          className="px-8 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl font-bold shadow-lg shadow-emerald-500/20 transition-transform active:scale-95"
        >
          Add Another Listing
        </button>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-8 pb-24 bg-zinc-50 dark:bg-zinc-950 min-h-screen">
      {/* Top Section */}
      <header className="space-y-2">
        <span className="text-emerald-500 text-xs font-bold uppercase tracking-widest bg-emerald-50 dark:bg-emerald-900/20 px-3 py-1 rounded-full">
          Sell, Rent, or Donate Books
        </span>
        <h1 className="text-3xl font-black tracking-tight text-zinc-950 dark:text-zinc-50">List a book in minutes.</h1>
        <p className="text-zinc-500 text-sm">
          Turn your school or college exam prep guides, novels, and tech literature into someone else's asset.
        </p>
      </header>

      {/* Hero Section Split Layout (Matches HTML) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Listing Upload Panel (Col 7) */}
        <div className="lg:col-span-7 bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800 p-6 rounded-3xl shadow-sm space-y-6">
          <h3 className="text-lg font-bold">Listing Specifications</h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="aspect-square bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl border-2 border-dashed border-zinc-200 dark:border-zinc-700 flex flex-col items-center justify-center gap-2 text-zinc-400 hover:text-emerald-500 hover:border-emerald-500 transition-all cursor-pointer">
              <Camera className="w-6 h-6" />
              <span className="text-[10px] font-bold uppercase tracking-wider">Take Photo</span>
            </div>
            <div className="aspect-square bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl border-2 border-dashed border-zinc-200 dark:border-zinc-700 flex flex-col items-center justify-center gap-2 text-zinc-400 hover:text-emerald-500 hover:border-emerald-500 transition-all cursor-pointer">
              <Upload className="w-6 h-6" />
              <span className="text-[10px] font-bold uppercase tracking-wider">Upload Cover</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input 
              label="Book Name" 
              value={formData.title} 
              onChange={(v) => setFormData({...formData, title: v})} 
              placeholder="e.g. Machine Learning by Tom Mitchell" 
              required
            />
            <Input 
              label="Author / Publisher" 
              value={formData.author} 
              onChange={(v) => setFormData({...formData, author: v})} 
              placeholder="e.g. McGraw Hill Education" 
              required
            />

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5 animate-fade-in">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">Shelf Category</label>
                <select 
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm font-medium"
                >
                  {['School Books', 'College Books', 'Competitive Exams', 'Fiction', 'Novels', 'Engineering', 'Medical', 'Self Development'].map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5 animate-fade-in">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">Current Book Condition</label>
                <select 
                  value={formData.condition}
                  onChange={(e) => setFormData({...formData, condition: e.target.value as BookCondition})}
                  className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm font-medium"
                >
                  <option value="new">Like New / Unused</option>
                  <option value="good">Good / Minor wear</option>
                  <option value="fair">Fair / Used pages</option>
                  <option value="poor">Poor / Heavily annotated</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Input 
                label="Price / Rent Deposit (₹)" 
                type="number" 
                value={formData.price} 
                onChange={(v) => setFormData({...formData, price: v})} 
                placeholder="₹250" 
                required={formData.type !== 'donation'}
                disabled={formData.type === 'donation'}
              />
              <Input 
                label="Pickup Address / Locality" 
                value={formData.address} 
                onChange={(v) => setFormData({...formData, address: v})} 
                placeholder="e.g. Indiranagar, Bangalore" 
                required
              />
            </div>

            {/* Toggle group for listing mode (Matches HTML toggle buttons) */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">Choose Trade Mode</label>
              <div className="grid grid-cols-3 gap-2">
                {(['sale', 'rent', 'donation'] as BookType[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      setFormData({
                        ...formData, 
                        type: t,
                        price: t === 'donation' ? '0' : formData.price
                      });
                    }}
                    className={cn(
                      "py-3 rounded-2xl text-[10px] font-extrabold uppercase tracking-widest border transition-all cursor-pointer",
                      formData.type === t 
                        ? "bg-emerald-500 border-emerald-500 text-white shadow-md shadow-emerald-500/10" 
                        : "bg-zinc-50 dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 text-zinc-500 dark:text-zinc-300"
                    )}
                  >
                    {t === 'sale' ? '💲 SELL' : t === 'rent' ? '🗓️ RENT' : '🎁 DONATE'}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">Brief Description</label>
              <textarea 
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                placeholder="Ex: First-hand CBSE Science study materials. No pen marks, pristine binding. Available for direct hand-over near Vijayanagar library."
                rows={3}
                className="w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm resize-none"
                required
              />
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white rounded-2xl font-bold text-sm shadow-xl shadow-emerald-500/10 transition-all active:scale-95 cursor-pointer"
            >
              {loading ? 'Uploading Specification...' : '🚀 Post Your Listing Now'}
            </button>
          </form>
        </div>

        {/* Cohesive Benefits Accent Panel (Col 5) (Matches HTML sidebar accent box) */}
        <div className="lg:col-span-5 bg-zinc-900 text-zinc-100 rounded-3xl p-6 sm:p-8 space-y-6 border border-zinc-800 shadow-xl relative overflow-hidden">
          <div className="absolute right-0 bottom-0 w-32 h-32 bg-emerald-500/10 rounded-full translate-x-12 translate-y-12" />
          
          <div className="space-y-2">
            <span className="text-emerald-400 text-[10px] font-extrabold uppercase tracking-widest">WHY BOOKBRIDGE MATTERS</span>
            <h3 className="text-2xl font-black text-white">Reduce waste, lower expenses, widen reading access.</h3>
          </div>

          <ul className="space-y-4 text-xs leading-relaxed text-zinc-300">
            <li className="flex gap-3">
              <span className="text-base text-emerald-400">🎓</span>
              <div>
                <strong className="text-white block">Students save money</strong>
                Save an average of 85% compared to purchasing brand-new paperbacks or exam bundles.
              </div>
            </li>
            <li className="flex gap-3">
              <span className="text-base text-emerald-400">🗺️</span>
              <div>
                <strong className="text-white block">Hyper-Local Pinpointing</strong>
                Allows immediate discovery of specialized study material in adjacent sectors without delayed shipping.
              </div>
            </li>
            <li className="flex gap-3">
              <span className="text-base text-emerald-400">🍀</span>
              <div>
                <strong className="text-white block">Decomposing & Waste Prevention</strong>
                Keep high-quality paper out of recyclers. Pass books to peers who require their explicit educational contexts.
              </div>
            </li>
            <li className="flex gap-3">
              <span className="text-base text-emerald-400">🏫</span>
              <div>
                <strong className="text-white block">Unified Renting Networks</strong>
                Empower small-scale libraries and physical bookstores to list active rental stocks to subscribers.
              </div>
            </li>
          </ul>

          {/* Secure Listing Banner info */}
          <div className="bg-zinc-800/80 p-4 rounded-2xl border border-zinc-700/50 space-y-2 text-[11px] text-zinc-400">
            <h4 className="font-bold text-zinc-100 flex items-center gap-1.5 uppercase tracking-wider text-[10px]">
              <ShieldAlert className="w-4 h-4 text-emerald-400" /> Secure Listing Policy
            </h4>
            <p>Every transaction on BookBridge undergoes checking for academic integrity. Keep contact parameters confidential inside secure chat messages.</p>
          </div>
        </div>

      </div>
    </div>
  );
};

const Input = ({ label, value, onChange, placeholder, type = 'text', required = false, disabled = false }: any) => (
  <div className="space-y-1.5 animate-fade-in flex-1">
    <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest ml-1">{label}</label>
    <input 
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      required={required}
      disabled={disabled}
      className={cn(
        "w-full bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-2xl px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm font-semibold text-zinc-850 dark:text-zinc-50",
        disabled && "opacity-50 cursor-not-allowed"
      )}
    />
  </div>
);
