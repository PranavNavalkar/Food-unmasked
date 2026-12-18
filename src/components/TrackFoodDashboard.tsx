import React, { useState } from 'react';
import {
  Plus,
  Camera,
  Barcode as BarcodeIcon,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import type { ProductAnalysis } from '../types';

interface TrackFoodDashboardProps {
  onOpenLabelScanner: () => void;
  onOpenBarcodeScanner: () => void;
  onTrySample: () => void;
  onSelectProduct: (product: ProductAnalysis) => void;
  recentScans: ProductAnalysis[];
}

export const TrackFoodDashboard: React.FC<TrackFoodDashboardProps> = ({
  onOpenLabelScanner,
  onOpenBarcodeScanner,
  onTrySample,
  onSelectProduct,
  recentScans,
}) => {
  // Meal tracker state
  const [meals] = useState([
    { id: 'breakfast', name: 'Breakfast', cals: 423, bg: 'bg-[#D6EAF8]', text: 'text-[#1B4F72]', fill: 70 },
    { id: 'lunch', name: 'Lunch', cals: 396, bg: 'bg-[#FADBD8]', text: 'text-[#78281F]', fill: 65 },
    { id: 'snack', name: 'Snack', cals: 266, bg: 'bg-[#FCF3CF]', text: 'text-[#7D6608]', fill: 45 },
    { id: 'dinner', name: 'Dinner', cals: 0, bg: 'bg-[#EBDEF0]', text: 'text-[#512E5F]', fill: 0 },
  ]);

  const totalCals = meals.reduce((acc, curr) => acc + curr.cals, 0);

  const handleAddMeal = () => {
    // Allows user to either scan or trigger sample
    onOpenLabelScanner();
  };

  return (
    <div className="w-full max-w-md mx-auto px-4 pb-28 pt-2 animate-fade-in space-y-6">
      
      {/* 1. Track food Calorie Meter Header */}
      <div className="flex items-center gap-5 pt-1">
        {/* Circular Calorie Gauge */}
        <div className="relative w-24 h-24 rounded-full bg-white shadow-soft flex items-center justify-center shrink-0 border border-brand-100">
          {/* SVG Progress Ring */}
          <svg className="w-20 h-20 -rotate-90" viewBox="0 0 100 100">
            {/* Background ring */}
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="transparent"
              stroke="#F2FAF3"
              strokeWidth="8"
            />
            {/* Orange/Brand progress arc */}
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

          {/* Centered Calorie Number */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-xl font-black text-brand-900 leading-none">
              {totalCals}
            </span>
            <span className="text-[10px] font-bold text-brand-900/60 mt-0.5">
              Cals
            </span>
          </div>
        </div>

        {/* Title & Today's Target */}
        <div className="space-y-1">
          <h2 className="text-2xl font-black text-brand-900 tracking-tight">
            Track food
          </h2>
          <p className="text-xs font-semibold text-brand-900/60">
            Daily Target: 2,100 kcal • 1,015 remaining
          </p>
          <div className="flex items-center gap-2 pt-0.5">
            <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100/80 px-2 py-0.5 rounded-full">
              Healthy Pace
            </span>
            <span className="text-[10px] font-bold text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full">
              4 Meals Logged
            </span>
          </div>
        </div>
      </div>

      {/* 2. 4-Grid Meal Cards (Breakfast, Lunch, Snack, Dinner) */}
      <div className="grid grid-cols-2 gap-3.5">
        {meals.map((meal) => (
          <div
            key={meal.id}
            className={`${meal.bg} rounded-[28px] p-4 flex flex-col justify-between h-28 shadow-soft-xs relative overflow-hidden transition-transform hover:scale-[1.02] cursor-pointer`}
            onClick={() => handleAddMeal()}
          >
            <div>
              <span className="text-lg font-black text-brand-900 block leading-tight">
                {meal.cals} <span className="text-xs font-bold text-brand-900/60">Cals</span>
              </span>
              <span className={`text-xs font-bold ${meal.text} mt-0.5 block`}>
                {meal.name}
              </span>
            </div>

            {/* Bottom Right Circular '+' Button */}
            <button
              type="button"
              className="self-end w-7 h-7 rounded-full bg-white text-brand-900/70 hover:text-brand-900 flex items-center justify-center shadow-soft-xs active:scale-90 transition-all"
              title={`Add food to ${meal.name}`}
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        ))}
      </div>

      {/* Add More Meals Link Button */}
      <div className="text-center -mt-1">
        <button
          onClick={onOpenLabelScanner}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-900/70 hover:text-brand-900 transition-colors py-1 px-3 rounded-full hover:bg-brand-50"
        >
          <div className="w-4 h-4 rounded border border-brand-900/40 flex items-center justify-center text-[10px]">
            +
          </div>
          <span>Add more meals</span>
        </button>
      </div>

      {/* Quick Launch Scanner Buttons */}
      <div className="p-4 rounded-[28px] bg-white border border-brand-100 shadow-soft-sm space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold uppercase tracking-wider text-brand-900/70">
            Quick Ingredient Scanner
          </span>
          <span className="text-[10px] font-bold text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full">
            Instant AI OCR
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={onOpenLabelScanner}
            className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-2xl bg-brand-50 hover:bg-brand-100/80 text-brand-900 transition-all text-center"
          >
            <div className="w-9 h-9 rounded-xl bg-brand-500 text-white flex items-center justify-center shadow-soft-xs">
              <Camera className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-bold">Label Scan</span>
          </button>

          <button
            onClick={onOpenBarcodeScanner}
            className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-2xl bg-brand-50 hover:bg-brand-100/80 text-brand-900 transition-all text-center"
          >
            <div className="w-9 h-9 rounded-xl bg-white border-2 border-brand-500 text-brand-500 flex items-center justify-center shadow-soft-xs">
              <BarcodeIcon className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-bold">Barcode</span>
          </button>

          <button
            onClick={onTrySample}
            className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-2xl bg-brand-50 hover:bg-brand-100/80 text-brand-900 transition-all text-center"
          >
            <div className="w-9 h-9 rounded-xl bg-brand-200 text-brand-800 flex items-center justify-center shadow-soft-xs">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-bold">Sample Food</span>
          </button>
        </div>
      </div>

      {/* 3. Promo Banner: "Personalized Diet Plans / Let us Help" */}
      <div className="rounded-[30px] p-4 bg-white border-2 border-dashed border-brand-200/90 shadow-soft-sm flex items-center gap-3.5 hover:shadow-soft transition-all cursor-pointer">
        {/* Left: Round Dish image with 50% off pill badge */}
        <div className="relative w-20 h-20 rounded-full shrink-0 overflow-hidden shadow-soft-xs border-2 border-white">
          <img
            src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=260&q=80"
            alt="Healthy Diet Salad"
            className="w-full h-full object-cover"
          />
          <span className="absolute bottom-1 inset-x-0 mx-auto w-fit text-[8px] font-black text-white bg-[#EA580C] px-1.5 py-0.2 rounded-full uppercase shadow-xs">
            50% off
          </span>
        </div>

        {/* Right Content */}
        <div className="flex-1 space-y-0.5">
          <span className="text-[11px] font-extrabold text-[#749E35] block">
            Personalized Diet Plans
          </span>
          <h4 className="text-sm font-black text-brand-900 leading-tight">
            Let us Help
          </h4>
          <p className="text-[11px] text-brand-900/60 leading-tight">
            Get diet plans and ingredient guidance from certified nutrition coaches.
          </p>
        </div>
      </div>

      {/* 4. Recent Scans quick shelf */}
      {recentScans.length > 0 && (
        <div className="space-y-2.5 pt-1">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-xs font-black uppercase tracking-wider text-brand-900">
              Recent Scans
            </h3>
            <span className="text-[11px] font-bold text-brand-600">
              {recentScans.length} Saved
            </span>
          </div>

          <div className="space-y-2">
            {recentScans.slice(0, 3).map((scan) => (
              <div
                key={scan.id}
                onClick={() => onSelectProduct(scan)}
                className="p-3.5 rounded-2xl bg-white border border-brand-100 hover:border-brand-300 shadow-soft-xs flex items-center justify-between gap-3 cursor-pointer transition-all"
              >
                <div className="flex items-center gap-3">
                  {scan.healthScore ? (
                    <div
                      className="w-9 h-9 rounded-xl flex flex-col items-center justify-center font-black text-white text-xs shrink-0 shadow-soft-xs"
                      style={{ backgroundColor: scan.healthScore.color }}
                    >
                      <span>{scan.healthScore.grade}</span>
                    </div>
                  ) : (
                    <div className="w-9 h-9 rounded-xl bg-brand-100 text-brand-700 font-bold text-xs flex items-center justify-center shrink-0">
                      SCAN
                    </div>
                  )}

                  <div>
                    <h5 className="font-extrabold text-xs text-brand-900 line-clamp-1">
                      {scan.productName}
                    </h5>
                    <p className="text-[10px] text-brand-900/60">
                      {scan.nutritionFacts?.calories ? `${scan.nutritionFacts.calories} kcal • ` : ''}
                      {scan.additives.length} additives
                    </p>
                  </div>
                </div>

                <ArrowRight className="w-4 h-4 text-brand-400 shrink-0" />
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
