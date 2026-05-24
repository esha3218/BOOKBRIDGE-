import React from 'react';
import { useAuth } from '../App';
import { 
  Bell, Info, ChevronRight, BookOpen, Heart, MessageCircle, 
  Moon, Sun, Languages, Navigation, Shield, CheckCheck, Trash2 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const NotificationsPage = () => {
  const { notificationsEnabled, setNotificationsEnabled } = useAuth();

  const notifications = [
    { id: 1, icon: <Heart className="text-red-500 w-5 h-5" />, title: 'Listing Liked', body: 'Esha Verma liked your listing "Machine Learning by Tom Mitchell"', time: '2 mins ago' },
    { id: 2, icon: <MessageCircle className="text-blue-500 w-5 h-5" />, title: 'Direct Negotiation', body: 'Prof Sen has proposed ₹200 for your Python Guide.', time: '15 mins ago' },
    { id: 3, icon: <BookOpen className="text-emerald-500 w-5 h-5" />, title: 'Rent Term Over', body: 'Central Public Library rent return schedule updated.', time: '2 hours ago' },
  ];

  return (
    <div className="p-4 space-y-6 pb-24 bg-zinc-50 dark:bg-zinc-950 min-h-screen text-zinc-900 dark:text-zinc-50">
      <header className="space-y-2">
        <span className="text-emerald-500 text-xs font-bold uppercase tracking-widest bg-emerald-50 dark:bg-emerald-900/20 px-3 py-1 rounded-full inline-block">
          Personal System Center
        </span>
        <h1 className="text-3xl font-black tracking-tight text-zinc-950 dark:text-zinc-50">Notifications</h1>
        <p className="text-zinc-550 dark:text-zinc-400 text-sm">
          Keep track of your active book negotiations, wishlist price drops, and portal exchanges.
        </p>
      </header>

      {/* Push status alert */}
      <div className="bg-white dark:bg-zinc-900 p-4 rounded-3xl border border-zinc-200/60 dark:border-zinc-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Bell className="text-emerald-500 w-5 h-5" />
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wide">Push Notifications</h4>
            <p className="text-[10px] text-zinc-400">Manage real-time browser matching notifications</p>
          </div>
        </div>
        <button 
          onClick={() => setNotificationsEnabled(!notificationsEnabled)}
          className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
            notificationsEnabled 
              ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/10' 
              : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-400'
          }`}
        >
          {notificationsEnabled ? 'Enabled' : 'Disabled'}
        </button>
      </div>

      <div className="space-y-3">
        {notifications.map(n => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={n.id} 
            className="bg-white dark:bg-zinc-900 p-4 rounded-3xl border border-zinc-200/60 dark:border-zinc-800 flex items-center gap-4 shadow-sm"
          >
            <div className="w-12 h-12 bg-zinc-50 dark:bg-zinc-850 rounded-2xl flex items-center justify-center shrink-0 shadow-inner">
              {n.icon}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-baseline">
                <h4 className="font-extrabold text-sm">{n.title}</h4>
                <span className="text-[9px] text-zinc-400">{n.time}</span>
              </div>
              <p className="text-xs text-zinc-500 mt-0.5 leading-snug">{n.body}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export const SettingsPage = () => {
  const { 
    theme, toggleTheme, 
    language, setLanguage, 
    notificationsEnabled, setNotificationsEnabled 
  } = useAuth();

  const handleGPSCalibration = () => {
    alert("📡 Calibrating spatial nodes... Geofence bound established successfully to Bangalore East Metro!");
  };

  const handleClearSandbox = () => {
    if (confirm("Are you sure you want to revert app state back to original sample data? Selected wishlist and seller messages will reload.")) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="p-4 space-y-6 pb-24 bg-zinc-50 dark:bg-zinc-950 min-h-screen text-zinc-900 dark:text-zinc-50">
      <header className="space-y-2">
        <span className="text-emerald-500 text-xs font-bold uppercase tracking-widest bg-emerald-50 dark:bg-emerald-900/20 px-3 py-1 rounded-full inline-block">
          Universal Preferences
        </span>
        <h1 className="text-3xl font-black tracking-tight text-zinc-950 dark:text-zinc-50">System Settings</h1>
        <p className="text-zinc-500 text-sm">
          Coordinate local themes, push notification feeds, languages and secure sandbox databases.
        </p>
      </header>

      {/* Grid Settings */}
      <div className="space-y-6">
        
        {/* Theme Settings */}
        <section className="bg-white dark:bg-zinc-900 p-5 rounded-3xl border border-zinc-200/60 dark:border-zinc-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <Sun className="text-emerald-500 w-5 h-5 dark:hidden" />
            <Moon className="text-indigo-400 w-5 h-5 hidden dark:block" />
            <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400">Application Theme</h3>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <button 
              onClick={() => { if (theme === 'dark') toggleTheme(); }}
              className={`flex items-center justify-center gap-2 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider border cursor-pointer transition-all ${
                theme === 'light' 
                  ? 'bg-emerald-500 border-emerald-500 text-white shadow-xl shadow-emerald-500/10' 
                  : 'bg-zinc-50 dark:bg-zinc-850 border-zinc-150 dark:border-zinc-800 text-zinc-500'
              }`}
            >
              <Sun className="w-4 h-4" />
              <span>Light Mode</span>
            </button>
            <button 
              onClick={() => { if (theme === 'light') toggleTheme(); }}
              className={`flex items-center justify-center gap-2 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider border cursor-pointer transition-all ${
                theme === 'dark' 
                  ? 'bg-emerald-500 border-emerald-500 text-white shadow-xl shadow-emerald-500/10' 
                  : 'bg-zinc-50 dark:bg-zinc-850 border-zinc-150 dark:border-zinc-800 text-zinc-500'
              }`}
            >
              <Moon className="w-4 h-4" />
              <span>Dark Mode</span>
            </button>
          </div>
        </section>

        {/* Language Selection */}
        <section className="bg-white dark:bg-zinc-900 p-5 rounded-3xl border border-zinc-200/60 dark:border-zinc-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <Languages className="text-emerald-500 w-5 h-5" />
            <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400">Default Language</h3>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {['English', 'Hindi', 'Marathi', 'Telugu', 'Tamil', 'Kannada'].map((lang) => (
              <button 
                key={lang}
                onClick={() => setLanguage(lang)}
                className={`py-2.5 rounded-2xl text-[10px] font-extrabold uppercase tracking-widest border cursor-pointer transition-all ${
                  language === lang 
                    ? 'bg-emerald-500 border-emerald-500 text-white shadow-md' 
                    : 'bg-zinc-50 dark:bg-zinc-850 border-zinc-150 dark:border-zinc-800 text-zinc-500 hover:border-emerald-500/30'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </section>

        {/* Global Security Utilities */}
        <section className="bg-white dark:bg-zinc-900 p-5 rounded-3xl border border-zinc-200/60 dark:border-zinc-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <Shield className="text-emerald-500 w-5 h-5" />
            <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400">Sandbox Utilities</h3>
          </div>
          <div className="flex flex-col gap-2">
            <button 
              onClick={handleGPSCalibration}
              className="w-full text-left p-4 bg-zinc-50 dark:bg-zinc-850 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all rounded-2xl border border-zinc-150 dark:border-zinc-850 flex items-center justify-between text-xs font-bold text-zinc-750 dark:text-zinc-250 cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <Navigation className="w-4 h-4 text-emerald-500" />
                Trigger Pinpoint GPS Calibration
              </span>
              <ChevronRight className="w-4 h-4 text-zinc-400" />
            </button>
            <button 
              onClick={handleClearSandbox}
              className="w-full text-left p-4 bg-red-500/5 hover:bg-red-500/10 transition-all rounded-2xl border border-red-500/10 flex items-center justify-between text-xs font-bold text-red-500 cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <Trash2 className="w-4 h-4" />
                Hard Clean Application Cache
              </span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </section>

      </div>
    </div>
  );
};
