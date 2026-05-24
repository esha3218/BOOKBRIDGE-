import React, { useState, useEffect } from 'react';
import { useAuth } from '../App';
import { db } from '../firebase';
import { collection, query, where, onSnapshot, orderBy, doc, updateDoc } from 'firebase/firestore';
import { UserProfile, UserRole } from '../types';
import { User as UserIcon, Phone, Mail, Calendar, Briefcase, GraduationCap, Building2, Languages, ShieldCheck, ChevronRight, Camera } from 'lucide-react';
import { motion } from 'framer-motion';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const analyticsData = [
  { name: 'Mon', sales: 4, views: 24 },
  { name: 'Tue', sales: 3, views: 18 },
  { name: 'Wed', sales: 7, views: 32 },
  { name: 'Thu', sales: 5, views: 28 },
  { name: 'Fri', sales: 9, views: 45 },
  { name: 'Sat', sales: 12, views: 60 },
  { name: 'Sun', sales: 10, views: 55 },
];

export const ProfilePage = () => {
  const { profile, logout } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<UserProfile>>({});

  useEffect(() => {
    if (profile) setFormData(profile);
  }, [profile]);

  const handleUpdate = async () => {
    if (!profile) return;
    try {
      await updateDoc(doc(db, 'users', profile.uid), formData);
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  if (!profile) return null;

  return (
    <div className="p-4 space-y-8 pb-24">
      <div className="flex flex-col items-center space-y-4 pt-4">
        <div className="relative group">
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white dark:border-zinc-900 shadow-xl">
            <img src={profile.photoURL || `https://picsum.photos/seed/${profile.uid}/200/200`} alt="Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <button className="absolute bottom-1 right-1 p-2 bg-emerald-500 text-white rounded-full shadow-lg hover:scale-110 transition-transform">
            <Camera className="w-5 h-5" />
          </button>
        </div>
        <div className="text-center">
          <h2 className="text-2xl font-bold">{profile.displayName}</h2>
          <p className="text-zinc-500 text-sm">{profile.email}</p>
          <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-full text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3 h-3" />
            Verified Member
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <StatCard label="Books Sold" value="12" />
        <StatCard label="Books Bought" value="45" />
      </div>

      {/* Analytics Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-lg font-bold">Activity Analytics</h3>
          <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-lg">Live Performance</span>
        </div>
        <div className="bg-white dark:bg-zinc-900 p-4 rounded-3xl border border-zinc-100 dark:border-zinc-800 shadow-sm h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={analyticsData}>
              <defs>
                <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#88888820" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#888' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#888' }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#18181b', border: 'none', borderRadius: '12px', fontSize: '12px', color: '#fff' }}
                itemStyle={{ color: '#10b981' }}
              />
              <Area type="monotone" dataKey="views" stroke="#10b981" fillOpacity={1} fill="url(#colorViews)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <p className="text-[10px] text-zinc-400 text-center px-4 font-medium italic">"Data-driven insights to help you optimize your book listings and reach more readers."</p>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-bold px-1">Personal Details</h3>
        <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-100 dark:border-zinc-800 overflow-hidden shadow-sm">
          <ProfileField 
            icon={<GraduationCap />} 
            label="Category" 
            value={formData.role || 'Select Role'} 
            isEditing={isEditing}
            type="select"
            options={['student', 'working', 'professor', 'business', 'other']}
            onChange={(v) => setFormData({...formData, role: v as UserRole})}
          />
          <ProfileField 
            icon={<Calendar />} 
            label="Age" 
            value={formData.age?.toString() || 'Not set'} 
            isEditing={isEditing}
            type="number"
            onChange={(v) => setFormData({...formData, age: Number(v)})}
          />
          <ProfileField 
            icon={<Phone />} 
            label="Phone" 
            value={formData.phone || 'Not set'} 
            isEditing={isEditing}
            onChange={(v) => setFormData({...formData, phone: v})}
          />
          <ProfileField 
            icon={<Languages />} 
            label="Language" 
            value={formData.language || 'English'} 
            isEditing={isEditing}
            type="select"
            options={['English', 'Hindi', 'Marathi', 'Bengali', 'Telugu', 'Tamil', 'Gujarati', 'Kannada', 'Malayalam']}
            onChange={(v) => setFormData({...formData, language: v})}
          />
        </div>
      </div>

      <div className="space-y-3">
        {isEditing ? (
          <div className="flex gap-3">
            <button 
              onClick={handleUpdate}
              className="flex-1 py-4 bg-emerald-500 text-white rounded-2xl font-bold shadow-lg shadow-emerald-500/20"
            >
              Save Changes
            </button>
            <button 
              onClick={() => setIsEditing(false)}
              className="px-6 py-4 bg-zinc-100 dark:bg-zinc-800 rounded-2xl font-bold"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button 
            onClick={() => setIsEditing(true)}
            className="w-full py-4 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-2xl font-bold transition-colors"
          >
            Edit Profile
          </button>
        )}
        <button 
          onClick={logout}
          className="w-full py-4 bg-red-50 dark:bg-red-900/10 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/20 rounded-2xl font-bold transition-colors"
        >
          Sign Out
        </button>
      </div>
    </div>
  );
};

const StatCard = ({ label, value }: { label: string; value: string }) => (
  <div className="bg-white dark:bg-zinc-900 p-4 rounded-3xl border border-zinc-100 dark:border-zinc-800 shadow-sm text-center">
    <p className="text-2xl font-bold text-emerald-500">{value}</p>
    <p className="text-xs text-zinc-500 font-medium uppercase tracking-wider mt-1">{label}</p>
  </div>
);

const ProfileField = ({ icon, label, value, isEditing, onChange, type = 'text', options }: any) => (
  <div className="flex items-center gap-4 p-4 border-b border-zinc-50 dark:border-zinc-800/50 last:border-0">
    <div className="w-10 h-10 bg-zinc-50 dark:bg-zinc-800 rounded-xl flex items-center justify-center text-zinc-400">
      {React.cloneElement(icon, { className: "w-5 h-5" })}
    </div>
    <div className="flex-1">
      <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{label}</p>
      {isEditing ? (
        type === 'select' ? (
          <select 
            value={value} 
            onChange={(e) => onChange(e.target.value)}
            className="w-full bg-transparent font-bold text-sm outline-none mt-0.5"
          >
            {options.map((o: string) => <option key={o} value={o}>{o}</option>)}
          </select>
        ) : (
          <input 
            type={type} 
            value={value === 'Not set' ? '' : value} 
            onChange={(e) => onChange(e.target.value)}
            className="w-full bg-transparent font-bold text-sm outline-none mt-0.5"
          />
        )
      ) : (
        <p className="font-bold text-sm mt-0.5 capitalize">{value}</p>
      )}
    </div>
    {!isEditing && <ChevronRight className="w-4 h-4 text-zinc-300" />}
  </div>
);
