import React, { useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Share2,
  AlertTriangle,
  Info,
  CheckCircle2,
  HelpCircle,
  ShieldAlert,
  Flame,
  Scale,
  Sparkles,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import type { ProductAnalysis, SafetyStatus } from '../types';

interface AnalysisDashboardProps {
  product: ProductAnalysis;
  onBack: () => void;
  onSave: (product: ProductAnalysis) => void;
  isSaved?: boolean;
}

export const AnalysisDashboard: React.FC<AnalysisDashboardProps> = ({
  product,
  onBack,
  onSave,
  isSaved = false,
}) => {
  const [showScoreExplainer, setShowScoreExplainer] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'additives' | 'allergens' | 'natural'>('all');
  const [showRawText, setShowRawText] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: `Food Analysis: ${product.productName}`,
          text: `Nutritional and ingredient analysis for ${product.productName} on FoodLabel Scanner AI.`,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(
          `${product.productName} Analysis: Health Score ${product.healthScore?.score ?? 'N/A'}/100. ${product.additives.length} additives detected.`
        );
        setCopiedLink(true);
        setTimeout(() => setCopiedLink(false), 2000);
      }
    } catch (e) {
      // ignore
    }
  };

  const filteredIngredients = product.parsedIngredients.filter((item) => {
    if (selectedFilter === 'additives') return item.category === 'additive' || item.category === 'preservative' || !!item.eNumber;
    if (selectedFilter === 'allergens') return item.isAllergen;
    if (selectedFilter === 'natural') return item.category === 'natural' || item.category === 'nutrient' || item.category === 'general';
    return true;
  });

  const getStatusBadge = (status: SafetyStatus) => {
    switch (status) {
      case 'allergen_alert':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
            <AlertTriangle className="w-3 h-3" />
            Allergen Alert
          </span>
        );
      case 'review':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200">
            <Info className="w-3 h-3" />
            Review
          </span>
        );
      case 'informational':
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-brand-50 text-brand-700 border border-brand-200">
            <CheckCircle2 className="w-3 h-3" />
            Informational
          </span>
        );
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      {/* Top Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-brand-200 text-brand-900 text-sm font-semibold hover:bg-brand-50 transition-colors shadow-soft-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Scanner
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onSave(product)}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all shadow-soft-sm ${
              isSaved
                ? 'bg-brand-100 text-brand-700 border border-brand-300'
                : 'bg-white border border-brand-200 text-brand-900 hover:bg-brand-50'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-brand-600 text-brand-600' : ''}`} />
            {isSaved ? 'Saved in History' : 'Save Analysis'}
          </button>

          <button
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-brand-200 text-brand-900 text-sm font-semibold hover:bg-brand-50 transition-colors shadow-soft-sm"
          >
            <Share2 className="w-4 h-4" />
            {copiedLink ? 'Copied Summary!' : 'Share'}
          </button>
        </div>
      </div>

      {/* Product Title Card */}
      <div className="bg-white rounded-3xl p-6 md:p-8 border border-brand-100 shadow-soft mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              {product.brand && (
                <span className="text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-50 px-2.5 py-1 rounded-lg">
                  {product.brand}
                </span>
              )}
              {product.barcode && (
                <span className="text-xs font-mono text-brand-900/60 bg-gray-100 px-2 py-0.5 rounded">
                  Barcode: {product.barcode}
                </span>
              )}
              <span className="text-xs text-brand-900/60 bg-brand-100/60 px-2 py-0.5 rounded capitalize">
                Source: {product.source.replace('_', ' ')}
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-brand-900">
              {product.productName}
            </h1>
          </div>

          {/* Health Score Pill */}
          {product.healthScore && (
            <div className="flex items-center gap-3 bg-brand-50/80 p-3 rounded-2xl border border-brand-100 shrink-0">
              <div
                className="w-14 h-14 rounded-2xl flex flex-col items-center justify-center font-black text-white shadow-soft"
                style={{ backgroundColor: product.healthScore.color }}
              >
                <span className="text-xl leading-none">{product.healthScore.grade}</span>
                <span className="text-[10px] opacity-90">{product.healthScore.score}/100</span>
              </div>
              <div className="text-left">
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-900/60 block">
                  Food Summary Score
                </span>
                <span className="text-sm font-bold text-brand-900 block">
                  {product.healthScore.label}
                </span>
                <button
                  onClick={() => setShowScoreExplainer(!showScoreExplainer)}
                  className="text-[11px] font-semibold text-brand-600 hover:text-brand-700 flex items-center gap-1 mt-0.5"
                >
                  <HelpCircle className="w-3 h-3" />
                  {showScoreExplainer ? 'Hide calculation' : 'How was this scored?'}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Transparent Score Calculation Explainer Dropdown */}
        {showScoreExplainer && product.healthScore && (
          <div className="mt-6 p-5 bg-[#F9FCFA] rounded-2xl border border-brand-200 text-xs text-brand-900/80 space-y-3 animate-fade-in">
            <div className="flex items-center justify-between font-bold text-brand-900 text-sm">
              <span className="flex items-center gap-1.5">
                <Scale className="w-4 h-4 text-brand-500" />
                Transparent Nutritional Balance Model
              </span>
              <span className="text-xs text-brand-600">
                {product.healthScore.isEstimated ? 'Baseline Estimation' : 'Verified Formula'}
              </span>
            </div>
            <p className="leading-relaxed">
              Our food summary score is calculated using transparent nutritional parameters (modeled on the UK FSA / Nutri-Score standards). It evaluates negative points (saturated fat, high sugars, excessive salt, energy density) balanced against positive points (fiber, protein, healthy whole ingredients).
            </p>
            <div className="bg-white p-3 rounded-xl border border-brand-100 space-y-1.5 font-medium">
              <div className="text-[11px] font-bold text-brand-900 uppercase tracking-wider">Evaluation Factors:</div>
              {product.healthScore.explanation.map((item, idx) => (
                <div key={idx} className="flex items-start gap-1.5 text-xs text-brand-900/80">
                  <span className="text-brand-500">•</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-brand-900/60 italic">
              Disclaimer: This score is an educational aid to facilitate dietary comparison. It is not a medical diagnosis or clinical prescription, and does not classify any food as entirely safe or dangerous.
            </p>
          </div>
        )}
      </div>

      {/* PERSONALIZED ALLERGEN WARNING BANNER */}
      {product.allergenMatches && product.allergenMatches.length > 0 && (
        <div className="bg-rose-50 border-2 border-rose-300 rounded-3xl p-6 mb-6 shadow-soft-sm animate-fade-in">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center shrink-0">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="font-extrabold text-rose-900 text-base md:text-lg mb-1 flex items-center gap-2">
                Declared Allergen Alert
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-rose-200 text-rose-800">
                  {product.allergenMatches.length} Match{product.allergenMatches.length > 1 ? 'es' : ''}
                </span>
              </h3>
              <p className="text-xs text-rose-800 leading-relaxed mb-3">
                Based on your declared allergy profile, this product contains ingredients that may trigger an allergic reaction:
              </p>

              <div className="space-y-2 mb-3">
                {product.allergenMatches.map((match, idx) => (
                  <div
                    key={idx}
                    className="p-3 bg-white/90 rounded-xl border border-rose-200 text-xs text-rose-950 flex flex-col md:flex-row md:items-center justify-between gap-1"
                  >
                    <span>
                      Declared Allergy: <strong className="text-rose-700">{match.allergen}</strong>
                    </span>
                    <span className="text-rose-900/70">
                      Matched Ingredient: <code className="bg-rose-100/80 px-2 py-0.5 rounded font-bold text-rose-800">{match.matchedIngredient}</code>
                    </span>
                  </div>
                ))}
              </div>

              <p className="text-[11px] text-rose-700/80 italic leading-relaxed">
                * Note: Incomplete labels, shared manufacturing facilities, and supplier changes can lead to unlisted trace allergens. This tool does not guarantee that a product is allergen-free. Always check physical packaging warnings.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Top 14 Common Allergens Notice if no personal match */}
      {product.allergensFound && product.allergensFound.length > 0 && (!product.allergenMatches || product.allergenMatches.length === 0) && (
        <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-4 mb-6 flex items-start gap-3 text-xs text-amber-900">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Common Allergens Identified on Label: </span>
            <span>{product.allergensFound.join(', ')}. </span>
            <span className="text-amber-800/80">Always review before consumption if you have specific food sensitivities.</span>
          </div>
        </div>
      )}

      {/* Grid: Nutrition Facts + Additives Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {/* Nutrition Facts Column */}
        <div className="md:col-span-1 bg-white rounded-3xl p-6 border border-brand-100 shadow-soft flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-brand-100">
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-brand-500" />
                <h3 className="font-bold text-brand-900 text-base">Nutrition Facts</h3>
              </div>
              <span className="text-[11px] text-brand-900/50">per 100g / ml</span>
            </div>

            {product.nutritionFacts && (product.nutritionFacts.calories !== undefined || product.nutritionFacts.sugars !== undefined) ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-brand-50/60">
                  <span className="text-xs text-brand-900/70 font-medium">Calories</span>
                  <span className="text-sm font-extrabold text-brand-900">
                    {product.nutritionFacts.calories !== undefined ? `${product.nutritionFacts.calories} kcal` : '—'}
                  </span>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-brand-100">
                  <span className="text-xs text-brand-900/70 font-medium">Sugars</span>
                  <span className={`text-sm font-extrabold ${product.nutritionFacts.sugars && product.nutritionFacts.sugars > 15 ? 'text-amber-600' : 'text-brand-900'}`}>
                    {product.nutritionFacts.sugars !== undefined ? `${product.nutritionFacts.sugars}g` : '—'}
                  </span>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-brand-100">
                  <span className="text-xs text-brand-900/70 font-medium">Total Fat</span>
                  <span className="text-sm font-extrabold text-brand-900">
                    {product.nutritionFacts.fat !== undefined ? `${product.nutritionFacts.fat}g` : '—'}
                  </span>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-brand-100 pl-5">
                  <span className="text-xs text-brand-900/60">of which Saturated</span>
                  <span className="text-sm font-bold text-brand-900">
                    {product.nutritionFacts.saturatedFat !== undefined ? `${product.nutritionFacts.saturatedFat}g` : '—'}
                  </span>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-brand-100">
                  <span className="text-xs text-brand-900/70 font-medium">Protein</span>
                  <span className="text-sm font-extrabold text-brand-900">
                    {product.nutritionFacts.protein !== undefined ? `${product.nutritionFacts.protein}g` : '—'}
                  </span>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-brand-100">
                  <span className="text-xs text-brand-900/70 font-medium">Sodium / Salt</span>
                  <span className="text-sm font-extrabold text-brand-900">
                    {product.nutritionFacts.salt !== undefined ? `${product.nutritionFacts.salt}g salt` : (product.nutritionFacts.sodium ? `${product.nutritionFacts.sodium}mg sodium` : '—')}
                  </span>
                </div>

                {product.nutritionFacts.fiber !== undefined && (
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-brand-50/60">
                    <span className="text-xs text-brand-900/70 font-medium">Dietary Fiber</span>
                    <span className="text-sm font-extrabold text-brand-900">
                      {product.nutritionFacts.fiber}g
                    </span>
                  </div>
                )}
              </div>
            ) : (
              <div className="py-8 text-center text-xs text-brand-900/60">
                <Info className="w-6 h-6 text-brand-400 mx-auto mb-2" />
                Nutrition values were not specified on this digital record.
              </div>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-brand-100 text-[11px] text-brand-900/50">
            Source: Official food label nutrition statement. Values subject to manufacturer batch rounding.
          </div>
        </div>

        {/* Food Additives & Preservatives Column */}
        <div className="md:col-span-2 bg-white rounded-3xl p-6 border border-brand-100 shadow-soft flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-brand-100">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-brand-500" />
                <h3 className="font-bold text-brand-900 text-base">Additives & Preservatives</h3>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-brand-100 text-brand-700">
                {product.additives.length} Detected
              </span>
            </div>

            {product.additives.length > 0 ? (
              <div className="space-y-3">
                {product.additives.map((additive, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-[#FAFCFA] border border-brand-100 hover:border-brand-200 transition-colors"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-brand-900 text-sm">{additive.cleanName}</span>
                        {additive.eNumber && (
                          <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-brand-100 text-brand-800 font-semibold">
                            {additive.eNumber}
                          </span>
                        )}
                        {additive.verified && (
                          <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-medium">
                            Verified
                          </span>
                        )}
                      </div>
                      {getStatusBadge(additive.safetyStatus)}
                    </div>

                    <p className="text-xs text-brand-900/80 leading-relaxed mb-1.5">
                      {additive.description}
                    </p>

                    {additive.considerations && (
                      <p className="text-[11px] text-brand-900/60 leading-normal bg-white p-2 rounded-xl border border-brand-100/80">
                        <strong>Context:</strong> {additive.considerations}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center text-xs text-brand-900/70">
                <CheckCircle2 className="w-8 h-8 text-brand-500 mx-auto mb-2" />
                <strong className="block text-brand-900 mb-1">No Formulated Additives Detected</strong>
                This product does not list synthetic preservatives, stabilizers, or artificial colorants in its ingredient record.
              </div>
            )}
          </div>

          <div className="mt-4 pt-3 border-t border-brand-100 text-[11px] text-brand-900/50">
            Educational Notice: Additives are regulated functional compounds. They are not inherently harmful simply because of their technical classification.
          </div>
        </div>
      </div>

      {/* Full Ingredient List Section */}
      <div className="bg-white rounded-3xl p-6 md:p-8 border border-brand-100 shadow-soft">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-brand-100">
          <div>
            <h3 className="font-bold text-brand-900 text-lg">Full Ingredient Breakdown</h3>
            <p className="text-xs text-brand-900/60">
              {product.parsedIngredients.length} ingredients parsed from packaging
            </p>
          </div>

          {/* Filter Chips */}
          <div className="flex flex-wrap gap-1.5">
            {(['all', 'additives', 'allergens', 'natural'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition-all ${
                  selectedFilter === filter
                    ? 'bg-brand-500 text-white shadow-soft-sm'
                    : 'bg-brand-50 text-brand-900/70 hover:bg-brand-100'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Ingredients Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredIngredients.map((item, index) => (
            <div
              key={item.id || index}
              className={`p-3.5 rounded-2xl border transition-all ${
                item.isAllergen
                  ? 'bg-rose-50/50 border-rose-200'
                  : item.safetyStatus === 'review'
                  ? 'bg-amber-50/50 border-amber-200'
                  : 'bg-[#FAFCFA] border-brand-100 hover:border-brand-200'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="font-bold text-xs text-brand-900 truncate" title={item.name}>
                  {item.cleanName}
                </span>
                {getStatusBadge(item.safetyStatus)}
              </div>
              <p className="text-[11px] text-brand-900/70 line-clamp-2 leading-relaxed">
                {item.description}
              </p>
              {item.eNumber && (
                <span className="mt-2 inline-block text-[10px] font-mono font-bold text-brand-600 bg-brand-100 px-1.5 py-0.5 rounded">
                  {item.eNumber}
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Collapsible Raw Label Text */}
        <div className="mt-6 pt-4 border-t border-brand-100">
          <button
            onClick={() => setShowRawText(!showRawText)}
            className="text-xs font-semibold text-brand-600 hover:text-brand-700 flex items-center gap-1.5"
          >
            {showRawText ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            {showRawText ? 'Hide Raw Label Text' : 'View Raw Extracted Packaging Text'}
          </button>

          {showRawText && (
            <div className="mt-3 p-4 rounded-2xl bg-[#FAFCFA] border border-brand-100 text-xs font-mono text-brand-900/80 leading-relaxed break-words animate-fade-in">
              {product.ingredientsRaw || 'No raw ingredients string available.'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
