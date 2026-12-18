import React, { useState, useMemo } from 'react';
import { Search, Filter, AlertTriangle, BookOpen, ShieldCheck } from 'lucide-react';
import { INGREDIENT_LIBRARY_DATA, type LibraryIngredient } from '../services/ingredientDatabase';

interface IngredientLibraryViewProps {
  onBack: () => void;
}

const CATEGORIES = [
  'All',
  'Preservative',
  'Sweetener',
  'Emulsifier',
  'Colorant',
  'Flavor Enhancer',
  'Nutrient',
  'Natural',
];

export const IngredientLibraryView: React.FC<IngredientLibraryViewProps> = ({ onBack }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedIngredient, setSelectedIngredient] = useState<LibraryIngredient | null>(null);

  const filteredItems = useMemo(() => {
    return INGREDIENT_LIBRARY_DATA.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.aliases.some((a) => a.toLowerCase().includes(searchQuery.toLowerCase())) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === 'All' || item.category.toLowerCase() === selectedCategory.toLowerCase();

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-100/70 px-3 py-1 rounded-lg">
            Food Science Database
          </span>
          <h1 className="text-3xl font-extrabold text-brand-900 mt-2">
            Ingredient & Additive Library
          </h1>
          <p className="text-sm text-brand-900/60 mt-1 max-w-xl">
            Search peer-reviewed food additives, preservatives, sweeteners, and nutrient definitions.
          </p>
        </div>

        <button
          onClick={onBack}
          className="self-start md:self-auto px-4 py-2 rounded-xl border border-brand-200 text-brand-900 text-xs font-semibold hover:bg-brand-50 transition-colors"
        >
          ← Return to Scanner
        </button>
      </div>

      {/* Search & Category Filter Bar */}
      <div className="bg-white rounded-3xl p-5 border border-brand-100 shadow-soft mb-8 space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by ingredient name, E-number (e.g. E330, MSG, Aspartame, Lecithin)..."
            className="w-full pl-12 pr-4 py-3 rounded-2xl border border-brand-200 bg-[#FAFCFA] focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500 text-sm text-brand-900"
          />
        </div>

        {/* Categories */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-xs font-bold text-brand-900/60 mr-2 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Category:
          </span>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-brand-500 text-white shadow-soft-sm'
                  : 'bg-brand-50 text-brand-900/70 hover:bg-brand-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Ingredients */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredItems.map((item, idx) => (
          <div
            key={idx}
            onClick={() => setSelectedIngredient(item)}
            className="group cursor-pointer bg-white rounded-3xl p-6 border border-brand-100 hover:border-brand-300 hover:shadow-soft-lg transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-3">
                <div>
                  <h3 className="font-extrabold text-base text-brand-900 group-hover:text-brand-600 transition-colors">
                    {item.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[11px] font-semibold text-brand-700 bg-brand-50 px-2 py-0.5 rounded">
                      {item.category}
                    </span>
                    {item.eNumber && (
                      <span className="text-[11px] font-mono font-bold text-brand-600 bg-brand-100 px-2 py-0.5 rounded">
                        {item.eNumber}
                      </span>
                    )}
                  </div>
                </div>

                {item.verified ? (
                  <span
                    className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-1 rounded-full border border-emerald-200 shrink-0"
                    title="Verified against peer-reviewed nutritional database"
                  >
                    <ShieldCheck className="w-3 h-3 text-emerald-600" />
                    Verified
                  </span>
                ) : (
                  <span className="text-[10px] text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                    Preliminary
                  </span>
                )}
              </div>

              <p className="text-xs text-brand-900/80 leading-relaxed mb-3 line-clamp-3">
                {item.description}
              </p>

              {item.potentialAllergen && (
                <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-[11px] font-semibold mb-3">
                  <AlertTriangle className="w-3 h-3 text-rose-600" />
                  Allergen: {item.potentialAllergen}
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-brand-100/80 flex items-center justify-between text-[11px] font-semibold text-brand-600 group-hover:translate-x-0.5 transition-transform">
              <span>View full scientific context</span>
              <span>→</span>
            </div>
          </div>
        ))}

        {filteredItems.length === 0 && (
          <div className="col-span-full py-16 text-center bg-white rounded-3xl border border-brand-100 p-8">
            <BookOpen className="w-12 h-12 text-brand-400 mx-auto mb-3" />
            <h3 className="font-bold text-lg text-brand-900 mb-1">No ingredients matched</h3>
            <p className="text-xs text-brand-900/60 max-w-sm mx-auto">
              We couldn't find an ingredient matching "{searchQuery}". Try searching by technical name or E-number.
            </p>
          </div>
        )}
      </div>

      {/* Ingredient Detail Modal */}
      {selectedIngredient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-900/60 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-soft-xl border border-brand-100 overflow-hidden flex flex-col max-h-[85vh]">
            <div className="flex items-center justify-between px-6 py-4 border-b border-brand-100 bg-[#FAFCFA]">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-brand-100 text-brand-500 flex items-center justify-center">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-brand-900">
                    {selectedIngredient.name}
                  </h3>
                  <span className="text-[11px] text-brand-600 font-semibold">
                    {selectedIngredient.category} {selectedIngredient.eNumber ? `• ${selectedIngredient.eNumber}` : ''}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setSelectedIngredient(null)}
                className="p-1.5 rounded-full text-brand-900/50 hover:bg-brand-50 hover:text-brand-900 transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 text-xs text-brand-900">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-900/60">
                  Database Verification:
                </span>
                {selectedIngredient.verified ? (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    <ShieldCheck className="w-3 h-3 text-emerald-600" />
                    Verified Scientific Reference
                  </span>
                ) : (
                  <span className="text-[10px] text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                    Preliminary Reference
                  </span>
                )}
              </div>

              <div>
                <h4 className="font-bold text-brand-900 uppercase tracking-wider text-[11px] mb-1">
                  Description & Origin
                </h4>
                <p className="leading-relaxed text-brand-900/80 bg-[#FAFCFA] p-3 rounded-xl border border-brand-100">
                  {selectedIngredient.description}
                </p>
              </div>

              <div>
                <h4 className="font-bold text-brand-900 uppercase tracking-wider text-[11px] mb-1">
                  Common Commercial Uses
                </h4>
                <p className="leading-relaxed text-brand-900/80 bg-[#FAFCFA] p-3 rounded-xl border border-brand-100">
                  {selectedIngredient.commonUses}
                </p>
              </div>

              <div>
                <h4 className="font-bold text-brand-900 uppercase tracking-wider text-[11px] mb-1">
                  Scientific Considerations & Safety Context
                </h4>
                <p className="leading-relaxed text-brand-900/80 bg-[#FAFCFA] p-3 rounded-xl border border-brand-100">
                  {selectedIngredient.considerations}
                </p>
              </div>

              {selectedIngredient.potentialAllergen && (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-900">
                  <div className="font-bold mb-0.5 flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-rose-600" />
                    Allergen Advisory
                  </div>
                  <p className="text-[11px] text-rose-800">
                    May cause allergic reactions in individuals sensitive to {selectedIngredient.potentialAllergen}.
                  </p>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-brand-100 bg-[#FAFCFA] text-right">
              <button
                onClick={() => setSelectedIngredient(null)}
                className="px-5 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs shadow-soft transition-all"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
