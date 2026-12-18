import React, { useState } from 'react';
import {
  Camera,
  Barcode as BarcodeIcon,
  Sparkles,
  ShieldCheck,
  HeartPulse,
  FileText,
  Globe2,
  ChevronRight
} from 'lucide-react';
import { AestheticHeroVisual } from './AestheticHeroVisual';
import type { ProductAnalysis } from '../types';

interface HeroSectionProps {
  onOpenLabelScanner: () => void;
  onOpenBarcodeScanner: () => void;
  onTrySample: () => void;
  onManualSubmit: (text: string, name?: string) => void;
  onInspectSample?: (product: ProductAnalysis) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenLabelScanner,
  onOpenBarcodeScanner,
  onTrySample,
  onManualSubmit,
  onInspectSample,
}) => {
  const [manualText, setManualText] = useState('');
  const [manualName, setManualName] = useState('');
  const [showManualBox, setShowManualBox] = useState(false);

  const handleManual = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualText.trim()) return;
    onManualSubmit(manualText.trim(), manualName.trim() || undefined);
  };

  return (
    <section className="relative overflow-hidden pt-8 pb-16 md:pt-16 md:pb-24 hero-gradient-mesh">
      {/* Subtle background decorative shapes */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[850px] h-[550px] bg-gradient-to-tr from-brand-100/60 via-brand-50/40 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Headlines & Actions */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-brand-200/90 shadow-soft-sm backdrop-blur-md">
              <span className="flex h-2 w-2 rounded-full bg-brand-500 animate-pulse" />
              <span className="text-xs font-bold text-brand-900 tracking-tight">
                AI Food Transparency & Label Intelligence
              </span>
            </div>

            {/* Headline and Subtitle */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-brand-900 tracking-tight leading-[1.08]">
                Know What <br className="hidden sm:inline" />
                <span className="relative inline-block text-brand-500">
                  You Eat.
                  <svg
                    className="absolute -bottom-2 left-0 w-full h-3 text-brand-200 -z-10"
                    viewBox="0 0 100 20"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0 15 Q 50 0, 100 15"
                      stroke="currentColor"
                      strokeWidth="6"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>
              <p className="text-lg sm:text-xl font-semibold text-brand-900/70 pt-1">
                Scan. Understand. Eat Better.
              </p>
            </div>

            {/* Description */}
            <p className="text-sm sm:text-base text-brand-900/70 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Demystify complicated food labels in seconds. Instant on-device OCR extracts printed ingredients, detects synthetic preservatives, checks against your personal allergies, and computes a transparent Nutri-Score.
            </p>

            {/* 3 Main Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              {/* Button 1: Scan Food Label */}
              <button
                onClick={onOpenLabelScanner}
                className="px-6 py-3.5 rounded-2xl bg-brand-500 hover:bg-brand-600 text-white font-extrabold text-sm shadow-soft-lg hover:shadow-soft-xl transition-all transform hover:-translate-y-0.5 active:scale-95 flex items-center gap-2.5 group"
              >
                <Camera className="w-5 h-5 text-white/90 group-hover:scale-110 transition-transform" />
                Scan Food Label
              </button>

              {/* Button 2: Scan Barcode */}
              <button
                onClick={onOpenBarcodeScanner}
                className="px-6 py-3.5 rounded-2xl bg-white hover:bg-brand-50 border-2 border-brand-500 text-brand-700 font-extrabold text-sm shadow-soft hover:shadow-soft-lg transition-all transform hover:-translate-y-0.5 active:scale-95 flex items-center gap-2.5 group"
              >
                <BarcodeIcon className="w-5 h-5 text-brand-500 group-hover:scale-110 transition-transform" />
                Scan Barcode
              </button>

              {/* Button 3: Try Sample */}
              <button
                onClick={onTrySample}
                className="px-5 py-3.5 rounded-2xl bg-brand-100/90 hover:bg-brand-200 text-brand-800 font-bold text-sm transition-all flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-brand-600" />
                Try Sample
              </button>
            </div>

            {/* Trust feature pills */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs font-semibold text-brand-900/80">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/80 border border-brand-100 shadow-soft-xs">
                <ShieldCheck className="w-4 h-4 text-brand-500" />
                Allergen Shield
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/80 border border-brand-100 shadow-soft-xs">
                <HeartPulse className="w-4 h-4 text-brand-500" />
                Nutri-Score A-E
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/80 border border-brand-100 shadow-soft-xs">
                <Globe2 className="w-4 h-4 text-brand-500" />
                Open Food Facts
              </span>
            </div>

            {/* Collapsible Manual Text Entry Option */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setShowManualBox(!showManualBox)}
                className="inline-flex items-center gap-1 text-xs font-bold text-brand-600 hover:text-brand-700 transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>{showManualBox ? 'Hide manual text entry' : 'Or paste ingredient list manually'}</span>
                <ChevronRight className={`w-3.5 h-3.5 transition-transform ${showManualBox ? 'rotate-90' : ''}`} />
              </button>
            </div>

            {showManualBox && (
              <form
                onSubmit={handleManual}
                className="bg-white p-5 rounded-3xl border border-brand-200 shadow-soft-lg space-y-3 text-left animate-fade-in"
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-brand-900 uppercase tracking-wider">
                    Direct Ingredient Text Analysis
                  </h4>
                  <span className="text-[10px] text-brand-900/50">Instant parsing</span>
                </div>
                <input
                  type="text"
                  value={manualName}
                  onChange={(e) => setManualName(e.target.value)}
                  placeholder="Product Name (e.g. Almond Granola Bar)"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-brand-200 bg-[#FAFCFA] focus:bg-white text-xs text-brand-900 focus:ring-2 focus:ring-brand-500 focus:outline-none"
                />
                <textarea
                  rows={3}
                  value={manualText}
                  onChange={(e) => setManualText(e.target.value)}
                  placeholder="Paste packaging ingredient list here (e.g. Rolled oats, sugar, palm oil, citric acid, soy lecithin, sea salt)..."
                  className="w-full p-3 rounded-xl border border-brand-200 bg-[#FAFCFA] focus:bg-white text-xs text-brand-900 focus:ring-2 focus:ring-brand-500 focus:outline-none resize-none font-sans"
                />
                <button
                  type="submit"
                  disabled={!manualText.trim()}
                  className="w-full py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-white font-bold text-xs shadow-soft transition-all"
                >
                  Analyse Ingredients Now →
                </button>
              </form>
            )}
          </div>

          {/* Right Column: High-Fidelity Aesthetic Interactive Scanner Visual */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center">
            <AestheticHeroVisual
              onInspectSample={(prod) => {
                if (onInspectSample) {
                  onInspectSample(prod);
                } else {
                  onTrySample();
                }
              }}
              onOpenScanner={onOpenLabelScanner}
            />
          </div>

        </div>

        {/* Bottom Trust & Feature Ribbon */}
        <div className="mt-16 pt-8 border-t border-brand-100/80 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-center">
          <div className="p-3">
            <span className="block text-2xl font-black text-brand-900">40,000+</span>
            <span className="block text-xs font-semibold text-brand-900/60 mt-0.5">
              Verified Additives & E-Numbers
            </span>
          </div>

          <div className="p-3">
            <span className="block text-2xl font-black text-brand-900">100%</span>
            <span className="block text-xs font-semibold text-brand-900/60 mt-0.5">
              Private On-Device OCR
            </span>
          </div>

          <div className="p-3">
            <span className="block text-2xl font-black text-brand-900">14 Major</span>
            <span className="block text-xs font-semibold text-brand-900/60 mt-0.5">
              Food Allergens Monitored
            </span>
          </div>

          <div className="p-3">
            <span className="block text-2xl font-black text-brand-900">3M+ Products</span>
            <span className="block text-xs font-semibold text-brand-900/60 mt-0.5">
              Open Food Facts Database
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
