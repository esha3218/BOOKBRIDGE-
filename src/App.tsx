import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  useLocation, 
  useNavigate,
  Link
} from 'react-router-dom';
import { onAuthStateChanged, signInWithPopup, GoogleAuthProvider, User, signOut } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from './firebase';
import { UserProfile, BookListing } from './types';
import { DEFAULT_BOOKS } from './data/mockBooks';
import { 
  Search, 
  PlusCircle, 
  MessageCircle, 
  User as UserIcon, 
  Menu, 
  X, 
  Bell, 
  Settings, 
  Globe, 
  Moon, 
  Sun,
  Map as MapIcon,
  Sparkles,
  ShoppingBag,
  Heart,
  BarChart3,
  BookOpen,
  Info,
  ShoppingCart,
  Trash2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from './lib/utils';

// --- Contexts ---
interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  login: () => Promise<void>;
  simulatedLogin: () => Promise<void>;
  logout: () => Promise<void>;
  
  // Cart & Wishlist state
  cart: BookListing[];
  addToCart: (book: BookListing) => void;
  removeFromCart: (bookId: string) => void;
  clearCart: () => void;
  
  // Search parameters
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  
  // Global setups
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  language: string;
  setLanguage: (lang: string) => void;
  notificationsEnabled: boolean;
  setNotificationsEnabled: (enabled: boolean) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

// --- Components ---

const Navbar = ({ toggleSidebar }: { toggleSidebar: () => void }) => {
  const navigate = useNavigate();
  const { 
    searchTerm, 
    setSearchTerm, 
    cart, 
    removeFromCart, 
    clearCart,
    notificationsEnabled 
  } = useAuth();
  
  const [showCart, setShowCart] = useState(false);
  const [typedInput, setTypedInput] = useState(searchTerm);
  const [showPredictions, setShowPredictions] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  // Sync typedInput value with external updates
  useEffect(() => {
    setTypedInput(searchTerm);
  }, [searchTerm]);

  // Autocomplete matching: searches mock books and live books
  const predictions = typedInput.trim() === '' ? [] : DEFAULT_BOOKS.filter(b => 
    b.title.toLowerCase().includes(typedInput.toLowerCase()) || 
    b.author.toLowerCase().includes(typedInput.toLowerCase())
  ).slice(0, 5);

  const handleSelectPrediction = (book: BookListing) => {
    setSearchTerm(book.title);
    setTypedInput(book.title);
    setShowPredictions(false);
    navigate('/');
  };

  const handleManualSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchTerm(typedInput);
    setShowPredictions(false);
    navigate('/');
  };

  const handleCheckoutCart = () => {
    setCheckoutComplete(true);
    setTimeout(() => {
      clearCart();
      setCheckoutComplete(false);
      setShowCart(false);
      alert("🛒 Secure Checksum Handovers complete! Communication link open. Send a Seller message to finalize collection details.");
    }, 1800);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 z-40 flex items-center justify-between px-4">
      
      {/* Drawer Menu & Branding */}
      <div className="flex items-center gap-3">
        <button onClick={toggleSidebar} className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg cursor-pointer">
          <Menu className="w-6 h-6" />
        </button>
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-white font-bold text-xl select-none">
            B
          </div>
          <span className="font-bold text-xl tracking-tight hidden sm:block">BookBridge</span>
        </Link>
      </div>

      {/* Top Middle Autocomplete Predictive Search Bar */}
      <div className="relative flex-1 max-w-sm mx-4 hidden sm:block">
        <form onSubmit={handleManualSearch} className="flex items-center bg-zinc-50 dark:bg-zinc-850 p-2 rounded-xl border border-zinc-200 dark:border-zinc-700/60">
          <Search className="text-zinc-400 w-4 h-4 mr-2" />
          <input 
            type="text" 
            placeholder="Predictive search by name or author..."
            value={typedInput}
            onChange={(e) => {
              setTypedInput(e.target.value);
              setShowPredictions(true);
            }}
            onFocus={() => setShowPredictions(true)}
            className="w-full bg-transparent outline-none text-xs font-semibold placeholder-zinc-400 text-zinc-950 dark:text-zinc-50"
          />
          {typedInput && (
            <button 
              type="button" 
              onClick={() => {
                setTypedInput('');
                setSearchTerm('');
              }}
              className="text-zinc-400 hover:text-zinc-600 px-1 rounded text-xs shrink-0"
            >
              ✕
            </button>
          )}
        </form>

        {/* Suggestion Dropdown Panel */}
        <AnimatePresence>
          {showPredictions && predictions.length > 0 && (
            <>
              <div 
                className="fixed inset-0 z-40" 
                onClick={() => setShowPredictions(false)}
              />
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute left-0 right-0 top-full mt-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-xl z-50 overflow-hidden divide-y divide-zinc-100 dark:divide-zinc-800"
              >
                <div className="p-2.5 bg-zinc-50 dark:bg-zinc-850/40 text-[9px] font-bold text-zinc-400 uppercase tracking-widest flex justify-between">
                  <span>Match Predictions</span>
                  <span className="text-emerald-500 font-black">Interactive</span>
                </div>
                {predictions.map((book) => (
                  <button
                    key={book.id}
                    onClick={() => handleSelectPrediction(book)}
                    className="w-full text-left p-3 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all flex items-start gap-2.5"
                  >
                    <BookOpen className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0" />
                    <div className="min-w-0">
                      <p className="font-extrabold text-[11px] truncate leading-tight text-zinc-950 dark:text-zinc-50">{book.title}</p>
                      <p className="text-[10px] text-zinc-400 mt-0.5">by {book.author}</p>
                      <div className="flex gap-2 items-center mt-1">
                        <span className="text-[9px] font-black uppercase text-emerald-500">₹{book.price === 0 ? 'Donate' : book.price}</span>
                        <span className="text-[8px] bg-zinc-100 dark:bg-zinc-800 text-zinc-500 px-1 py-0.5 rounded uppercase">{book.condition}</span>
                      </div>
                    </div>
                  </button>
                ))}
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>

      {/* Top Right Actions (Notifications Link & Cart overlay) */}
      <div className="flex items-center gap-2">
        
        {/* Cart button 🛒 */}
        <div className="relative">
          <button 
            onClick={() => setShowCart(!showCart)}
            className="p-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg relative cursor-pointer text-zinc-700 dark:text-zinc-200"
            title="Wishlists & Carts"
          >
            <ShoppingCart className="w-5 h-5" />
            {cart.length > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-emerald-500 text-[9px] font-black text-white rounded-full flex items-center justify-center animate-bounce">
                {cart.length}
              </span>
            )}
          </button>

          {/* Cart dropdown panel 🛒 */}
          <AnimatePresence>
            {showCart && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowCart(false)} />
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  style={{ originY: 0, originX: 1 }}
                  className="absolute right-0 top-full mt-2 w-80 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl shadow-2xl z-50 overflow-hidden text-xs text-zinc-900 dark:text-zinc-100 divide-y divide-zinc-150 dark:divide-zinc-800"
                >
                  <div className="p-4 bg-zinc-550 bg-emerald-500/5 flex items-center justify-between">
                    <h3 className="font-extrabold text-xs flex items-center gap-1.5">
                      🛒 Wishlist & Reserved Cart
                    </h3>
                    <button 
                      onClick={() => setShowCart(false)}
                      className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="max-h-64 overflow-y-auto p-4 space-y-3 scrollbar-hide">
                    {cart.length === 0 ? (
                      <div className="text-center py-8 text-zinc-400">
                        <ShoppingCart className="w-8 h-8 mx-auto mb-2 opacity-30 text-emerald-500" />
                        <p className="font-bold">Cart is empty</p>
                        <p className="text-[10px] mt-0.5">Explore our shelves to save, rent or donate books!</p>
                      </div>
                    ) : (
                      cart.map(item => (
                        <div key={item.id} className="flex gap-2.5 items-center justify-between pb-2 border-b border-zinc-50 dark:border-zinc-800/60 last:border-0 last:pb-0">
                          <img src={item.images[0]} alt="" className="w-10 h-12 object-cover rounded-md flex-shrink-0" />
                          <div className="flex-1 min-w-0 pr-1">
                            <p className="font-bold truncate text-[11px] leading-tight">{item.title}</p>
                            <p className="text-[10px] text-zinc-400 truncate">by {item.author}</p>
                            <p className="text-[10px] text-emerald-500 font-extrabold mt-0.5">
                              {item.price === 0 ? 'Free / Donation' : `₹${item.price}`}
                            </p>
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="p-1 hover:bg-red-50 hover:text-red-500 rounded-lg transition-colors text-zinc-400"
                            title="Remove"
                          >
                            ✕
                          </button>
                        </div>
                      ))
                    )}
                  </div>

                  {cart.length > 0 && (
                    <div className="p-4 bg-zinc-50 dark:bg-zinc-850/40 space-y-3">
                      <div className="flex justify-between font-bold text-xs">
                        <span>Aggregate Due:</span>
                        <span className="text-emerald-500">
                          ₹{cart.reduce((sum, current) => sum + current.price, 0)}
                        </span>
                      </div>
                      <button 
                        onClick={handleCheckoutCart}
                        disabled={checkoutComplete}
                        className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-45 text-white font-black text-xs uppercase tracking-wider rounded-xl transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                      >
                        {checkoutComplete ? (
                          <>
                            <div className="w-4.5 h-4.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            <span>Confirming Signatures...</span>
                          </>
                        ) : (
                          <span>Verify Order Checklist</span>
                        )}
                      </button>
                    </div>
                  )}
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Notifications Alert link */}
        <Link to="/notifications" className="p-2.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg relative text-zinc-700 dark:text-zinc-200">
          <Bell className="w-5 h-5" />
          {notificationsEnabled && (
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-zinc-900"></span>
          )}
        </Link>

        {/* User Mini profile marker link */}
        <Link to="/profile" className="w-8 h-8 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden block border-2 border-transparent hover:border-emerald-500 transition-colors shrink-0">
          <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150" alt="Avatar" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
        </Link>
      </div>
    </nav>
  );
};

const Sidebar = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const { profile, logout } = useAuth();
  
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 left-0 bottom-0 w-72 bg-white dark:bg-zinc-900 z-50 shadow-2xl p-6 flex flex-col justify-between border-r dark:border-zinc-800"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-[10px] uppercase font-black text-zinc-400 tracking-wider">BookBridge Menu</p>
                  <span className="font-extrabold text-xl tracking-tight">App Portals</span>
                </div>
                <button onClick={onClose} className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-1 overflow-y-auto max-h-[70vh] scrollbar-hide pr-1">
                <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest pl-3 mt-4 mb-2">Shelf Management</p>
                <SidebarItem icon={<UserIcon className="w-4 h-4" />} label="Dashboard / Profile" to="/profile" onClick={onClose} />
                <SidebarItem icon={<PlusCircle className="w-4 h-4" />} label="Listings & Inventory" to="/sell" onClick={onClose} />
                <SidebarItem icon={<MessageCircle className="w-4 h-4" />} label="Direct Messages" to="/chats" onClick={onClose} />
                
                <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest pl-3 mt-4 mb-2">Discovery Centers</p>
                <SidebarItem icon={<BarChart3 className="w-4 h-4" />} label="Statistics & ML Hub" to="/insights" onClick={onClose} />
                <SidebarItem icon={<MapIcon className="w-4 h-4" />} label="Library & NGO Maps" to="/maps" onClick={onClose} />
                <SidebarItem icon={<Sparkles className="w-4 h-4" />} label="BookBridge AI Assistant" to="/ai" onClick={onClose} />
                <SidebarItem icon={<Info className="w-4 h-4" />} label="About Us Guidelines" to="/about" onClick={onClose} />
                <SidebarItem icon={<Bell className="w-4 h-4" />} label="Systems Activity Alerts" to="/notifications" onClick={onClose} />
                
                <p className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest pl-3 mt-4 mb-2">Preferences</p>
                <SidebarItem icon={<Settings className="w-4 h-4" />} label="Theme & Security" to="/settings" onClick={onClose} />
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 space-y-2">
              <div className="flex items-center gap-2.5 p-2 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl">
                <img src={profile?.photoURL || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'} alt="" className="w-8 h-8 rounded-full" referrerPolicy="no-referrer" />
                <div className="min-w-0">
                  <p className="font-bold text-[11px] truncate leading-tight">{profile?.displayName}</p>
                  <p className="text-[8px] text-zinc-400 truncate mt-0.5">{profile?.email}</p>
                </div>
              </div>
              <button 
                onClick={() => { logout(); onClose(); }}
                className="w-full flex items-center justify-center gap-2.5 p-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl transition-all font-extrabold text-[10px] uppercase tracking-wider border border-transparent hover:border-red-500/20 cursor-pointer"
              >
                <X className="w-4 h-4" />
                <span>Disconnect Node</span>
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const SidebarItem = ({ icon, label, to, onClick }: { icon: React.ReactNode; label: string; to: string; onClick: () => void }) => (
  <Link 
    to={to} 
    onClick={onClick}
    className="flex items-center gap-3 p-3 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-xl transition-colors text-xs font-semibold"
  >
    <span className="text-zinc-500">{icon}</span>
    <span className="text-zinc-755 dark:text-zinc-200">{label}</span>
  </Link>
);

const BottomNav = () => {
  const location = useLocation();
  const navItems = [
    { icon: <ShoppingBag className="w-4 h-4" />, label: 'Shelves', to: '/' },
    { icon: <PlusCircle className="w-4 h-4" />, label: 'Add Book', to: '/sell' },
    { icon: <Sparkles className="w-4 h-4" />, label: 'AI Chat', to: '/ai' },
    { icon: <MapIcon className="w-4 h-4" />, label: 'Maps', to: '/maps' },
    { icon: <MessageCircle className="w-4 h-4" />, label: 'Chats', to: '/chats' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white/90 dark:bg-zinc-900/95 backdrop-blur-lg border-t border-zinc-200 dark:border-zinc-800 z-40 flex items-center justify-around px-2">
      {navItems.map((item) => {
        const isActive = location.pathname === item.to;
        return (
          <Link 
            key={item.to} 
            to={item.to}
            className={cn(
              "flex flex-col items-center gap-1 transition-all duration-200",
              isActive ? "text-emerald-500 scale-110" : "text-zinc-450 hover:text-zinc-650 dark:hover:text-zinc-100"
            )}
          >
            <div className={cn(
              "p-1.5 rounded-lg",
              isActive && "bg-emerald-50 dark:bg-emerald-950/40"
            )}>
              {item.icon}
            </div>
            <span className="text-[9px] font-bold uppercase tracking-wider">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};

// --- Pages ---

import { HomePage } from './components/HomePage';
import { SellPage } from './components/SellPage';
import { AIChatbot } from './components/AIChatbot';
import { MapsPage } from './components/MapsPage';
import { ChatPage } from './components/ChatPage';
import { ProfilePage } from './components/ProfilePage';
import { NotificationsPage, SettingsPage } from './components/MiscPages';
import { InsightsPage } from './components/InsightsPage';
import AboutPage from './components/AboutPage';

// --- Main App ---

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Global Context state properties
  const [cart, setCart] = useState<BookListing[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('theme') as 'light' | 'dark') || 'light';
  });
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('language') || 'English';
  });
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  // Synchronize Dark / Light mode classes with CSS V4
  useEffect(() => {
    localStorage.setItem('theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Synchronize Language Selection
  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  useEffect(() => {
    // Splash screen effect
    const timer = setTimeout(() => setIsLoaded(true), 1200);
    
    const unsubscribe = onAuthStateChanged(auth, async (u) => {
      if (u) {
        setUser(u);
        const docRef = doc(db, 'users', u.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProfile(docSnap.data() as UserProfile);
        } else {
          const newProfile: UserProfile = {
            uid: u.uid,
            displayName: u.displayName || 'Esha Verma',
            email: u.email || 'eshavarma1357@gmail.com',
            photoURL: u.photoURL || '',
            createdAt: new Date().toISOString(),
            theme: 'light'
          };
          await setDoc(docRef, newProfile);
          setProfile(newProfile);
        }
      } else {
        setUser(curr => {
          if (curr && curr.uid.startsWith('guest-')) return curr;
          return null;
        });
        setProfile(curr => {
          if (curr && curr.uid.startsWith('guest-')) return curr;
          return null;
        });
      }
      setLoading(false);
    });

    return () => {
      unsubscribe();
      clearTimeout(timer);
    };
  }, []);

  const login = async () => {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  };

  const simulatedLogin = async () => {
    const mockUser = {
      uid: 'guest-student-1357',
      displayName: 'Esha Verma',
      email: 'eshavarma1357@gmail.com',
      photoURL: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    } as any;
    setUser(mockUser);
    const mockProfile: UserProfile = {
      uid: 'guest-student-1357',
      displayName: 'Esha Verma',
      email: 'eshavarma1357@gmail.com',
      photoURL: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
      createdAt: new Date().toISOString(),
      theme: 'light',
      role: 'student',
      age: 21,
      phone: '+91 98450 67890',
      language: 'English'
    };
    setProfile(mockProfile);
  };

  const logout = async () => {
    setUser(null);
    setProfile(null);
  };

  // Cart operations
  const addToCart = (book: BookListing) => {
    if (cart.some(item => item.id === book.id)) {
      alert("📚 Book already saved inside your custom cart wishlist!");
      return;
    }
    setCart(prev => [...prev, book]);
  };

  const removeFromCart = (bookId: string) => {
    setCart(prev => prev.filter(item => item.id !== bookId));
  };

  const clearCart = () => {
    setCart([]);
  };

  if (!isLoaded) {
    return (
      <div className="fixed inset-0 bg-white dark:bg-zinc-950 flex flex-col items-center justify-center z-[100]">
        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-20 h-20 bg-emerald-500 rounded-3xl flex items-center justify-center text-white text-4xl font-black shadow-2xl shadow-emerald-500/20"
        >
          B
        </motion.div>
        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-6 text-xl font-black tracking-tight"
        >
          BookBridge
        </motion.h1>
        <div className="mt-6 w-32 h-1 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
            className="w-full h-full bg-emerald-500"
          />
        </div>
      </div>
    );
  }

  if (!user && !loading) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col items-center justify-center p-6 text-center space-y-8">
        <div className="w-16 h-16 bg-emerald-500 rounded-3xl flex items-center justify-center text-white text-3xl font-bold shadow-xl shadow-emerald-500/10 animate-bounce">
          📚
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl font-black tracking-tighter">Welcome to BookBridge</h1>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto text-xs leading-relaxed">
            The professional portal for students, libraries, bookstores and NGOs to trade, rent, and donate books hyper-locally.
          </p>
        </div>
        <div className="w-full max-w-xs space-y-3">
          <button 
            onClick={login}
            className="w-full py-3.5 bg-zinc-900 border border-zinc-850 dark:bg-white text-white dark:text-zinc-900 rounded-2xl font-extrabold text-xs flex items-center justify-center gap-3 hover:scale-102 transition-all cursor-pointer shadow"
          >
            <img src="https://www.google.com/favicon.ico" alt="Google" className="w-4 h-4" />
            Continue with Google
          </button>
          
          <button 
            onClick={simulatedLogin}
            className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl font-bold text-xs flex items-center justify-center gap-2 hover:scale-102 transition-all shadow-lg shadow-emerald-500/15 cursor-pointer"
          >
            ✨ Simulated Student Login
          </button>
        </div>
        <p className="text-[9px] text-zinc-400 uppercase tracking-widest font-black">
          Authentic • Open Source • Carbon Passive
        </p>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ 
      user, profile, loading, login, simulatedLogin, logout,
      cart, addToCart, removeFromCart, clearCart,
      searchTerm, setSearchTerm,
      theme, toggleTheme,
      language, setLanguage,
      notificationsEnabled, setNotificationsEnabled
    }}>
      <Router>
        <div className={cn("min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-150")}>
          <Navbar toggleSidebar={() => setIsSidebarOpen(true)} />
          <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
          
          <main className="pt-16 min-h-screen max-w-4xl mx-auto pb-24">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/sell" element={<SellPage />} />
              <Route path="/ai" element={<AIChatbot />} />
              <Route path="/insights" element={<InsightsPage />} />
              <Route path="/maps" element={<MapsPage />} />
              <Route path="/chats" element={<ChatPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/notifications" element={<NotificationsPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="*" element={<div className="p-8 text-center text-xs font-bold text-zinc-400">Page under active circulation</div>} />
            </Routes>
          </main>

          <BottomNav />
        </div>
      </Router>
    </AuthContext.Provider>
  );
}
