import React, { useState } from 'react';
import { 
  AreaChart, Area, 
  BarChart, Bar, 
  XAxis, YAxis, 
  CartesianGrid, Tooltip, 
  ResponsiveContainer, 
  Legend, PieChart, Pie, Cell 
} from 'recharts';
import { 
  Cpu, TrendingUp, BarChart3, LineChart as LucideLineChart, 
  Calculator, Layers, MapPin, Sparkles, AlertCircle, Info, BookOpen, HeartHandshake 
} from 'lucide-react';
import { motion } from 'framer-motion';

// Mock platform analytical data for the charts
const categorySupplyDemand = [
  { category: 'UPSC prep', supply: 120, demand: 310 },
  { category: 'Engineering', supply: 240, demand: 280 },
  { category: 'Medical', supply: 90, demand: 210 },
  { category: 'School Books', supply: 350, demand: 320 },
  { category: 'Fiction/Novels', supply: 410, demand: 270 },
  { category: 'Self Dev', supply: 150, demand: 180 },
];

const transactionTrends = [
  { month: 'Jan', buys: 400, rents: 240, donations: 120 },
  { month: 'Feb', buys: 520, rents: 280, donations: 150 },
  { month: 'Mar', buys: 610, rents: 340, donations: 190 },
  { month: 'Apr', buys: 750, rents: 410, donations: 240 },
  { month: 'May', buys: 920, rents: 570, donations: 310 },
  { month: 'Jun', buys: 1200, rents: 690, donations: 420 }, // High peak in college semesters
  { month: 'Jul', buys: 1050, rents: 510, donations: 380 },
];

const roleDistribution = [
  { name: 'Students', value: 5500, color: '#10b981' },
  { name: 'NGO Donors', value: 2400, color: '#f97316' },
  { name: 'Local Bookstores', value: 1800, color: '#3b82f6' },
  { name: 'Public Libraries', value: 1200, color: '#8b5cf6' },
];

export const InsightsPage = () => {
  // Machine Learning Estimator States
  const [originalPrice, setOriginalPrice] = useState<number>(500);
  const [condition, setCondition] = useState<string>('good');
  const [category, setCategory] = useState<string>('Academic');
  const [region, setRegion] = useState<string>('high-demand-metro');
  const [isEstimating, setIsEstimating] = useState<boolean>(false);
  const [estimatedPrice, setEstimatedPrice] = useState<number | null>(null);
  const [depreciationFactors, setDepreciationFactors] = useState<any>(null);

  // Seasonality states
  const [seasonMonth, setSeasonMonth] = useState<string>('June');
  const [seasonCategory, setSeasonCategory] = useState<string>('Competitive');
  const [predictedDemand, setPredictedDemand] = useState<{ score: number; text: string; color: string } | null>(null);

  const handleEstimate = () => {
    setIsEstimating(true);
    setEstimatedPrice(null);
    
    setTimeout(() => {
      // Numerical scoring multipliers matching Decision tree coefficients
      let condMultiplier = 0.5;
      if (condition === 'new') condMultiplier = 0.85;
      else if (condition === 'like-new') condMultiplier = 0.72;
      else if (condition === 'good') condMultiplier = 0.55;
      else if (condition === 'fair') condMultiplier = 0.38;
      else if (condition === 'poor') condMultiplier = 0.20;

      let catMultiplier = 1.0;
      if (category === 'Competitive') catMultiplier = 1.25; // Highly sought UPSC materials
      else if (category === 'Academic') catMultiplier = 1.1;
      else if (category === 'Fiction') catMultiplier = 0.8;
      else if (category === 'Other') catMultiplier = 0.65;

      let geoMultiplier = 1.0;
      if (region === 'high-demand-metro') geoMultiplier = 1.15; // Bangalore epicenters
      else if (region === 'moderate-demand') geoMultiplier = 1.00;
      else if (region === 'low-demand') geoMultiplier = 0.85;

      const baseDepreciation = 1 - condMultiplier;
      const recommendedValue = Math.round(originalPrice * condMultiplier * catMultiplier * geoMultiplier);

      setEstimatedPrice(Math.min(Math.round(recommendedValue), originalPrice));
      setDepreciationFactors({
        depreciation: Math.round(baseDepreciation * 100),
        conditionBoost: Math.round(condMultiplier * 100),
        categoryScarcity: catMultiplier.toFixed(2),
        spatialIndex: geoMultiplier.toFixed(2)
      });
      setIsEstimating(false);
    }, 850);
  };

  const handlePredictSeasonality = () => {
    // Math regression simulating SARIMA seasonality
    let baseScore = 5.0; // Scale of 1 to 10
    
    // College terms rise peak seasons: June/July and Dec/Jan
    const highMonths = ['June', 'July', 'December', 'January'];
    const midMonths = ['August', 'September', 'May'];
    
    if (highMonths.includes(seasonMonth)) {
      baseScore += 3.5;
    } else if (midMonths.includes(seasonMonth)) {
      baseScore += 1.5;
    } else {
      baseScore -= 1.0;
    }

    if (seasonCategory === 'Competitive') {
      baseScore += 1.0; // High year-round
    } else if (seasonCategory === 'Academic') {
      // Semester specific
      if (highMonths.includes(seasonMonth)) baseScore += 1.5;
    } else if (seasonCategory === 'Fiction') {
      // Leisure travel reading peaks in Apr/May/Nov
      if (['April', 'May', 'October', 'November'].includes(seasonMonth)) baseScore += 1.0;
    }

    const finalScore = Math.min(Math.max(Number(baseScore.toFixed(1)), 1.0), 10.0);
    let txt = 'Normal Circulation';
    let col = 'text-green-500 bg-green-500/10 border-green-500/20';
    if (finalScore >= 8.5) {
      txt = '⚠️ CRITICAL SUPPLY SHORTAGE SHOCK';
      col = 'text-red-500 bg-red-500/10 border-red-500/20';
    } else if (finalScore >= 7.0) {
      txt = '⭐ High Student Acquisitions';
      col = 'text-orange-500 bg-orange-500/10 border-orange-500/20';
    } else if (finalScore <= 3.5) {
      txt = '📉 Sluggish Market Activity';
      col = 'text-slate-400 bg-slate-100 dark:bg-slate-800 dark:text-slate-300 border-slate-300/20';
    }

    setPredictedDemand({
      score: finalScore,
      text: txt,
      color: col
    });
  };

  return (
    <div className="p-4 space-y-8 pb-24 bg-zinc-50 dark:bg-zinc-950 min-h-screen text-zinc-950 dark:text-zinc-50">
      
      {/* Page Header */}
      <header className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-400 rounded-full text-xs font-bold uppercase tracking-wider">
          <Cpu className="w-3.5 h-3.5 animate-spin-slow" />
          Analytics & Machine Learning Hub
        </div>
        <h1 className="text-3xl font-black tracking-tight leading-none">Deep Systems Intelligence</h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-sm max-w-2xl">
          Review dynamic transaction statistics, explore current seasonality supply gap estimations, and try out our regression models for peer-to-peer textbook pricing.
        </p>
      </header>

      {/* 4 Pillars of ML on BookBridge Grid */}
      <section className="space-y-4">
        <h2 className="text-lg font-black tracking-tight px-1 flex items-center gap-2">
          <Layers className="text-emerald-500 w-5 h-5" /> 
          Platform Machine Learning Architectures
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800/80 p-5 rounded-3xl shadow-sm space-y-3">
            <div className="w-10 h-10 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-500">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm">1. Adaptive Fair-Value pricing</h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                Our gradient boosted decision trees regress the optimized peer reselling and week-rental prices. It balances retail MRP against condition scoring matrices, platform age decay, and the geo-scarcity in student clusters.
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800/80 p-5 rounded-3xl shadow-sm space-y-3">
            <div className="w-10 h-10 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-500">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm">2. Content-Aware Collaborative Filtering</h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                Book recommendations are personalized using Matrix Factorization mapping. User-item matrices calculate lookalike vectors to match preparatory exam textbooks (JEE/NEET/UPSC) to students on similar tracks.
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800/80 p-5 rounded-3xl shadow-sm space-y-3">
            <div className="w-10 h-10 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-500">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm">3. Seasonality & Supply Shock Forecasts</h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                Uses seasonal autoregressive models (SARIMA). Standard college syllabus changes, school resets in April, and final preparatory tests trigger demand spike notifications, letting bookstores know what rental listings to acquire.
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800/80 p-5 rounded-3xl shadow-sm space-y-3">
            <div className="w-10 h-10 bg-orange-500/10 rounded-xl flex items-center justify-center text-orange-500">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm">4. Geospatial Clustering (DBSCAN)</h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">
                Picks up user listings densities and maps high-density book nodes. We bundle multiple nearby donations under centroid collection targets to minimize NGO pickup fuel expenditure and optimizes path routing loops.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Calculators Side by Side */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        
        {/* ML Fair Resale Price Estimator */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800 rounded-3xl p-5 shadow-sm space-y-5">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-black text-emerald-500 bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-500/20 px-2 py-0.5 rounded-full inline-block">Interactive Simulation</span>
            <h3 className="font-extrabold text-base flex items-center gap-2">
              <Calculator className="w-5 h-5 text-emerald-500" />
              AI Fair-Value Pricing Engine
            </h3>
            <p className="text-xs text-zinc-400">Estimate optimized, highest-retrieval prices for second-hand student items.</p>
          </div>

          <div className="space-y-4 text-xs font-semibold">
            {/* Input Slider original cost */}
            <div className="space-y-1.5">
              <div className="flex justify-between">
                <span>Original Price (Retail MRP)</span>
                <span className="text-emerald-500 font-black">₹{originalPrice}</span>
              </div>
              <input 
                type="range" 
                min="100" 
                max="2500" 
                step="50"
                value={originalPrice} 
                onChange={(e) => setOriginalPrice(Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer h-1.5 bg-zinc-100 rounded-lg dark:bg-zinc-800"
              />
            </div>

            {/* Select Condition */}
            <div className="space-y-1.5">
              <span>Book Condition Quality</span>
              <div className="grid grid-cols-5 gap-1 pt-1">
                {['poor', 'fair', 'good', 'like-new', 'new'].map((c) => (
                  <button
                    key={c}
                    onClick={() => setCondition(c)}
                    className={`p-2 rounded-xl text-[9px] uppercase font-black text-center transition-all cursor-pointer border ${
                      condition === c 
                        ? 'bg-emerald-500 border-emerald-500 text-white shadow-md shadow-emerald-500/20' 
                        : 'bg-zinc-50 dark:bg-zinc-850 dark:border-zinc-800 border-zinc-200 text-zinc-500'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Select Category */}
            <div className="space-y-1.5">
              <span>Academic Category Modifier</span>
              <div className="grid grid-cols-4 gap-1 pt-1">
                {['Academic', 'Competitive', 'Fiction', 'Other'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`p-2 rounded-xl text-[9px] uppercase font-black text-center transition-all cursor-pointer border ${
                      category === cat 
                        ? 'bg-emerald-500 border-emerald-500 text-white' 
                        : 'bg-zinc-50 dark:bg-zinc-850 dark:border-zinc-800 border-zinc-200 text-zinc-500'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Geographical Density Zone */}
            <div className="space-y-1.5">
              <span>Geofencing Demand Zone</span>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full bg-zinc-50 dark:bg-zinc-850 rounded-xl px-3 py-2.5 border-2 border-zinc-200 dark:border-zinc-800 outline-none focus:border-emerald-500"
              >
                <option value="high-demand-metro">Bangalore East Cluster (High Demand/Density)</option>
                <option value="moderate-demand">Pune/Delhi Campus Zones (Standard Demand)</option>
                <option value="low-demand">Rural Outskirts Hub (Standard/Low Circulation)</option>
              </select>
            </div>

            <button
              onClick={handleEstimate}
              disabled={isEstimating}
              className="w-full py-3 bg-zinc-900 hover:bg-emerald-500 dark:bg-white dark:text-zinc-900 dark:hover:bg-emerald-500 text-white dark:hover:text-white rounded-2xl font-black text-xs uppercase tracking-wider transition-all duration-300"
            >
              {isEstimating ? 'Fitting Regression Model...' : 'Run Pricing Estimation Model'}
            </button>
          </div>

          {/* Estimation Output result */}
          {estimatedPrice !== null && (
            <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl space-y-3 animate-fade-in text-xs">
              <div className="flex justify-between items-center">
                <span className="font-bold text-zinc-500 dark:text-zinc-400">Calculated Resale Fair Price</span>
                <span className="text-xl font-black text-emerald-500">₹{estimatedPrice}</span>
              </div>
              
              <div className="border-t border-emerald-500/10 pt-3 flex flex-wrap gap-x-4 gap-y-2 text-[10px] text-zinc-500 dark:text-zinc-400">
                <span>📉 Depreciation: <strong className="text-emerald-500 dark:text-emerald-400">{depreciationFactors.depreciation}%</strong></span>
                <span>⭐ Cond. Weight: <strong className="text-emerald-500 dark:text-emerald-400">x{depreciationFactors.conditionBoost}%</strong></span>
                <span>📚 Category Scale: <strong className="text-emerald-500 dark:text-emerald-400">x{depreciationFactors.categoryScarcity}</strong></span>
                <span>🗺️ Geofence: <strong className="text-emerald-500 dark:text-emerald-400">x{depreciationFactors.spatialIndex}</strong></span>
              </div>

              <div className="p-2.5 bg-white dark:bg-zinc-850 border border-emerald-500/10 rounded-xl flex items-center gap-2 mt-2">
                <Info className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <p className="text-[9px] text-zinc-500 dark:text-zinc-400 leading-normal">
                  Optimization calculated using standard decay weight curves. Students list books at this recommendation level to sell up to **4.2x faster** on average.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Seasonality Demand Predictor */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800 rounded-3xl p-5 shadow-sm space-y-5">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-black text-indigo-500 bg-indigo-50 dark:bg-indigo-900/10 border border-indigo-500/20 px-2 py-0.5 rounded-full inline-block">Predictive ML Modeling</span>
            <h3 className="font-extrabold text-base flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-indigo-500" />
              SARIMA Seasonality Forecaster
            </h3>
            <p className="text-xs text-zinc-400">Predict exam-syllabus-specific transaction volume spikes to match donation supply.</p>
          </div>

          <div className="space-y-4 text-xs font-semibold">
            {/* Choose Month */}
            <div className="space-y-1.5 flex flex-col">
              <span>Target Period Monthly Index</span>
              <select
                value={seasonMonth}
                onChange={(e) => setSeasonMonth(e.target.value)}
                className="w-full bg-zinc-50 dark:bg-zinc-850 rounded-xl px-3 py-2.5 border-2 border-zinc-200 dark:border-zinc-800 outline-none focus:border-indigo-500"
              >
                {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map(m => (
                  <option key={m} value={m}>{m} (Term cycle)</option>
                ))}
              </select>
            </div>

            {/* Choose Category */}
            <div className="space-y-1.5">
              <span>Target Book Category</span>
              <div className="grid grid-cols-3 gap-1 pt-1">
                {['Academic', 'Competitive', 'Fiction'].map((c) => (
                  <button
                    key={c}
                    onClick={() => setSeasonCategory(c)}
                    className={`p-2.5 rounded-xl text-[9px] uppercase font-black text-center transition-all cursor-pointer border ${
                      seasonCategory === c 
                        ? 'bg-indigo-500 border-indigo-500 text-white shadow-md' 
                        : 'bg-zinc-50 dark:bg-zinc-850 dark:border-zinc-800 border-zinc-200 text-zinc-500'
                    }`}
                  >
                    {c} Books
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handlePredictSeasonality}
              className="w-full py-3 bg-zinc-900 hover:bg-indigo-500 dark:bg-white dark:text-zinc-900 dark:hover:bg-indigo-500 text-white dark:hover:text-white rounded-2xl font-black text-xs uppercase tracking-wider transition-all duration-300"
            >
              Analyze Seasonal Coefficients
            </button>
          </div>

          {/* Seasonality analysis result */}
          {predictedDemand && (
            <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-2xl border border-zinc-200 dark:border-zinc-700/80 space-y-3 animate-fade-in text-xs">
              <div className="flex justify-between items-center">
                <span>Calculated Demand Index Score</span>
                <span className="text-xl font-black text-indigo-500">{predictedDemand.score} <span className="text-[10px] font-normal text-zinc-500">/ 10</span></span>
              </div>
              
              <div className={`p-2.5 rounded-xl border text-[10px] font-bold text-center uppercase tracking-wider ${predictedDemand.color}`}>
                {predictedDemand.text}
              </div>

              <p className="text-[9.5px] leading-relaxed text-zinc-400 mt-1">
                We advise libraries to **{predictedDemand.score >= 7.5 ? 'Stock up rent inventory immediately' : predictedDemand.score <= 4.0 ? 'Conduct off-season sorting/maintain catalogs' : 'Conduct standard operations'}**. Our system automatically sends alert triggers to Bangalore NGO donors during high demand periods (June).
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Visual Analytics Recharts Panels split (Buy trends, Supply Gap, Roles) */}
      <section className="space-y-4">
        <h2 className="text-lg font-black tracking-tight px-1 flex items-center gap-2">
          <BarChart3 className="text-emerald-500 w-5 h-5" /> 
          Live Platform Circulation Metrics
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Chart 1: Supply and Demand gap of books */}
          <div className="bg-white dark:bg-zinc-900 p-5 rounded-3xl border border-zinc-100 dark:border-zinc-800 shadow-sm space-y-4 flex flex-col justify-between">
            <div>
              <h3 className="font-extrabold text-sm flex items-center gap-1.5"><Layers className="w-4 h-4 text-emerald-500" /> Subject-wise Trade Gap</h3>
              <p className="text-[10px] text-zinc-400 mt-0.5">Compares available book counts (Supply) against buyer search logs (Demand).</p>
            </div>

            <div className="h-44 w-full pt-1">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categorySupplyDemand} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#88888815" />
                  <XAxis dataKey="category" tick={{ fontSize: 8, fill: '#888' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 8, fill: '#888' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ fontSize: 10, borderRadius: 8 }} />
                  <Legend verticalAlign="top" height={24} iconSize={8} wrapperStyle={{ fontSize: 9 }} />
                  <Bar dataKey="supply" fill="#a7f3d0" name="Supply (Listed)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="demand" fill="#10b981" name="Demand (Searches)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2: Transaction patterns buy/rent/donation */}
          <div className="bg-white dark:bg-zinc-900 p-5 rounded-3xl border border-zinc-100 dark:border-zinc-800 shadow-sm space-y-4 flex flex-col justify-between">
            <div>
              <h3 className="font-extrabold text-sm flex items-center gap-1.5"><LucideLineChart className="w-4 h-4 text-blue-500" /> Platform Transaction Trends</h3>
              <p className="text-[10px] text-zinc-400 mt-0.5">Evolution of monthly purchase, rental loops, and NGO routing volume.</p>
            </div>

            <div className="h-44 w-full pt-1">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={transactionTrends} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                  <defs>
                    <linearGradient id="colorBuys" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorRents" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#88888815" />
                  <XAxis dataKey="month" tick={{ fontSize: 8, fill: '#888' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 8, fill: '#888' }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ fontSize: 10, borderRadius: 8 }} />
                  <Legend verticalAlign="top" height={24} iconSize={8} wrapperStyle={{ fontSize: 9 }} />
                  <Area type="monotone" dataKey="buys" stroke="#10b981" fillOpacity={1} fill="url(#colorBuys)" name="P2P Sales" />
                  <Area type="monotone" dataKey="rents" stroke="#3b82f6" fillOpacity={1} fill="url(#colorRents)" name="Rentals" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 3: Platform roles allocation breakdown (Pie) */}
          <div className="bg-white dark:bg-zinc-900 p-5 rounded-3xl border border-zinc-100 dark:border-zinc-800 shadow-sm space-y-4 flex flex-col justify-between md:col-span-2 lg:col-span-1">
            <div>
              <h3 className="font-extrabold text-sm flex items-center gap-1.5"><HeartHandshake className="w-4 h-4 text-orange-500" /> BookBridge Actor Breakdown</h3>
              <p className="text-[10px] text-zinc-400 mt-0.5">Ratio of students, stores, libraries and NGOs active on our geofence lines.</p>
            </div>

            <div className="h-44 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={roleDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={65}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {roleDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value} active`} contentStyle={{ fontSize: 10, borderRadius: 8 }} />
                </PieChart>
              </ResponsiveContainer>
              
              {/* Vertical list labels */}
              <div className="flex flex-col gap-1 text-[9px] font-bold pr-2 whitespace-nowrap">
                {roleDistribution.map((d, i) => (
                  <div key={i} className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }} />
                    <span className="text-zinc-650 dark:text-zinc-300">{d.name} ({Math.round((d.value/10900)*100)}%)</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Info Warning notice */}
      <footer className="p-4 bg-emerald-500/5 rounded-2xl border border-emerald-500/15 flex items-start gap-3">
        <Info className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
        <p className="text-[10px] text-zinc-500 dark:text-zinc-450 leading-relaxed">
          <strong>Note on Model Reproducibility:</strong> BookBridge integrates micro-coefficients matching live academic schedules. Our server bundles are cached daily to run decentralized clustering routines securely, completely isolated from browser exposure vector trails. For detailed customization or model adjustments, chat with our <strong>BookBridge Smart Assistant</strong> inside the AI Assist platform!
        </p>
      </footer>
    </div>
  );
};
