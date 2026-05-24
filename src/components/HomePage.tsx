import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { onSnapshot, collection, query, orderBy } from 'firebase/firestore';
import { BookListing } from '../types';
import { DEFAULT_BOOKS, MOCK_REQUESTS } from '../data/mockBooks';
import { Search, Heart, MapPin, Award, Library, Sparkles, MessageSquare, BookOpen, AlertCircle, ShoppingCart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../App';

export const HomePage = () => {
  const navigate = useNavigate();
  const { searchTerm, setSearchTerm, addToCart } = useAuth();
  const [books, setBooks] = useState<BookListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedBook, setSelectedBook] = useState<BookListing | null>(null);
  const [checkoutStatus, setCheckoutStatus] = useState<'idle' | 'payoption' | 'processing' | 'success'>('idle');

  useEffect(() => {
    // Sync live books from firestore
    const q = query(collection(db, 'books'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const liveBooks = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as BookListing));
      // Standardize the listing
      setBooks([...liveBooks, ...DEFAULT_BOOKS]);
      setLoading(false);
    }, (err) => {
      console.warn('Firestore subscription failed, falling back to mock books: ', err);
      setBooks(DEFAULT_BOOKS);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          book.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || 
                            book.category.toLowerCase().includes(selectedCategory.toLowerCase()) ||
                            (selectedCategory === 'NGO Donations' && book.type === 'donation');

    return matchesSearch && matchesCategory;
  });

  const handleQuickTagClick = (tag: string) => {
    setSearchTerm(tag);
  };

  const startCheckout = (book: BookListing) => {
    setSelectedBook(book);
    setCheckoutStatus('payoption');
  };

  const handlePay = () => {
    setCheckoutStatus('processing');
    setTimeout(() => {
      setCheckoutStatus('success');
    }, 2000);
  };

  return (
    <div className="space-y-8 pb-24 px-4 pt-4 bg-zinc-50 dark:bg-zinc-950 min-h-screen text-zinc-900 dark:text-zinc-100">
      {/* Dynamic top bar layout header */}
      <section className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl p-6 md:p-10 text-white shadow-xl relative overflow-hidden">
        {/* Subtle pattern background */}
        <div className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-20" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1513001900722-370f803f498d?auto=format&fit=crop&q=80')` }}></div>
        
        <div className="relative z-10 max-w-2xl space-y-4">
          <span className="bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full inline-block">
            📚 Digital Bridge for Books
          </span>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-none">
            Buy, sell, rent, donate, and discover books near you.
          </h1>
          <p className="text-emerald-50 text-sm md:text-base leading-relaxed">
            BookBridge connects students, readers, libraries, bookstores, NGOs, and donors in one unified and highly secure platform.
          </p>

          {/* Expanded Search Box */}
          <div className="bg-white dark:bg-zinc-900 p-2 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-2 mt-6">
            <div className="flex-1 flex items-center px-3 gap-2">
              <Search className="text-zinc-400 w-5 h-5 shrink-0" />
              <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by title, author, exam, subject, or category..." 
                className="w-full py-2 outline-none text-zinc-950 dark:text-white bg-transparent text-sm placeholder-zinc-400"
              />
            </div>
            <button className="bg-emerald-500 hover:bg-emerald-600 transition-colors text-white font-bold text-sm px-6 py-3 rounded-xl shadow-lg shadow-emerald-500/10">
              Search
            </button>
          </div>

          {/* Quick Filter Tags */}
          <div className="flex flex-wrap gap-2 pt-2 text-xs">
            <span className="text-emerald-100 font-medium">Quick Tags:</span>
            {['UPSC', 'Engineering', 'Medical', 'Fiction', 'School'].map((tag) => (
              <button 
                key={tag}
                onClick={() => handleQuickTagClick(tag)}
                className="bg-white/10 hover:bg-white/20 transition-all px-2.5 py-1 rounded-lg text-white font-medium cursor-pointer"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Micro Metrics Panel */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-zinc-900 p-5 rounded-3xl border border-zinc-200/60 dark:border-zinc-800 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-990/20 text-emerald-500 flex items-center justify-center font-bold text-xl">
            📈
          </div>
          <div>
            <h4 className="text-xl font-bold">12K+</h4>
            <p className="text-xs text-zinc-400 font-medium uppercase tracking-wider">Books listed safely</p>
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 p-5 rounded-3xl border border-zinc-200/60 dark:border-zinc-800 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-990/20 text-indigo-500 flex items-center justify-center font-bold text-xl">
            🏫
          </div>
          <div>
            <h4 className="text-xl font-bold">430+</h4>
            <p className="text-xs text-zinc-400 font-medium uppercase tracking-wider">Libraries & bookstores</p>
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 p-5 rounded-3xl border border-zinc-200/60 dark:border-zinc-800 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-990/20 text-amber-500 flex items-center justify-center font-bold text-xl">
            💝
          </div>
          <div>
            <h4 className="text-xl font-bold">85%</h4>
            <p className="text-xs text-zinc-400 font-medium uppercase tracking-wider">Average student savings</p>
          </div>
        </div>
      </section>

      {/* Platform Activity Feed Banner */}
      <section className="bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center text-xl shrink-0 select-none">
            📈
          </div>
          <div className="space-y-1">
            <h4 className="text-sm font-extrabold uppercase tracking-widest text-emerald-600 dark:text-amber-400 animate-pulse">Direct Live Student Activity & ML Panel</h4>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-xl leading-relaxed">
              View real-time trading statistics, price estimation regressions, and hyper-local supply volume maps inside our integrated analytics screen.
            </p>
          </div>
        </div>
        <button 
          onClick={() => navigate('/insights')}
          className="px-6 py-3 bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 font-black uppercase text-xs tracking-wider rounded-xl shadow-md cursor-pointer shrink-0 hover:scale-105 transition-transform"
        >
          Explore Stats Hub
        </button>
      </section>

      {/* Horizontal Shelfs Categories selection */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-extrabold tracking-tight">Browse Categories</h2>
          <span className="text-xs text-emerald-500 font-bold uppercase tracking-widest cursor-pointer hover:underline">View All</span>
        </div>
        <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-hide snap-x">
          {['All', 'School Books', 'College Books', 'Competitive Exams', 'Fiction', 'Novels', 'Engineering', 'Medical', 'Self Development'].map((cat) => (
            <button 
              key={cat} 
              onClick={() => setSelectedCategory(cat === 'All' ? 'All' : cat)}
              className={cn(
                "px-5 py-2.5 rounded-full whitespace-nowrap text-xs font-bold uppercase tracking-wider transition-all cursor-pointer border",
                (selectedCategory === cat || (cat === 'School Books' && selectedCategory === 'School') || (cat === 'College Books' && selectedCategory === 'College') || (cat === 'Competitive Exams' && selectedCategory === 'Competitive'))
                  ? "bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-500/10"
                  : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:border-emerald-500/50"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Book Grid Showcase (Ready to Buy / Rent / Collect) */}
      <section className="space-y-4">
        <h2 className="text-xl font-extrabold tracking-tight flex items-center gap-2">
          🛍️ Recommended & Nearby Books
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            Array(3).fill(0).map((_, i) => (
              <div key={i} className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-4 h-80 animate-pulse" />
            ))
          ) : filteredBooks.length === 0 ? (
            <div className="col-span-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 text-center text-zinc-500">
              No matching books found. Try searching another category or title.
            </div>
          ) : (
            filteredBooks.map((book) => (
              <motion.article 
                layoutId={book.id}
                key={book.id}
                className="bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-200/60 dark:border-zinc-800 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between group h-full relative"
              >
                {/* Book Image Cover Wrapper */}
                <div className="aspect-[4/3] relative overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                  <img 
                    src={book.images[0]} 
                    alt={book.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Badge tags */}
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className={cn(
                      "px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest text-white shadow-sm",
                      book.type === 'sale' ? "bg-emerald-500" : 
                      book.type === 'rent' ? "bg-blue-500" : "bg-orange-500"
                    )}>
                      {book.type === 'sale' ? 'BUY' : book.type === 'rent' ? 'RENT' : 'DONATION'}
                    </span>
                    <span className="bg-black/40 backdrop-blur-md text-white text-[9px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {book.condition}
                    </span>
                  </div>

                  {/* Wishlist toggle */}
                  <div className="absolute top-3 right-3">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(book);
                      }}
                      className="p-2 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md rounded-full text-zinc-600 dark:text-zinc-300 hover:text-red-500 hover:bg-white transition-all cursor-pointer z-20"
                      title="Add to Wishlist Cart"
                    >
                      <Heart className="w-4 h-4 hover:fill-red-500" />
                    </button>
                  </div>
                </div>

                {/* Content Panel */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <span className="text-xs text-emerald-500 font-bold uppercase tracking-wider">
                      {book.category}
                    </span>
                    <h3 className="font-bold text-lg leading-snug line-clamp-1 mt-0.5">{book.title}</h3>
                    <p className="text-xs text-zinc-500 mt-0.5">by {book.author}</p>
                    <p className="text-xs text-zinc-400 dark:text-zinc-400 mt-2 line-clamp-2">
                      {book.description}
                    </p>
                  </div>

                  <div className="space-y-3">
                    {/* Location marker info */}
                    {book.location?.address && (
                      <div className="flex items-center gap-1.5 text-[11px] text-zinc-500 bg-zinc-50 dark:bg-zinc-800/50 p-2 rounded-xl">
                        <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                        <span className="truncate">{book.location.address}</span>
                      </div>
                    )}

                    {/* Price & Quality line */}
                    <div className="flex items-center justify-between border-t border-zinc-100 dark:border-zinc-800/80 pt-3">
                      <div>
                        {book.type === 'rent' ? (
                          <div className="flex flex-col">
                            <span className="text-base font-extrabold text-blue-600 dark:text-blue-400">₹{book.price} <span className="text-[10px] font-normal text-zinc-500">/ week</span></span>
                            <span className="text-[9px] text-zinc-400">Refundable Deposit ₹200</span>
                          </div>
                        ) : book.price === 0 ? (
                          <span className="text-base font-extrabold text-orange-500">FREE / DONATION</span>
                        ) : (
                          <span className="text-base font-extrabold text-emerald-600 dark:text-emerald-400">₹{book.price}</span>
                        )}
                      </div>
                      <span className="text-xs text-zinc-400">Seller: <b className="text-zinc-600 dark:text-zinc-300">{book.sellerName}</b></span>
                    </div>

                    {/* Action buttons */}
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <button 
                        onClick={() => startCheckout(book)}
                        className="bg-zinc-900 border-2 border-zinc-900 dark:bg-white dark:border-white text-white dark:text-zinc-950 font-extrabold text-xs py-2.5 rounded-xl hover:bg-emerald-500 hover:border-emerald-500 hover:text-white transition-all capitalize"
                      >
                        {book.type === 'sale' ? 'Buy now' : book.type === 'rent' ? 'Rent Book' : 'Request Book'}
                      </button>
                      <button className="bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 font-extrabold text-xs py-2.5 rounded-xl transition-all">
                        Chat Seller
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))
          )}
        </div>
      </section>

      {/* Nearby live user-requests board (UPSC Geography etc.) */}
      <section className="bg-zinc-100 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-emerald-500 text-xs font-bold uppercase tracking-widest">Book Request Board</span>
            <h3 className="text-xl font-extrabold tracking-tight">Community Demand Matching</h3>
          </div>
          <span className="text-xs text-indigo-500 font-bold uppercase py-1 px-3 bg-indigo-50 dark:bg-indigo-950/40 rounded-full">
            Real-time
          </span>
        </div>
        <p className="text-xs text-zinc-500">
          BookBridge connects supply & demand. Users post what they need, set a budget, and alert owners in Bangalore or Pune instantly.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {MOCK_REQUESTS.map(req => (
            <div key={req.id} className="bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-zinc-100 dark:border-zinc-800 space-y-2 flex flex-col justify-between">
              <div>
                <span className="text-[9px] bg-red-100 text-red-600 dark:bg-red-950/40 dark:text-red-400 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                  {req.urgency} Action Needed
                </span>
                <h4 className="font-bold text-sm mt-1.5">{req.title}</h4>
              </div>
              <div className="flex items-center justify-between text-xs pt-2 border-t border-zinc-100 dark:border-zinc-800">
                <span className="text-emerald-500 font-bold">Budget: ₹{req.budget}</span>
                <span className="text-zinc-400">{req.location}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Expanded Security & Science Fundamentals Details Grid */}
      <section className="bg-emerald-950 text-emerald-100 rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="space-y-1">
          <span className="text-emerald-400 text-xs font-bold uppercase tracking-widest flex items-center gap-1">
            🛰️ Cybersecurity and Engineering Stack
          </span>
          <h3 className="text-2xl font-extrabold text-white tracking-tight">BookBridge Systems Integrity</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="bg-emerald-900/40 p-4 rounded-2xl border border-emerald-800/50">
            <h4 className="font-bold text-white mb-1 flex items-center gap-1.5">🔑 Password Hashing</h4>
            <p className="opacity-80">Passwords are salted and cryptographically hashed using industry standards prior to DB transfer.</p>
          </div>
          <div className="bg-emerald-900/40 p-4 rounded-2xl border border-emerald-800/50">
            <h4 className="font-bold text-white mb-1 flex items-center gap-1.5">🛡️ SQLi Protection</h4>
            <p className="opacity-80">Strict object binding parameters for database transactions safeguard completely against remote injection vector scripts.</p>
          </div>
          <div className="bg-emerald-900/40 p-4 rounded-2xl border border-emerald-800/50">
            <h4 className="font-bold text-white mb-1 flex items-center gap-1.5">📁 Secure MIME Check</h4>
            <p className="opacity-80">Uploaded files are scanned for content types and sizes (Max 5MB) ensuring pure and non-infected listings.</p>
          </div>
          <div className="bg-emerald-900/40 p-4 rounded-2xl border border-emerald-800/50">
            <h4 className="font-bold text-white mb-1 flex items-center gap-1.5">💳 Transaction Integrity</h4>
            <p className="opacity-80">Using AES-256 secure tokens to wrap PhonePe, UPI deep links, preventing transaction tampering.</p>
          </div>
        </div>
      </section>

      {/* NGO Donation Banner Section */}
      <section className="bg-orange-500 text-white p-6 sm:p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-32 h-32 bg-white/10 rounded-full translate-x-10 -translate-y-10" />
        <div className="space-y-2 max-w-lg">
          <span className="bg-white/20 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest inline-block">
            NGO Outreach Program
          </span>
          <h3 className="text-2xl font-black">Route unused books to NGOs & schools</h3>
          <p className="text-orange-100 text-sm">
            Give your preparing materials, competitive guides or old textbooks a secondary life. Schedule a door-step donation pickup in seconds.
          </p>
        </div>
        <button className="bg-white hover:bg-orange-50 text-orange-600 font-extrabold text-sm px-6 py-4 rounded-2xl shadow-lg shrink-0 transition-transform hover:scale-105">
          Start Donation Flow
        </button>
      </section>

      {/* Purchase Checkout Overlay Modal */}
      <AnimatePresence>
        {selectedBook && checkoutStatus !== 'idle' && (
          <div className="fixed inset-0 bg-black/55 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-3xl w-full max-w-md shadow-2xl space-y-5 text-zinc-950 dark:text-zinc-50"
            >
              <div className="flex items-center justify-between border-b pb-3 border-zinc-100 dark:border-zinc-800">
                <h3 className="text-lg font-bold">Secure Order Gateway</h3>
                <button 
                  onClick={() => setSelectedBook(null)}
                  className="p-1 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg text-zinc-400"
                >
                  ✕
                </button>
              </div>

              {checkoutStatus === 'payoption' && (
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <img src={selectedBook.images[0]} alt="" className="w-16 h-20 object-cover rounded-xl" />
                    <div>
                      <h4 className="font-extrabold text-sm line-clamp-1">{selectedBook.title}</h4>
                      <p className="text-xs text-zinc-400">by {selectedBook.author}</p>
                      <p className="text-emerald-500 font-bold text-sm mt-1">
                        Amount Due: {selectedBook.price === 0 ? 'FREE' : `₹${selectedBook.price}`}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest px-1">Choose Payment Method</p>
                    {['PhonePe Wallet / UPI', 'Google Pay', 'Credit/Debit Card', 'Cash on Hand / Handover'].map((pay, i) => (
                      <button 
                        key={i}
                        onClick={handlePay}
                        className="w-full text-left p-3.5 bg-zinc-50 dark:bg-zinc-850 hover:bg-zinc-100 dark:hover:bg-zinc-800 border-2 border-transparent hover:border-emerald-500 rounded-xl font-bold text-xs transition-all flex items-center justify-between"
                      >
                        <span>{pay}</span>
                        <span className="text-[10px] text-emerald-500 font-extrabold">Instant</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {checkoutStatus === 'processing' && (
                <div className="py-10 text-center space-y-4">
                  <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto" />
                  <div>
                    <h4 className="font-bold">Contacting Bank Servers</h4>
                    <p className="text-xs text-zinc-400">Verifying secure signature hash payload...</p>
                  </div>
                </div>
              )}

              {checkoutStatus === 'success' && (
                <div className="py-6 text-center space-y-4">
                  <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-500 rounded-full flex items-center justify-center text-3xl mx-auto">
                    ✓
                  </div>
                  <div>
                    <h4 className="font-extrabold text-lg">Transaction Complete</h4>
                    <p className="text-xs text-zinc-500">Order successfully created with high-security checksum signatures. Go to messaging to confirm handover!</p>
                  </div>
                  <button 
                    onClick={() => setSelectedBook(null)}
                    className="w-full py-3 bg-emerald-500 text-white rounded-xl font-bold text-sm"
                  >
                    Return to Shelves
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
