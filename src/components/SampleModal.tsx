import React from 'react';
import { X, Sparkles } from 'lucide-react';
import { SAMPLE_PRODUCTS } from '../data/sampleProducts';
import type { ProductAnalysis } from '../types';

interface SampleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectSample: (sample: ProductAnalysis) => void;
}

export const SampleModal: React.FC<SampleModalProps> = ({
  isOpen,
  onClose,
  onSelectSample,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-900/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-soft-xl border border-brand-100 overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-brand-100 bg-[#FAFCFA]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-brand-100 text-brand-500 flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-lg text-brand-900">Try a Sample Food Product</h3>
              <p className="text-xs text-brand-900/60">Explore how the analyzer handles different nutritional profiles</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-brand-900/50 hover:text-brand-900 rounded-full hover:bg-brand-50 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List of samples */}
        <div className="p-6 overflow-y-auto space-y-4">
          {SAMPLE_PRODUCTS.map((sample, idx) => (
            <div
              key={idx}
              onClick={() => {
                onSelectSample(sample);
                onClose();
              }}
              className="group cursor-pointer p-5 rounded-2xl border border-brand-100 hover:border-brand-400 hover:shadow-soft-lg bg-[#FAFCFA] hover:bg-white transition-all flex items-start justify-between gap-4"
            >
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-2 py-0.5 rounded">
                    {sample.brand}
                  </span>
                  <span className="text-[11px] text-brand-900/50">Sample #{idx + 1}</span>
                </div>
                <h4 className="font-extrabold text-base text-brand-900 group-hover:text-brand-600 transition-colors">
                  {sample.productName}
                </h4>
                <p className="text-xs text-brand-900/70 line-clamp-2">
                  {sample.ingredientsRaw}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-brand-900/60">
                  <span>{sample.parsedIngredients.length} ingredients</span>
                  <span>•</span>
                  <span>{sample.additives.length} additives</span>
                  {sample.nutritionFacts?.sugars !== undefined && (
                    <>
                      <span>•</span>
                      <span>Sugars: {sample.nutritionFacts.sugars}g</span>
                    </>
                  )}
                </div>
              </div>

              {/* Health Score Preview */}
              {sample.healthScore && (
                <div
                  className="w-12 h-12 rounded-xl flex flex-col items-center justify-center font-black text-white shrink-0 shadow-soft-sm group-hover:scale-105 transition-transform"
                  style={{ backgroundColor: sample.healthScore.color }}
                >
                  <span className="text-base leading-none">{sample.healthScore.grade}</span>
                  <span className="text-[9px] opacity-90">{sample.healthScore.score}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
