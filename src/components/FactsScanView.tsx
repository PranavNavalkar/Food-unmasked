import React, { useState } from 'react';
import {
  Search,
  Camera,
  Barcode as BarcodeIcon,
  ShieldCheck,
  HeartPulse,
  ArrowRight,
  TrendingUp,
  RefreshCw,
  Award,
  ChevronRight,
  CheckCircle2,
  Database,
  Lock
} from 'lucide-react';
import type { ProductAnalysis } from '../types';
import { SAMPLE_PRODUCTS } from '../data/sampleProducts';
import { AestheticHeroVisual } from './AestheticHeroVisual';

interface FactsScanViewProps {
  onOpenLabelScanner: () => void;
  onOpenBarcodeScanner: () => void;
  onSelectProduct: (product: ProductAnalysis) => void;
  onTrySample: () => void;
  onOpenLibrary: () => void;
}

export const FactsScanView: React.FC<FactsScanViewProps> = ({
  onOpenLabelScanner,
  onOpenBarcodeScanner,
  onSelectProduct,
  onTrySample,
  onOpenLibrary,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Breakfast Cereals',
    'Beverages & Juices',
    'Snacks & Biscuits',
    'Plant-Based & Dairy',
    'Chocolates & Sweets',
  ];

  // Healthy alternatives showcase data (FactsScan signature feature)
  const alternativePairs = [
    {
      unhealthy: {
        name: 'Sparkling Citrus Berry Soda',
        brand: 'FizzCraft',
        grade: 'D',
        score: 34,
        color: '#EA580C',
        cals: '145 kcal',
        sugar: '34.5g',
        warning: 'High added sugar & 4 synthetic additives',
        sampleIndex: 1,
      },
      delta: {
        sugarSaved: '−30.7g sugar',
        additivesReduced: '−4 additives',
      },
      healthyAlternative: {
        name: 'Organic Barista Whole Oat Drink',
        brand: 'Nordic Pure Harvest',
        grade: 'A',
        score: 94,
        color: '#168A45',
        cals: '59 kcal',
        sugar: '3.8g',
        benefit: '0 refined sugars, rich in beta-glucan fiber',
        sampleIndex: 3,
      },
    },
    {
      unhealthy: {
        name: 'Ultra-Processed Cocoa Spread',
        brand: 'SweetTreats',
        grade: 'E',
        score: 22,
        color: '#DC2626',
        cals: '539 kcal',
        sugar: '56.3g',
        warning: '56% sugar by weight & high palm oil',
        sampleIndex: 4,
      },
      delta: {
        sugarSaved: '−52.8g sugar',
        additivesReduced: '+16g plant protein',
      },
      healthyAlternative: {
        name: 'Almond Crunch Protein Bar',
        brand: 'NutriFit Core',
        grade: 'A',
        score: 84,
        color: '#168A45',
        cals: '210 kcal',
        sugar: '3.5g',
        benefit: '16g plant protein, low glycemic index',
        sampleIndex: 2,
      },
    },
    {
      unhealthy: {
        name: 'Refined Sugar Breakfast Loops',
        brand: 'CrispyMorning',
        grade: 'D',
        score: 38,
        color: '#EA580C',
        cals: '390 kcal',
        sugar: '32.0g',
        warning: 'Contains artificial colorants & low fiber',
        sampleIndex: 1,
      },
      delta: {
        sugarSaved: '−20.8g sugar',
        additivesReduced: '+7.8g dietary fiber',
      },
      healthyAlternative: {
        name: 'Artisan Berry & Almond Granola',
        brand: 'Pure Harvest',
        grade: 'A',
        score: 86,
        color: '#168A45',
        cals: '420 kcal',
        sugar: '11.2g',
        benefit: 'Whole rolled oats, pumpkin seeds & almonds',
        sampleIndex: 0,
      },
    },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    const matched = SAMPLE_PRODUCTS.find(p =>
      p.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.ingredientsRaw.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (matched) {
      onSelectProduct(matched);
    } else {
      onTrySample();
    }
  };

  // Filter products by selected category
  const filteredProducts = SAMPLE_PRODUCTS.filter(prod => {
    if (selectedCategory === 'All') return true;
    if (selectedCategory === 'Breakfast Cereals') return prod.productName.includes('Granola') || prod.productName.includes('Cereal');
    if (selectedCategory === 'Beverages & Juices') return prod.productName.includes('Soda') || prod.productName.includes('Drink');
    if (selectedCategory === 'Snacks & Biscuits') return prod.productName.includes('Bar') || prod.productName.includes('Crunch');
    if (selectedCategory === 'Plant-Based & Dairy') return prod.productName.includes('Oat') || prod.productName.includes('Plant');
    if (selectedCategory === 'Chocolates & Sweets') return prod.productName.includes('Cocoa') || prod.productName.includes('Spread');
    return true;
  });

  return (
    <div className="w-full bg-[#FAFCFA] min-h-screen text-[#17251B] animate-fade-in pb-24">
      
      {/* ============================================================ */}
      {/* 1. HERO SECTION: 2-COLUMN SPLIT DESKTOP LAYOUT (1024px+)     */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#EBF7EE] via-[#F4FAF5] to-[#FAFCFA] pt-8 lg:pt-14 pb-16 lg:pb-20 border-b border-brand-100">
        {/* Soft pastel ambient blurs */}
        <div className="absolute top-0 right-10 w-[500px] h-[500px] bg-brand-200/25 rounded-full blur-3xl pointer-events-none -z-0" />
        <div className="absolute -bottom-10 left-10 w-96 h-96 bg-brand-100/35 rounded-full blur-3xl pointer-events-none -z-0" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* LEFT COLUMN: Hero Copy & Desktop Search/Scan Console (7 Cols) */}
            <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
              
              {/* Brand Tagline Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-brand-200 shadow-soft-xs">
                <span className="flex h-2.5 w-2.5 rounded-full bg-brand-500 animate-pulse" />
                <span className="text-xs font-black tracking-tight text-brand-900">
                  Food Unmasked AI • Packaged Food Transparency
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-brand-900 tracking-tight leading-[1.08]">
                Unmask What's In <br className="hidden sm:inline" />
                Your <span className="text-brand-500 underline decoration-brand-200 decoration-wavy decoration-4">Food.</span>
              </h1>

              {/* Subtitle */}
              <p className="text-sm sm:text-base lg:text-lg text-brand-900/75 max-w-2xl leading-relaxed font-normal">
                Instantly decode complex food labels, unveil hidden sugars & dangerous additives, cross-check personal allergies, and switch to cleaner, nutrient-dense alternatives.
              </p>

              {/* Unified Search & Multi-Scan Bar */}
              <div className="w-full max-w-2xl">
                <form
                  onSubmit={handleSearchSubmit}
                  className="relative bg-white rounded-2xl sm:rounded-full p-2 border-2 border-brand-200/80 shadow-soft-lg flex flex-col sm:flex-row items-center gap-2 transition-all focus-within:border-brand-400 focus-within:shadow-soft-xl"
                >
                  <div className="flex items-center gap-3 flex-1 w-full pl-3.5 pr-2">
                    <Search className="w-5 h-5 text-brand-500 shrink-0" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search any product, brand, or barcode (e.g. Granola, Soda)..."
                      className="w-full py-2 bg-transparent text-sm text-brand-900 placeholder:text-brand-900/40 focus:outline-none font-medium"
                    />
                  </div>

                  {/* Scan Action Buttons in Bar */}
                  <div className="flex items-center gap-2 w-full sm:w-auto shrink-0 justify-end">
                    <button
                      type="button"
                      onClick={onOpenBarcodeScanner}
                      className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl sm:rounded-full bg-brand-50 hover:bg-brand-100 text-brand-800 text-xs font-black transition-all flex items-center justify-center gap-1.5 active:scale-95"
                      title="Scan Product Barcode"
                    >
                      <BarcodeIcon className="w-4 h-4 text-brand-600" />
                      <span>Scan Barcode</span>
                    </button>

                    <button
                      type="button"
                      onClick={onOpenLabelScanner}
                      className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl sm:rounded-full bg-brand-500 hover:bg-brand-600 text-white text-xs font-black shadow-soft transition-all flex items-center justify-center gap-1.5 active:scale-95"
                      title="Scan Food Label with Camera"
                    >
                      <Camera className="w-4 h-4" />
                      <span>Camera OCR</span>
                    </button>
                  </div>
                </form>
              </div>

              {/* Instant One-Click Sample Product Test Chips */}
              <div className="w-full flex flex-col sm:flex-row sm:items-center gap-2 pt-1 text-xs">
                <span className="font-extrabold text-brand-900/60 shrink-0">
                  Quick Test Samples:
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    onClick={() => onSelectProduct(SAMPLE_PRODUCTS[3])}
                    className="px-2.5 py-1 rounded-lg bg-white border border-brand-200 hover:border-brand-400 text-brand-800 text-[11px] font-bold shadow-soft-xs transition-colors flex items-center gap-1"
                  >
                    <span>🥛 Oat Drink</span>
                    <span className="text-[10px] text-emerald-700 bg-emerald-50 px-1 rounded font-extrabold">94 • A</span>
                  </button>
                  <button
                    onClick={() => onSelectProduct(SAMPLE_PRODUCTS[0])}
                    className="px-2.5 py-1 rounded-lg bg-white border border-brand-200 hover:border-brand-400 text-brand-800 text-[11px] font-bold shadow-soft-xs transition-colors flex items-center gap-1"
                  >
                    <span>🥣 Berry Granola</span>
                    <span className="text-[10px] text-emerald-700 bg-emerald-50 px-1 rounded font-extrabold">86 • A</span>
                  </button>
                  <button
                    onClick={() => onSelectProduct(SAMPLE_PRODUCTS[2])}
                    className="px-2.5 py-1 rounded-lg bg-white border border-brand-200 hover:border-brand-400 text-brand-800 text-[11px] font-bold shadow-soft-xs transition-colors flex items-center gap-1"
                  >
                    <span>🍫 Protein Bar</span>
                    <span className="text-[10px] text-emerald-700 bg-emerald-50 px-1 rounded font-extrabold">84 • A</span>
                  </button>
                  <button
                    onClick={() => onSelectProduct(SAMPLE_PRODUCTS[1])}
                    className="px-2.5 py-1 rounded-lg bg-white border border-rose-200 hover:border-rose-400 text-brand-800 text-[11px] font-bold shadow-soft-xs transition-colors flex items-center gap-1"
                  >
                    <span>🥤 Citrus Soda</span>
                    <span className="text-[10px] text-amber-700 bg-amber-50 px-1 rounded font-extrabold">34 • D</span>
                  </button>
                  <button
                    onClick={() => onSelectProduct(SAMPLE_PRODUCTS[4])}
                    className="px-2.5 py-1 rounded-lg bg-white border border-rose-200 hover:border-rose-400 text-brand-800 text-[11px] font-bold shadow-soft-xs transition-colors flex items-center gap-1"
                  >
                    <span>🌰 Cocoa Spread</span>
                    <span className="text-[10px] text-rose-700 bg-rose-50 px-1 rounded font-extrabold">22 • E</span>
                  </button>
                </div>
              </div>

              {/* Desktop Trust Metrics Row */}
              <div className="w-full pt-4 border-t border-brand-100 hidden sm:grid sm:grid-cols-4 gap-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-500 shrink-0" />
                  <span className="text-xs font-bold text-brand-900/80">100% Free & Open</span>
                </div>
                <div className="flex items-center gap-2">
                  <Database className="w-4 h-4 text-brand-500 shrink-0" />
                  <span className="text-xs font-bold text-brand-900/80">Open Food Facts</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-brand-500 shrink-0" />
                  <span className="text-xs font-bold text-brand-900/80">Private On-Device</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-brand-500 shrink-0" />
                  <span className="text-xs font-bold text-brand-900/80">Allergen Shield</span>
                </div>
              </div>

            </div>

            {/* RIGHT COLUMN: Interactive Live Food Scanner HUD (5 Cols) */}
            <div className="lg:col-span-5 flex justify-center items-center w-full">
              <AestheticHeroVisual
                onInspectSample={onSelectProduct}
                onOpenScanner={onOpenBarcodeScanner}
              />
            </div>

          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. HEALTH SCORE EXPLAINER RIBBON (Widescreen 1280px+)         */}
      {/* ============================================================ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-brand-100 shadow-soft flex flex-col lg:flex-row items-center justify-between gap-5">
          
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-brand-100 text-brand-600 flex items-center justify-center shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-xs font-black uppercase tracking-wider text-brand-900">
                  Food Unmasked Nutri-Grade (0 - 100)
                </h4>
                <span className="text-[10px] font-bold text-brand-700 bg-brand-50 px-2 py-0.5 rounded-full border border-brand-200">
                  Independent Science
                </span>
              </div>
              <p className="text-xs text-brand-900/70 mt-0.5">
                Evaluates positive nutrients (fiber, protein, fruit/oat %) against negative factors (sugars, saturated fat, sodium, ultra-processed additives).
              </p>
            </div>
          </div>

          {/* Grade A to E Pills */}
          <div className="flex items-center gap-2 overflow-x-auto py-1 shrink-0">
            <div className="px-3.5 py-1.5 rounded-xl text-xs font-black text-white bg-[#168A45] shadow-xs flex items-center gap-1.5">
              <span>A</span>
              <span className="text-[10px] opacity-90 font-medium">80-100</span>
            </div>
            <div className="px-3.5 py-1.5 rounded-xl text-xs font-black text-white bg-[#52C263] flex items-center gap-1.5">
              <span>B</span>
              <span className="text-[10px] opacity-90 font-medium">65-79</span>
            </div>
            <div className="px-3.5 py-1.5 rounded-xl text-xs font-black text-white bg-[#F59E0B] flex items-center gap-1.5">
              <span>C</span>
              <span className="text-[10px] opacity-90 font-medium">45-64</span>
            </div>
            <div className="px-3.5 py-1.5 rounded-xl text-xs font-black text-white bg-[#EA580C] flex items-center gap-1.5">
              <span>D</span>
              <span className="text-[10px] opacity-90 font-medium">25-44</span>
            </div>
            <div className="px-3.5 py-1.5 rounded-xl text-xs font-black text-white bg-[#DC2626] flex items-center gap-1.5">
              <span>E</span>
              <span className="text-[10px] opacity-90 font-medium">0-24</span>
            </div>
          </div>

        </div>
      </section>

      {/* ============================================================ */}
      {/* 3. SMART HEALTHIER ALTERNATIVES COMPARISON GRID               */}
      {/* ============================================================ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <RefreshCw className="w-5 h-5 text-brand-500" />
              <h2 className="text-2xl sm:text-3xl font-black text-brand-900 tracking-tight">
                Smart Healthy Alternatives
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-brand-900/65 mt-1">
              Food Unmasked detects poor-grade packaged items and recommends cleaner, less processed alternatives in the exact same food category.
            </p>
          </div>
        </div>

        {/* Comparison Cards Grid - 3 Columns on Desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {alternativePairs.map((pair, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-5 sm:p-6 border border-brand-100 shadow-soft hover:shadow-soft-lg transition-all space-y-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-black uppercase tracking-wider text-brand-900/60 pb-2 border-b border-brand-100">
                  <span className="text-rose-700">Avoid / Review</span>
                  <span className="text-emerald-700">Better Switch</span>
                </div>

                {/* Unhealthy Product Card */}
                <div
                  onClick={() => onSelectProduct(SAMPLE_PRODUCTS[pair.unhealthy.sampleIndex])}
                  className="mt-3 p-3.5 rounded-2xl bg-rose-50/70 border border-rose-200/90 flex items-center justify-between gap-3 cursor-pointer hover:bg-rose-100/60 transition-colors"
                  title="Click to view full analysis"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-white text-base shadow-xs shrink-0"
                      style={{ backgroundColor: pair.unhealthy.color }}
                    >
                      {pair.unhealthy.grade}
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-brand-900 line-clamp-1">
                        {pair.unhealthy.name}
                      </h4>
                      <p className="text-[10px] text-rose-800 font-semibold mt-0.5">
                        ⚠️ {pair.unhealthy.warning}
                      </p>
                    </div>
                  </div>

                  <span className="text-xs font-bold text-rose-900 shrink-0">
                    {pair.unhealthy.score}/100
                  </span>
                </div>

                {/* Nutrient Delta Badge */}
                <div className="py-2 flex items-center justify-center gap-2">
                  <div className="h-px bg-brand-100 flex-1" />
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-brand-50 text-brand-800 border border-brand-200">
                    {pair.delta.sugarSaved} • {pair.delta.additivesReduced}
                  </span>
                  <div className="h-px bg-brand-100 flex-1" />
                </div>

                {/* Healthy Alternative Card */}
                <div
                  onClick={() => onSelectProduct(SAMPLE_PRODUCTS[pair.healthyAlternative.sampleIndex])}
                  className="p-3.5 rounded-2xl bg-emerald-50/80 border border-emerald-200 flex items-center justify-between gap-3 cursor-pointer hover:bg-emerald-100/80 transition-colors"
                  title="Click to view full analysis"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-white text-base shadow-xs shrink-0"
                      style={{ backgroundColor: pair.healthyAlternative.color }}
                    >
                      {pair.healthyAlternative.grade}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h4 className="text-xs font-black text-brand-900 line-clamp-1">
                          {pair.healthyAlternative.name}
                        </h4>
                        <span className="text-[9px] font-black text-emerald-800 bg-emerald-200/80 px-1.5 py-0.2 rounded">
                          BETTER
                        </span>
                      </div>
                      <p className="text-[10px] text-emerald-800 font-semibold mt-0.5">
                        ✓ {pair.healthyAlternative.benefit}
                      </p>
                    </div>
                  </div>

                  <span className="text-xs font-black text-emerald-800 shrink-0">
                    {pair.healthyAlternative.score}/100
                  </span>
                </div>
              </div>

              <div
                onClick={() => onSelectProduct(SAMPLE_PRODUCTS[pair.healthyAlternative.sampleIndex])}
                className="pt-2 flex items-center justify-between text-xs font-bold text-brand-600 hover:text-brand-700 cursor-pointer"
              >
                <span>Compare Full Nutritional Profiles</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* 4. PACKAGED PRODUCT CATEGORY EXPLORER                         */}
      {/* ============================================================ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-brand-900 tracking-tight">
              Packaged Food Intelligence Explorer
            </h2>
            <p className="text-xs sm:text-sm text-brand-900/65 mt-1">
              Explore packaged products benchmarked against Open Food Facts nutrition formulas and additive registries
            </p>
          </div>

          <button
            onClick={onOpenLibrary}
            className="self-start sm:self-auto text-xs font-extrabold text-brand-600 hover:text-brand-700 px-3.5 py-2 rounded-xl bg-white border border-brand-200 hover:border-brand-300 shadow-soft-xs flex items-center gap-1.5 transition-all"
          >
            <span>Search Ingredient Library</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Category Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto py-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedCategory === cat
                  ? 'bg-brand-500 text-white shadow-soft-xs'
                  : 'bg-white border border-brand-200 text-brand-900/70 hover:bg-brand-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid - 3 Columns on Desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-1">
          {filteredProducts.map((prod, idx) => (
            <div
              key={idx}
              onClick={() => onSelectProduct(prod)}
              className="bg-white rounded-3xl p-6 border border-brand-100 hover:border-brand-300 shadow-soft-sm hover:shadow-soft-lg transition-all cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="space-y-1">
                    {prod.brand && (
                      <span className="text-[10px] font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-2 py-0.5 rounded">
                        {prod.brand}
                      </span>
                    )}
                    <h3 className="font-black text-base text-brand-900 group-hover:text-brand-600 transition-colors line-clamp-1 pt-0.5">
                      {prod.productName}
                    </h3>
                  </div>

                  {/* Health Score Badge */}
                  {prod.healthScore && (
                    <div
                      className="w-11 h-11 rounded-2xl flex flex-col items-center justify-center font-black text-white shrink-0 shadow-soft-xs"
                      style={{ backgroundColor: prod.healthScore.color }}
                    >
                      <span className="text-lg leading-none">{prod.healthScore.grade}</span>
                      <span className="text-[9px] opacity-90">{prod.healthScore.score}</span>
                    </div>
                  )}
                </div>

                <p className="text-xs text-brand-900/70 line-clamp-2 leading-relaxed mb-4">
                  {prod.ingredientsRaw}
                </p>

                {/* Macro Micro-Badges Bar */}
                {prod.nutritionFacts && (
                  <div className="grid grid-cols-3 gap-2 mb-4 p-2.5 rounded-2xl bg-brand-50/50 border border-brand-100/70 text-center">
                    <div>
                      <span className="text-[9px] font-bold uppercase text-brand-900/50 block">Calories</span>
                      <span className="text-xs font-black text-brand-900 block">{prod.nutritionFacts.calories ?? '—'}</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold uppercase text-brand-900/50 block">Sugars</span>
                      <span className="text-xs font-black text-brand-900 block">{prod.nutritionFacts.sugars ?? '—'}g</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold uppercase text-brand-900/50 block">Protein</span>
                      <span className="text-xs font-black text-brand-900 block">{prod.nutritionFacts.protein ?? '—'}g</span>
                    </div>
                  </div>
                )}

                {/* Ingredient & Additive Metadata row */}
                <div className="flex flex-wrap items-center gap-2 text-[11px] text-brand-900/60 pb-3 border-b border-brand-100">
                  <span className="font-medium">{prod.parsedIngredients.length} ingredients</span>
                  <span>•</span>
                  <span className={prod.additives.length > 0 ? 'text-amber-700 font-bold' : 'text-emerald-700 font-bold'}>
                    {prod.additives.length === 0 ? '0 additives' : `${prod.additives.length} additives`}
                  </span>
                  {prod.allergensFound && prod.allergensFound.length > 0 && (
                    <>
                      <span>•</span>
                      <span className="text-rose-600 font-bold">{prod.allergensFound[0]}</span>
                    </>
                  )}
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between text-xs font-bold text-brand-600 group-hover:translate-x-0.5 transition-transform">
                <span>View Full Analysis Report</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* 5. WHY CONSUMERS TRUST FOOD UNMASKED (4-Col Desktop Grid)     */}
      {/* ============================================================ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="bg-gradient-to-br from-white to-[#F2FAF3] rounded-3xl p-6 sm:p-10 border border-brand-100 shadow-soft">
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-10">
            <h3 className="text-2xl sm:text-3xl font-black text-brand-900">
              Why Consumers Trust Food Unmasked
            </h3>
            <p className="text-xs sm:text-sm text-brand-900/65 leading-relaxed">
              100% independent food science and transparent algorithmic evaluation. Zero paid endorsements, zero brand bias.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 rounded-2xl bg-white border border-brand-100 shadow-soft-xs space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-brand-100 text-brand-600 flex items-center justify-center font-bold">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-extrabold text-sm text-brand-900">
                Additive & Allergen Safety
              </h4>
              <p className="text-xs text-brand-900/70 leading-relaxed">
                Flags harmful food colorants, emulsifiers, artificial sweeteners, and checks against your declared food allergy profile.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-brand-100 shadow-soft-xs space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-brand-100 text-brand-600 flex items-center justify-center font-bold">
                <HeartPulse className="w-5 h-5" />
              </div>
              <h4 className="font-extrabold text-sm text-brand-900">
                Nutri-Grade A to E
              </h4>
              <p className="text-xs text-brand-900/70 leading-relaxed">
                Transparent nutritional scoring formula evaluating calories, saturated fat, sodium, fiber, and protein.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-brand-100 shadow-soft-xs space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-brand-100 text-brand-600 flex items-center justify-center font-bold">
                <TrendingUp className="w-5 h-5" />
              </div>
              <h4 className="font-extrabold text-sm text-brand-900">
                Healthier Alternatives
              </h4>
              <p className="text-xs text-brand-900/70 leading-relaxed">
                Smart recommendations that suggest cleaner, minimally processed alternatives in the exact same food category.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-brand-100 shadow-soft-xs space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-brand-100 text-brand-600 flex items-center justify-center font-bold">
                <Database className="w-5 h-5" />
              </div>
              <h4 className="font-extrabold text-sm text-brand-900">
                Open Science & Privacy
              </h4>
              <p className="text-xs text-brand-900/70 leading-relaxed">
                Powered by Open Food Facts global database. All camera OCR processing runs privately on your device.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};