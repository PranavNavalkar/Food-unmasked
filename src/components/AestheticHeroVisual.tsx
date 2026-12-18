import React, { useState } from 'react';
import {
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Leaf,
  Scan
} from 'lucide-react';
import type { ProductAnalysis } from '../types';
import { SAMPLE_PRODUCTS } from '../data/sampleProducts';

interface AestheticHeroVisualProps {
  onInspectSample: (product: ProductAnalysis) => void;
  onOpenScanner: () => void;
}

export const AestheticHeroVisual: React.FC<AestheticHeroVisualProps> = ({
  onInspectSample,
  onOpenScanner,
}) => {
  const [activeTab, setActiveTab] = useState<number>(0);

  const heroSamples = [
    {
      name: 'Organic Barista Oat Drink',
      brand: 'Nordic Pure Foods',
      category: 'Plant-Based Beverage',
      grade: 'A',
      score: 94,
      color: '#168A45',
      sugars: '3.2g',
      protein: '1.8g',
      satFat: '0.2g',
      calories: '54 kcal',
      additivesCount: 0,
      allergenStatus: 'Dairy-Free • No Nuts',
      ingredients: ['Water', 'Organic Whole Oats (12%)', 'Sunflower Oil', 'Sea Salt', 'Potassium Carbonate'],
      sampleDataIndex: 3,
    },
    {
      name: 'Artisan Berry Crunch Granola',
      brand: 'Pure Harvest Botanicals',
      category: 'Whole Grain Cereals',
      grade: 'A',
      score: 86,
      color: '#168A45',
      sugars: '11.2g',
      protein: '10.4g',
      satFat: '1.8g',
      calories: '420 kcal',
      additivesCount: 0,
      allergenStatus: 'Contains Almonds (Nuts)',
      ingredients: ['Rolled Oats (55%)', 'Raw Honey', 'Toasted Almonds', 'Sunflower Seeds', 'Dried Cranberries'],
      sampleDataIndex: 0,
    },
    {
      name: 'Sparkling Citrus Berry Soda',
      brand: 'FizzCraft Naturals',
      category: 'Carbonated Beverage',
      grade: 'D',
      score: 34,
      color: '#EA580C',
      sugars: '34.5g',
      protein: '0g',
      satFat: '0g',
      calories: '145 kcal',
      additivesCount: 4,
      allergenStatus: 'No Major Allergens',
      ingredients: ['Carbonated Water', 'High Fructose Corn Syrup', 'Citric Acid (E330)', 'Sodium Benzoate (E211)', 'Caramel IV (E150d)'],
      sampleDataIndex: 1,
    },
  ];

  const current = heroSamples[activeTab];

  const handleInspect = () => {
    const sampleToOpen = SAMPLE_PRODUCTS[current.sampleDataIndex] || SAMPLE_PRODUCTS[0];
    onInspectSample(sampleToOpen);
  };

  return (
    <div className="relative w-full max-w-[500px] mx-auto select-none">
      {/* Ambient background pastel glow */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-brand-200/40 via-brand-100/30 to-brand-50/50 rounded-[40px] blur-2xl -z-10" />

      {/* FLOATING GLASS BADGE 1: Nutri-Score / Health Score (Top Right) */}
      <div className="absolute -top-6 -right-3 sm:-right-6 z-20 animate-float-slow hidden xs:flex items-center gap-3 p-3.5 rounded-2xl glass-badge">
        <div
          className="w-12 h-12 rounded-xl flex flex-col items-center justify-center font-black text-white shadow-soft"
          style={{ backgroundColor: current.color }}
        >
          <span className="text-xl leading-none">{current.grade}</span>
          <span className="text-[9px] font-bold opacity-90">{current.score}/100</span>
        </div>
        <div className="text-left pr-1">
          <span className="text-[10px] font-extrabold tracking-wider uppercase text-brand-900/60 block">
            Health Rating
          </span>
          <span className="text-xs font-extrabold text-brand-900 block">
            {current.score >= 80 ? 'Clean Formulation' : current.score >= 50 ? 'Moderate Balance' : 'High Sugar / Additives'}
          </span>
          <span className="text-[10px] text-brand-600 font-semibold flex items-center gap-1 mt-0.5">
            <CheckCircle2 className="w-3 h-3 text-brand-500" /> Transparent Score
          </span>
        </div>
      </div>

      {/* FLOATING GLASS BADGE 2: Declared Allergen Shield (Bottom Left) */}
      <div className="absolute -bottom-6 -left-3 sm:-left-6 z-20 animate-float-delayed hidden xs:flex items-center gap-3 p-3.5 rounded-2xl glass-badge">
        <div className="w-10 h-10 rounded-xl bg-brand-100 text-brand-600 flex items-center justify-center shadow-soft-xs">
          <ShieldCheck className="w-5 h-5 text-brand-600" />
        </div>
        <div className="text-left pr-1">
          <span className="text-[10px] font-extrabold tracking-wider uppercase text-brand-900/60 block">
            Allergen Shield
          </span>
          <span className="text-xs font-bold text-brand-900 block">
            {current.allergenStatus}
          </span>
          <span className="text-[10px] text-brand-700/80 font-medium">
            Active cross-reference
          </span>
        </div>
      </div>

      {/* MAIN SCANNER CARD */}
      <div className="relative rounded-[32px] bg-white border border-brand-200/90 shadow-soft-xl overflow-hidden p-6 md:p-7 transition-all">
        {/* Scanner HUD Header */}
        <div className="flex items-center justify-between pb-4 border-b border-brand-100">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-500" />
            </span>
            <span className="text-[11px] font-extrabold tracking-wider uppercase text-brand-700 flex items-center gap-1.5">
              <Scan className="w-3.5 h-3.5 text-brand-500" />
              Live Scanner Preview
            </span>
          </div>

          <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-brand-50 text-brand-700 border border-brand-100">
            OCR v2.4 Active
          </span>
        </div>

        {/* Product Switcher Pills */}
        <div className="mt-4 flex gap-1.5 p-1 bg-brand-50/70 rounded-2xl border border-brand-100">
          {heroSamples.map((item, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className={`flex-1 py-1.5 px-2 rounded-xl text-[11px] font-bold transition-all truncate text-center ${
                activeTab === idx
                  ? 'bg-white text-brand-700 shadow-soft-sm'
                  : 'text-brand-900/60 hover:text-brand-900'
              }`}
            >
              {item.name.split(' ')[0]} {item.name.split(' ')[1]}
            </button>
          ))}
        </div>

        {/* Product Identity Header */}
        <div className="mt-5 space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-brand-600 bg-brand-100/70 px-2.5 py-0.5 rounded-md">
              {current.brand}
            </span>
            <span className="text-[11px] text-brand-900/50">• {current.category}</span>
          </div>
          <h3 className="text-xl font-black text-brand-900 tracking-tight">
            {current.name}
          </h3>
        </div>

        {/* Simulated Product Package Label with Animated Scanning Laser */}
        <div className="relative mt-4 p-4 rounded-2xl bg-gradient-to-b from-[#FAFCFA] to-white border border-brand-100/90 shadow-inner overflow-hidden">
          {/* Animated Neon-Green Laser Scan Line */}
          <div className="absolute inset-x-2 h-[2px] bg-gradient-to-r from-transparent via-brand-500 to-transparent shadow-[0_0_8px_#168A45] animate-laser-scan pointer-events-none z-10" />

          {/* Top Label Tag */}
          <div className="flex items-center justify-between text-[10px] font-mono text-brand-900/50 pb-2 mb-2 border-b border-brand-100/70">
            <span>INGREDIENTS (OCR EXTRACTED)</span>
            <span>MATCH: 99.4%</span>
          </div>

          {/* Recognized Ingredient Word Chips */}
          <div className="flex flex-wrap gap-1.5 py-1">
            {current.ingredients.map((ing, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-brand-200/80 text-brand-900 shadow-soft-xs hover:border-brand-400 transition-colors"
              >
                <Leaf className="w-2.5 h-2.5 text-brand-500 shrink-0" />
                {ing}
              </span>
            ))}
          </div>

          {/* Bottom Scanner Status Pill */}
          <div className="mt-3 pt-2.5 border-t border-brand-100/70 flex items-center justify-between text-[11px]">
            <div className="flex items-center gap-1.5 text-brand-700 font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-brand-500" />
              <span>
                {current.additivesCount === 0
                  ? 'Zero synthetic additives detected'
                  : `${current.additivesCount} regulated food additives identified`}
              </span>
            </div>
          </div>
        </div>

        {/* Nutritional Micro-Bar Grid */}
        <div className="mt-4 grid grid-cols-3 gap-2.5">
          <div className="p-3 rounded-2xl bg-brand-50/60 border border-brand-100 text-center">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-brand-900/60">
              Sugars
            </span>
            <span className="block text-sm font-extrabold text-brand-900 mt-0.5">
              {current.sugars}
            </span>
            <div className="mt-1 w-full bg-brand-200/60 h-1 rounded-full overflow-hidden">
              <div
                className="bg-brand-500 h-full rounded-full"
                style={{ width: parseFloat(current.sugars) > 15 ? '85%' : '25%' }}
              />
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-brand-50/60 border border-brand-100 text-center">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-brand-900/60">
              Protein
            </span>
            <span className="block text-sm font-extrabold text-brand-900 mt-0.5">
              {current.protein}
            </span>
            <div className="mt-1 w-full bg-brand-200/60 h-1 rounded-full overflow-hidden">
              <div
                className="bg-brand-500 h-full rounded-full"
                style={{ width: parseFloat(current.protein) > 5 ? '75%' : '20%' }}
              />
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-brand-50/60 border border-brand-100 text-center">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-brand-900/60">
              Calories
            </span>
            <span className="block text-sm font-extrabold text-brand-900 mt-0.5">
              {current.calories}
            </span>
            <div className="mt-1 w-full bg-brand-200/60 h-1 rounded-full overflow-hidden">
              <div className="bg-brand-500 h-full rounded-full" style={{ width: '45%' }} />
            </div>
          </div>
        </div>

        {/* Bottom CTA Row inside the Card */}
        <div className="mt-5 pt-4 border-t border-brand-100 flex items-center justify-between gap-3">
          <button
            onClick={onOpenScanner}
            className="flex-1 py-2.5 px-4 rounded-xl bg-brand-50 hover:bg-brand-100 text-brand-900 font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
          >
            <Scan className="w-3.5 h-3.5 text-brand-600" />
            Scan Real Package
          </button>

          <button
            onClick={handleInspect}
            className="flex-1 py-2.5 px-4 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs shadow-soft transition-all flex items-center justify-center gap-1.5 group"
          >
            <span>Inspect Full Analysis</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};
