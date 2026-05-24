import React from 'react';
import { BookOpen, ShieldCheck, HeartHandshake, MapPin, Sparkles, Navigation, Globe, Scale } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AboutPage() {
  const services = [
    {
      icon: <BookOpen className="text-emerald-500 w-6 h-6" />,
      title: "P2P Buy & Sell",
      desc: "Peer-to-peer textbook trading enabling students to access local curriculum books at up to 85% discount."
    },
    {
      icon: <Scale className="text-blue-500 w-6 h-6" />,
      title: "Renting Pools",
      desc: "Secure weekly book rentals with fully refundable security deposits managed via verified local library chains."
    },
    {
      icon: <HeartHandshake className="text-orange-500 w-6 h-6" />,
      title: "NGO Doorstep Donation",
      desc: "Instant doorstep pickup scheduling to route unused test preparation guides straight to partner children's NGOs."
    },
    {
      icon: <MapPin className="text-rose-500 w-6 h-6" />,
      title: "Interactive Map Discovery",
      desc: "Geospatial coordinate mapping representing bookstores, libraries, and buyer/seller physical exchange portals."
    }
  ];

  const guidelines = [
    {
      step: "01",
      title: "Secure Verification",
      text: "Never share phone numbers within public posts. Initiate high-security Direct Messages for coordination."
    },
    {
      step: "02",
      title: "Pristine Listings",
      text: "State authentic textbook conditions (Pristine, Good, Fair, Annotated) to ensure fair transactions."
    },
    {
      step: "03",
      title: "Fair-Value Pricing Model",
      text: "Utilize our built-in ML Regression Estimator to list materials at verified, fast-circulation price tags."
    }
  ];

  return (
    <div className="p-4 space-y-8 pb-24 bg-zinc-50 dark:bg-zinc-950 min-h-screen text-zinc-900 dark:text-zinc-50">
      {/* Header */}
      <header className="space-y-2">
        <span className="text-emerald-500 text-xs font-bold uppercase tracking-widest bg-emerald-50 dark:bg-emerald-900/20 px-3 py-1 rounded-full inline-block">
          App Workings & Overview
        </span>
        <h1 className="text-3xl font-black tracking-tight text-zinc-950 dark:text-zinc-50">About BookBridge</h1>
        <p className="text-zinc-500 text-sm max-w-2xl">
          BookBridge is a hyper-local peer platform designed to lower educational expenses, cut down logisitical carbon emissions, and streamline book circulation.
        </p>
      </header>

      {/* Overview Block */}
      <section className="bg-white dark:bg-zinc-900 p-6 sm:p-8 rounded-3xl border border-zinc-200/60 dark:border-zinc-800 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <Globe className="text-emerald-500 w-6 h-6" />
          <h2 className="text-lg font-bold">Platform Overview & Philosophy</h2>
        </div>
        <p className="text-xs text-zinc-650 dark:text-zinc-400 leading-relaxed">
          In higher education, competitive preparation, and general reading, the economic weight of purchasing brand-new books creates severe barriers of access. BookBridge bridges this gap by acting as a decentralized directory of available textbooks. 
          Through our custom integration of local public libraries, verified bookstores, student circles, and leading children's charity trusts, we allow textbooks to live multiple helpful lives rather than ending up in scrap collections.
        </p>
        <div className="p-4 bg-emerald-500/5 rounded-2xl border border-emerald-500/10 text-xs text-emerald-800 dark:text-emerald-300">
          <strong>🌿 Carbon Footprint Note:</strong> Over 3.2 tons of paper waste is saved annually for every 1,000 second-hand textbook handovers completed on peer networks. Let's make learning sustainable together.
        </div>
      </section>

      {/* Services Provided Section */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold px-1 flex items-center gap-2">
          <Sparkles className="text-emerald-500 w-5 h-5 animate-pulse" />
          Key Services Provided
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {services.map((svc, i) => (
            <div key={i} className="bg-white dark:bg-zinc-900 p-5 rounded-3xl border border-zinc-200/60 dark:border-zinc-800 shadow-sm space-y-3">
              <div className="p-2.5 bg-zinc-50 dark:bg-zinc-800 rounded-2xl w-fit">
                {svc.icon}
              </div>
              <div>
                <h3 className="font-extrabold text-sm text-zinc-950 dark:text-zinc-50">{svc.title}</h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">{svc.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Platform Safety Guidelines */}
      <section className="bg-zinc-900 text-zinc-100 p-6 sm:p-8 rounded-3xl border border-zinc-850 shadow-xl space-y-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full translate-x-12 -translate-y-12" />
        
        <div className="space-y-1">
          <span className="text-emerald-400 text-[10px] font-extrabold uppercase tracking-widest">TRANSACTION SAFETY GUIDELINES</span>
          <h3 className="text-2xl font-black text-white">How to transact securely on BookBridge</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {guidelines.map((guide, i) => (
            <div key={i} className="space-y-2">
              <span className="text-3xl font-black text-emerald-500/20 block">{guide.step}</span>
              <h4 className="font-extrabold text-sm text-white">{guide.title}</h4>
              <p className="text-xs text-zinc-400 leading-relaxed">{guide.text}</p>
            </div>
          ))}
        </div>

        <div className="p-4 bg-zinc-800 rounded-2xl border border-zinc-700/50 flex items-start gap-3 text-xs text-zinc-400">
          <ShieldCheck className="text-emerald-400 w-5 h-5 shrink-0 mt-0.5" />
          <p>
            <strong>Cybersecurity Protocol:</strong> Personal cell digits, physical addresses, or Bank UPI IDs are strictly auto-moderated in public listing descriptions. We run AES cryptographic validation schemas on final payments.
          </p>
        </div>
      </section>
    </div>
  );
}
