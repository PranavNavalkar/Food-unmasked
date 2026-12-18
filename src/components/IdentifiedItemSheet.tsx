import React from 'react';
import { ArrowLeft, ArrowRight, AlertTriangle } from 'lucide-react';
import type { ProductAnalysis } from '../types';

interface IdentifiedItemSheetProps {
  product: ProductAnalysis;
  onBack: () => void;
  onOpenDetailedView: () => void;
}

export const IdentifiedItemSheet: React.FC<IdentifiedItemSheetProps> = ({
  product,
  onBack,
  onOpenDetailedView,
}) => {
  // Extract or compute macros
  const calories = product.nutritionFacts?.calories ?? 480;
  const protein = product.nutritionFacts?.protein ?? 18.6;
  const carbs = product.nutritionFacts?.carbohydrates ?? 38.4;
  const fat = product.nutritionFacts?.fat ?? 28.6;
  const fiber = product.nutritionFacts?.fiber ?? (product.nutritionFacts?.sugars ? product.nutritionFacts.sugars : 6.3);

  // Fallback image if not present
  const heroImage = product.imageUrl ||
    'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80';

  const ingredientsList = product.parsedIngredients.slice(0, 6);

  return (
    <div className="relative w-full max-w-md mx-auto min-h-screen bg-black flex flex-col justify-between overflow-hidden animate-fade-in pb-20">
      
      {/* 1. Top Section: Camera / Scanned Photo Frame */}
      <div className="relative w-full h-[360px] bg-black overflow-hidden flex items-center justify-center">
        <img
          src={heroImage}
          alt={product.productName}
          className="w-full h-full object-cover opacity-90"
        />

        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80" />

        {/* Circular Back Arrow Button in Top Left */}
        <button
          onClick={onBack}
          className="absolute top-5 left-5 w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center backdrop-blur-md transition-all active:scale-90 z-20"
          title="Back"
        >
          <ArrowLeft className="w-5 h-5 stroke-[2.5]" />
        </button>

        {/* White Corner Brackets Scanning Reticle */}
        <div className="absolute inset-10 pointer-events-none flex flex-col justify-between p-2">
          <div className="flex justify-between">
            <div className="w-8 h-8 border-t-4 border-l-4 border-white rounded-tl-xl shadow-xs" />
            <div className="w-8 h-8 border-t-4 border-r-4 border-white rounded-tr-xl shadow-xs" />
          </div>
          <div className="flex justify-between">
            <div className="w-8 h-8 border-b-4 border-l-4 border-white rounded-bl-xl shadow-xs" />
            <div className="w-8 h-8 border-b-4 border-r-4 border-white rounded-br-xl shadow-xs" />
          </div>
        </div>
      </div>

      {/* 2. Bottom Sheet: Identified Item Details */}
      <div className="relative z-10 -mt-8 rounded-t-[36px] bg-white overflow-hidden shadow-soft-xl flex-1 flex flex-col justify-between">
        
        {/* Olive Green Banner */}
        <div className="bg-[#749E35] px-6 py-4 flex items-center justify-between text-white">
          <div className="space-y-0.5 max-w-[70%]">
            <span className="text-[10px] font-bold uppercase tracking-wider text-white/80 block">
              Identified Item
            </span>
            <h2 className="text-xl font-black leading-tight tracking-tight truncate">
              {product.productName}
            </h2>
          </div>

          {/* Calories Pill */}
          <div className="px-3.5 py-1.5 rounded-full bg-[#5D8128] text-white font-black text-sm shadow-soft-xs border border-white/20 shrink-0">
            {calories} Cals
          </div>
        </div>

        {/* Sheet Content */}
        <div className="p-6 space-y-6 bg-white flex-1">
          
          {/* 4 Circular Macro Progress Rings */}
          <div className="grid grid-cols-4 gap-2 text-center">
            {/* Protein (Orange) */}
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full border-4 border-[#FF7A00] flex items-center justify-center bg-white shadow-soft-xs">
                <span className="text-[11px] font-black text-brand-900 leading-tight">
                  {protein}g
                </span>
              </div>
              <span className="text-[10px] font-bold text-brand-900/60 mt-1">
                Protein
              </span>
            </div>

            {/* Carbs (Cyan/Blue) */}
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full border-4 border-[#00A3FF] flex items-center justify-center bg-white shadow-soft-xs">
                <span className="text-[11px] font-black text-brand-900 leading-tight">
                  {carbs}g
                </span>
              </div>
              <span className="text-[10px] font-bold text-brand-900/60 mt-1">
                Carbs
              </span>
            </div>

            {/* Fats (Amber/Yellow) */}
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full border-4 border-[#FFB800] flex items-center justify-center bg-white shadow-soft-xs">
                <span className="text-[11px] font-black text-brand-900 leading-tight">
                  {fat}g
                </span>
              </div>
              <span className="text-[10px] font-bold text-brand-900/60 mt-1">
                Fats
              </span>
            </div>

            {/* Fibre (Teal/Green) */}
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full border-4 border-[#10B981] flex items-center justify-center bg-white shadow-soft-xs">
                <span className="text-[11px] font-black text-brand-900 leading-tight">
                  {fiber}g
                </span>
              </div>
              <span className="text-[10px] font-bold text-brand-900/60 mt-1">
                Fibre
              </span>
            </div>
          </div>

          {/* Detailed View Action Button */}
          <div className="flex justify-end pt-1">
            <button
              onClick={onOpenDetailedView}
              className="px-5 py-2 rounded-full bg-[#1A261D] hover:bg-[#2A3B2F] text-white text-xs font-bold shadow-soft transition-all active:scale-95 flex items-center gap-1.5"
            >
              <span>Detailed view</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Allergen Match Alert if present */}
          {product.allergenMatches && product.allergenMatches.length > 0 && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-2xl flex items-center gap-2.5 text-xs text-rose-900">
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>
                <strong>Allergen Alert:</strong> Contains {product.allergenMatches.map(m => m.allergen).join(', ')}
              </span>
            </div>
          )}

          {/* Ingredients Section */}
          <div className="space-y-2 pt-1">
            <h4 className="text-xs font-black uppercase tracking-wider text-brand-900">
              Ingredients
            </h4>
            <div className="flex flex-wrap gap-2">
              {ingredientsList.map((item, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 rounded-full text-xs font-bold bg-[#E8F5E9] text-[#2E7D32] border border-[#C8E6C9] shadow-soft-xs"
                >
                  {item.cleanName}
                </span>
              ))}
              <button
                onClick={onOpenDetailedView}
                className="w-8 h-8 rounded-full border-2 border-dashed border-brand-300 text-brand-600 font-bold flex items-center justify-center text-sm hover:bg-brand-50"
                title="View all ingredients"
              >
                +
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
