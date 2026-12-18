import React, { useState } from 'react';
import {
  Camera,
  ArrowLeft,
  QrCode,
  RefreshCw,
  Home,
  Utensils
} from 'lucide-react';
import type { ProductAnalysis } from '../types';
import { SAMPLE_PRODUCTS } from '../data/sampleProducts';

interface TrioShowcaseViewProps {
  onOpenLabelScanner: () => void;
  onOpenBarcodeScanner: () => void;
  onSelectProduct: (product: ProductAnalysis) => void;
}

export const TrioShowcaseView: React.FC<TrioShowcaseViewProps> = ({
  onOpenLabelScanner,
  onOpenBarcodeScanner,
  onSelectProduct,
}) => {
  const [activeSampleIndex, setActiveSampleIndex] = useState(0);
  const sample = SAMPLE_PRODUCTS[activeSampleIndex] || SAMPLE_PRODUCTS[0];

  return (
    <div className="w-full min-h-screen bg-[#C8E6CF] py-10 px-4 flex flex-col items-center justify-center animate-fade-in">
      
      {/* Title Header */}
      <div className="text-center mb-8 space-y-2">
        <span className="text-xs font-black uppercase tracking-[0.25em] text-[#2D6A4F] bg-white/70 px-4 py-1.5 rounded-full shadow-soft-xs">
          Interactive Design Concept
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-[#17251B] tracking-tight">
          Eat Better • Mobile Interface
        </h1>
        <p className="text-sm font-semibold text-[#17251B]/70 max-w-md mx-auto">
          3-Screen Showcase inspired by your design. Tap on any phone to interact live!
        </p>
      </div>

      {/* 3 Phones Container */}
      <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-8 max-w-6xl w-full">

        {/* ============================================================ */}
        {/* PHONE 1: CAMERA SCANNER VIEW (Left Screen in user screenshot) */}
        {/* ============================================================ */}
        <div className="w-[320px] h-[660px] rounded-[48px] bg-black p-3.5 shadow-2xl border-[6px] border-black/80 relative overflow-hidden flex flex-col justify-between shrink-0 group">
          
          {/* Phone Status Bar */}
          <div className="absolute top-4 inset-x-7 flex items-center justify-between text-white text-[10px] font-bold z-30 pointer-events-none">
            <span>5:13</span>
            <div className="w-20 h-4 bg-black rounded-full" />
            <span>5G 100%</span>
          </div>

          {/* Background Camera Image (Food on dark plate with herbs) */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80"
              alt="Food Scanner Camera"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/80" />
          </div>

          {/* Top Pill: "Scan QR-code for packaged items" */}
          <div className="relative z-20 pt-10 flex justify-center">
            <button
              onClick={onOpenBarcodeScanner}
              className="px-4 py-2 rounded-full bg-[#1B4D2B]/90 hover:bg-[#163E23] text-white text-[11px] font-bold border border-white/20 shadow-soft backdrop-blur-md flex items-center gap-2 transition-transform active:scale-95"
            >
              <span>Scan QR-code for packaged items</span>
              <QrCode className="w-4 h-4 text-emerald-300" />
            </button>
          </div>

          {/* Center Scanning Reticle */}
          <div className="relative z-10 w-56 h-56 mx-auto pointer-events-none flex flex-col justify-between p-1">
            <div className="flex justify-between">
              <div className="w-7 h-7 border-t-4 border-l-4 border-white rounded-tl-xl shadow-xs" />
              <div className="w-7 h-7 border-t-4 border-r-4 border-white rounded-tr-xl shadow-xs" />
            </div>
            <div className="flex justify-between">
              <div className="w-7 h-7 border-b-4 border-l-4 border-white rounded-bl-xl shadow-xs" />
              <div className="w-7 h-7 border-b-4 border-r-4 border-white rounded-br-xl shadow-xs" />
            </div>
          </div>

          {/* Bottom Camera Controls & Shutter */}
          <div className="relative z-20 pb-4 space-y-4">
            <div className="flex items-center justify-around px-4">
              {/* Back button */}
              <button
                onClick={() => onSelectProduct(sample)}
                className="w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center backdrop-blur-md hover:bg-black/70 active:scale-90 transition-all"
                title="Back"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>

              {/* Large Shutter Button */}
              <button
                onClick={onOpenLabelScanner}
                className="w-16 h-16 rounded-full bg-white border-4 border-black/40 shadow-xl flex items-center justify-center hover:scale-105 active:scale-90 transition-all group"
                title="Capture Food Photo"
              >
                <div className="w-12 h-12 rounded-full bg-white border-2 border-brand-900/20 group-hover:bg-brand-50" />
              </button>

              {/* Flip camera / Flash button */}
              <button
                onClick={onOpenLabelScanner}
                className="w-10 h-10 rounded-full bg-black/50 text-white flex items-center justify-center backdrop-blur-md hover:bg-black/70 active:scale-90 transition-all"
                title="Switch Camera"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>

            {/* Bottom Nav Mockup */}
            <div className="mx-2 bg-white/95 backdrop-blur-md rounded-2xl py-1.5 px-6 flex items-center justify-around text-brand-900/70 text-[9px] font-bold">
              <span className="flex flex-col items-center text-brand-900">
                <Home className="w-4 h-4 stroke-[2.5]" />
                Home
              </span>
              <span className="flex flex-col items-center">
                <Utensils className="w-4 h-4" />
                Recipes
              </span>
            </div>
          </div>

        </div>

        {/* ============================================================ */}
        {/* PHONE 2: IDENTIFIED ITEM SHEET (Middle Screen in user screenshot) */}
        {/* ============================================================ */}
        <div className="w-[320px] h-[660px] rounded-[48px] bg-black p-3.5 shadow-2xl border-[6px] border-black/80 relative overflow-hidden flex flex-col justify-between shrink-0 group">
          
          {/* Phone Status Bar */}
          <div className="absolute top-4 inset-x-7 flex items-center justify-between text-white text-[10px] font-bold z-30 pointer-events-none">
            <span>5:13</span>
            <div className="w-20 h-4 bg-black rounded-full" />
            <span>5G 100%</span>
          </div>

          {/* Top Half: Food Photo Preview (Avocado Egg Toast) */}
          <div className="relative h-60 -mx-3.5 -mt-3.5 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80"
              alt="Avocado Egg Toast"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />

            {/* Circular Back button */}
            <button
              onClick={() => setActiveSampleIndex((prev) => (prev + 1) % SAMPLE_PRODUCTS.length)}
              className="absolute top-9 left-5 w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center backdrop-blur-md active:scale-90 transition-all z-20"
              title="Next Sample"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            {/* Corner brackets reticle */}
            <div className="absolute inset-x-8 top-12 bottom-4 pointer-events-none flex flex-col justify-between p-1">
              <div className="flex justify-between">
                <div className="w-6 h-6 border-t-2 border-l-2 border-white rounded-tl-lg" />
                <div className="w-6 h-6 border-t-2 border-r-2 border-white rounded-tr-lg" />
              </div>
              <div className="flex justify-between">
                <div className="w-6 h-6 border-b-2 border-l-2 border-white rounded-bl-lg" />
                <div className="w-6 h-6 border-b-2 border-r-2 border-white rounded-br-lg" />
              </div>
            </div>
          </div>

          {/* Bottom Half: Identified Item Sheet */}
          <div className="relative z-10 -mx-3.5 -mt-4 bg-white rounded-t-[32px] overflow-hidden flex-1 flex flex-col justify-between">
            
            {/* Olive Green Header */}
            <div className="bg-[#749E35] px-5 py-3 flex items-center justify-between text-white">
              <div>
                <span className="text-[9px] font-bold uppercase tracking-wider text-white/80 block">
                  Identified Item
                </span>
                <h3 className="text-base font-black leading-tight">
                  Avocado , Egg Toast
                </h3>
              </div>
              <div className="px-3 py-1 rounded-full bg-[#5E8229] text-white font-black text-xs border border-white/20">
                512 Cals
              </div>
            </div>

            {/* Body */}
            <div className="p-4 space-y-3.5 flex-1 bg-white">
              {/* 4 Circular Macro Rings */}
              <div className="grid grid-cols-4 gap-1.5 text-center">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full border-[3.5px] border-[#FF7A00] flex items-center justify-center bg-white shadow-xs">
                    <span className="text-[10px] font-black text-brand-900 leading-none">18.6 g</span>
                  </div>
                  <span className="text-[9px] font-bold text-brand-900/60 mt-1">Protien</span>
                </div>

                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full border-[3.5px] border-[#00A3FF] flex items-center justify-center bg-white shadow-xs">
                    <span className="text-[10px] font-black text-brand-900 leading-none">38.4 g</span>
                  </div>
                  <span className="text-[9px] font-bold text-brand-900/60 mt-1">Carbs</span>
                </div>

                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full border-[3.5px] border-[#FFB800] flex items-center justify-center bg-white shadow-xs">
                    <span className="text-[10px] font-black text-brand-900 leading-none">28.6 g</span>
                  </div>
                  <span className="text-[9px] font-bold text-brand-900/60 mt-1">Fats</span>
                </div>

                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full border-[3.5px] border-[#10B981] flex items-center justify-center bg-white shadow-xs">
                    <span className="text-[10px] font-black text-brand-900 leading-none">6.3 g</span>
                  </div>
                  <span className="text-[9px] font-bold text-brand-900/60 mt-1">Fibre</span>
                </div>
              </div>

              {/* Detailed View Button */}
              <div className="flex justify-end pt-0.5">
                <button
                  onClick={() => onSelectProduct(sample)}
                  className="px-4 py-1.5 rounded-full bg-[#1A261D] hover:bg-[#2A3B2F] text-white text-[10px] font-extrabold shadow-soft transition-all active:scale-95"
                >
                  Detailed view
                </button>
              </div>

              {/* Ingredients Pill Tags */}
              <div className="space-y-1.5">
                <h4 className="text-[10px] font-black uppercase tracking-wider text-brand-900">
                  Ingredients
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {['Bread', 'Avacado', 'Eggs', 'Pepper', '+'].map((tag, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#E8F5E9] text-[#2E7D32] border border-[#C8E6C9]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Nav Mockup */}
            <div className="bg-white border-t border-brand-100 py-2 px-6 flex items-center justify-around text-brand-900/70 text-[9px] font-bold">
              <span className="flex flex-col items-center text-brand-900">
                <Home className="w-4 h-4 stroke-[2.5]" />
                Home
              </span>
              <span className="flex flex-col items-center">
                <Utensils className="w-4 h-4" />
                Recipes
              </span>
            </div>
          </div>

        </div>

        {/* ============================================================ */}
        {/* PHONE 3: TRACK FOOD HOME SCREEN (Right Screen in user screenshot) */}
        {/* ============================================================ */}
        <div className="w-[320px] h-[660px] rounded-[48px] bg-white p-3.5 shadow-2xl border-[6px] border-black/80 relative overflow-hidden flex flex-col justify-between shrink-0 group">
          
          {/* Phone Status Bar */}
          <div className="absolute top-4 inset-x-7 flex items-center justify-between text-white text-[10px] font-bold z-30 pointer-events-none">
            <span>5:13</span>
            <div className="w-20 h-4 bg-black rounded-full" />
            <span className="text-white">5G 100%</span>
          </div>

          {/* Top Curved Olive Green Header: "Eat better" */}
          <div className="relative -mx-3.5 -mt-3.5 bg-[#749E35] pt-10 pb-8 px-5 rounded-b-[40px] text-white">
            <div className="flex items-center justify-between">
              {/* Avatar A */}
              <div className="w-8 h-8 rounded-full bg-white text-[#749E35] font-black text-sm flex items-center justify-center shadow-xs">
                A
              </div>

              {/* Eat better Typography */}
              <div className="text-right">
                <span className="block text-2xl font-black leading-none">Eat</span>
                <span className="block text-[10px] font-bold tracking-[0.22em] uppercase -mt-0.5">better</span>
              </div>
            </div>
          </div>

          {/* Track Food Body */}
          <div className="space-y-4 pt-3 flex-1 overflow-y-auto no-scrollbar">
            
            {/* Calorie Widget */}
            <div className="flex items-center gap-4 px-1">
              <div className="relative w-16 h-16 rounded-full bg-white shadow-soft flex items-center justify-center shrink-0 border border-brand-100">
                <svg className="w-14 h-14 -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" fill="transparent" stroke="#F2FAF3" strokeWidth="8" />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="transparent"
                    stroke="#FF7A00"
                    strokeWidth="8"
                    strokeDasharray={251.2}
                    strokeDashoffset={251.2 - (251.2 * 0.65)}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-xs font-black text-brand-900 leading-none">1085</span>
                  <span className="text-[7px] font-bold text-brand-900/60">Cals</span>
                </div>
              </div>

              <h2 className="text-xl font-black text-brand-900 tracking-tight">
                Track food
              </h2>
            </div>

            {/* 4 Colored Meal Cards Grid */}
            <div className="grid grid-cols-2 gap-2.5">
              {/* Breakfast (Blue) */}
              <div className="bg-[#D4E8F8] rounded-[22px] p-3 flex flex-col justify-between h-20 shadow-xs">
                <div>
                  <span className="text-xs font-black text-brand-900">423 <span className="text-[9px] font-normal">Cals</span></span>
                  <span className="text-[10px] font-bold text-[#1B4F72] block">Breakfast</span>
                </div>
                <div className="self-end w-5 h-5 rounded-full bg-white text-brand-900/70 flex items-center justify-center text-xs font-bold shadow-xs">
                  +
                </div>
              </div>

              {/* Lunch (Pink) */}
              <div className="bg-[#FCD8D2] rounded-[22px] p-3 flex flex-col justify-between h-20 shadow-xs">
                <div>
                  <span className="text-xs font-black text-brand-900">396 <span className="text-[9px] font-normal">Cals</span></span>
                  <span className="text-[10px] font-bold text-[#78281F] block">Lunch</span>
                </div>
                <div className="self-end w-5 h-5 rounded-full bg-white text-brand-900/70 flex items-center justify-center text-xs font-bold shadow-xs">
                  +
                </div>
              </div>

              {/* Snack (Yellow) */}
              <div className="bg-[#FDF0D5] rounded-[22px] p-3 flex flex-col justify-between h-20 shadow-xs">
                <div>
                  <span className="text-xs font-black text-brand-900">266 <span className="text-[9px] font-normal">Cals</span></span>
                  <span className="text-[10px] font-bold text-[#7D6608] block">Snack</span>
                </div>
                <div className="self-end w-5 h-5 rounded-full bg-white text-brand-900/70 flex items-center justify-center text-xs font-bold shadow-xs">
                  +
                </div>
              </div>

              {/* Dinner (Purple) */}
              <div className="bg-[#E5DBF5] rounded-[22px] p-3 flex flex-col justify-between h-20 shadow-xs">
                <div>
                  <span className="text-xs font-black text-brand-900">0 <span className="text-[9px] font-normal">Cals</span></span>
                  <span className="text-[10px] font-bold text-[#512E5F] block">Dinner</span>
                </div>
                <div className="self-end w-5 h-5 rounded-full bg-white text-brand-900/70 flex items-center justify-center text-xs font-bold shadow-xs">
                  +
                </div>
              </div>
            </div>

            {/* Add More Meals Link */}
            <div className="text-center pt-0.5">
              <span className="text-[9px] font-bold text-brand-900/60 inline-flex items-center gap-1">
                <span className="w-3 h-3 border border-brand-900/40 rounded flex items-center justify-center text-[8px]">+</span>
                Add more meals
              </span>
            </div>

            {/* Promo Banner: Personalized Diet Plans */}
            <div className="rounded-[22px] p-2.5 bg-white border border-dashed border-brand-200 shadow-xs flex items-center gap-2.5">
              <div className="relative w-14 h-14 rounded-full shrink-0 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=180&q=80"
                  alt="Salad plate"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-0 inset-x-0 text-[6px] font-black text-white bg-[#EA580C] px-1 rounded-full text-center">
                  50% off
                </span>
              </div>
              <div className="flex-1 space-y-0.5">
                <span className="text-[8px] font-black text-[#749E35] block">Personalized Diet Plans</span>
                <h5 className="text-[11px] font-black text-brand-900 leading-tight">Let us Help</h5>
                <p className="text-[8px] text-brand-900/60 leading-tight">Get diet plans & guidance from certified Trainers</p>
              </div>
            </div>

          </div>

          {/* Bottom Floating Nav with Elevated Center Shutter */}
          <div className="relative -mx-3.5 -mb-3.5 bg-white border-t border-brand-100 px-6 py-2 flex items-center justify-between">
            <span className="flex flex-col items-center text-brand-900 text-[9px] font-bold">
              <Home className="w-4 h-4 stroke-[2.5]" />
              Home
            </span>

            {/* Elevated Center Camera Button */}
            <button
              onClick={onOpenLabelScanner}
              className="w-12 h-12 rounded-full bg-[#205A32] text-white flex items-center justify-center shadow-lg -translate-y-4 border-4 border-white hover:scale-105 active:scale-95 transition-all"
              title="Camera Scan"
            >
              <Camera className="w-5 h-5" />
            </button>

            <span className="flex flex-col items-center text-brand-900/60 text-[9px] font-bold">
              <Utensils className="w-4 h-4" />
              Recipes
            </span>
          </div>

        </div>

      </div>

    </div>
  );
};
