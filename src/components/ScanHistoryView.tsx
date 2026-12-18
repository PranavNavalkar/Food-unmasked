import React, { useState } from 'react';
import {
  History,
  Trash2,
  ArrowRight,
  GitCompare,
  Cloud,
  HardDrive,
  X
} from 'lucide-react';
import type { ProductAnalysis } from '../types';

interface ScanHistoryViewProps {
  history: ProductAnalysis[];
  onOpenProduct: (product: ProductAnalysis) => void;
  onDeleteScan: (id: string) => void;
  onClearHistory: () => void;
  onBack: () => void;
  isAuthenticated: boolean;
}

export const ScanHistoryView: React.FC<ScanHistoryViewProps> = ({
  history,
  onOpenProduct,
  onDeleteScan,
  onClearHistory,
  onBack,
  isAuthenticated,
}) => {
  const [selectedForComparison, setSelectedForComparison] = useState<string[]>([]);
  const [showComparisonModal, setShowComparisonModal] = useState(false);

  const toggleSelectForCompare = (id: string) => {
    if (selectedForComparison.includes(id)) {
      setSelectedForComparison(selectedForComparison.filter(x => x !== id));
    } else {
      if (selectedForComparison.length >= 2) {
        // Replace second
        setSelectedForComparison([selectedForComparison[0], id]);
      } else {
        setSelectedForComparison([...selectedForComparison, id]);
      }
    }
  };

  const compareItems = history.filter(item => selectedForComparison.includes(item.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-600 bg-brand-100/70 px-3 py-0.5 rounded-lg">
              Scans & Comparisons
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] text-brand-900/60 bg-white border border-brand-200 px-2.5 py-0.5 rounded-full shadow-soft-sm">
              {isAuthenticated ? (
                <>
                  <Cloud className="w-3 h-3 text-brand-500" /> Cloud Synced
                </>
              ) : (
                <>
                  <HardDrive className="w-3 h-3 text-gray-500" /> Local Guest History
                </>
              )}
            </span>
          </div>
          <h1 className="text-3xl font-extrabold text-brand-900">Recent Food Scans</h1>
        </div>

        <div className="flex items-center gap-2">
          {history.length > 0 && (
            <button
              onClick={onClearHistory}
              className="px-3 py-2 rounded-xl border border-rose-200 text-rose-700 hover:bg-rose-50 text-xs font-semibold transition-colors flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear History
            </button>
          )}
          <button
            onClick={onBack}
            className="px-4 py-2 rounded-xl border border-brand-200 text-brand-900 text-xs font-semibold hover:bg-brand-50 transition-colors"
          >
            ← Return to Scanner
          </button>
        </div>
      </div>

      {/* Comparison Action Bar if 2 items selected */}
      {selectedForComparison.length > 0 && (
        <div className="bg-brand-500 text-white rounded-2xl p-4 mb-6 shadow-soft flex items-center justify-between animate-fade-in">
          <div className="flex items-center gap-2 text-xs font-semibold">
            <GitCompare className="w-4 h-4 text-brand-200" />
            <span>
              {selectedForComparison.length} of 2 products selected for side-by-side comparison
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSelectedForComparison([])}
              className="px-3 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-medium transition-colors"
            >
              Reset
            </button>
            <button
              disabled={selectedForComparison.length < 2}
              onClick={() => setShowComparisonModal(true)}
              className="px-4 py-1.5 rounded-xl bg-white text-brand-700 disabled:opacity-50 text-xs font-bold transition-all shadow-soft"
            >
              Compare Products Side-by-Side →
            </button>
          </div>
        </div>
      )}

      {/* Scans List */}
      <div className="space-y-3">
        {history.map((scan) => {
          const isSelected = selectedForComparison.includes(scan.id);
          const dateStr = new Date(scan.timestamp).toLocaleDateString(undefined, {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          });

          return (
            <div
              key={scan.id}
              className={`bg-white rounded-2xl p-5 border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                isSelected
                  ? 'border-brand-500 ring-2 ring-brand-100 shadow-soft'
                  : 'border-brand-100 hover:border-brand-200 shadow-soft-sm'
              }`}
            >
              <div className="flex items-start sm:items-center gap-4">
                {/* Compare Checkbox */}
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => toggleSelectForCompare(scan.id)}
                  title="Select for comparison"
                  className="mt-1 sm:mt-0 w-4 h-4 text-brand-500 rounded border-brand-300 focus:ring-brand-500 cursor-pointer"
                />

                {/* Score badge */}
                {scan.healthScore ? (
                  <div
                    className="w-12 h-12 rounded-xl flex flex-col items-center justify-center font-black text-white shrink-0 shadow-soft-sm"
                    style={{ backgroundColor: scan.healthScore.color }}
                  >
                    <span className="text-base leading-none">{scan.healthScore.grade}</span>
                    <span className="text-[9px] opacity-90">{scan.healthScore.score}</span>
                  </div>
                ) : (
                  <div className="w-12 h-12 rounded-xl bg-brand-100 text-brand-600 flex items-center justify-center font-bold text-xs shrink-0">
                    SCAN
                  </div>
                )}

                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-extrabold text-brand-900 text-base">
                      {scan.productName}
                    </h3>
                    {scan.brand && (
                      <span className="text-[11px] font-semibold text-brand-600 bg-brand-50 px-2 py-0.5 rounded">
                        {scan.brand}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-brand-900/60 mt-1">
                    <span>{dateStr}</span>
                    <span>•</span>
                    <span className="capitalize">{scan.source.replace('_', ' ')}</span>
                    <span>•</span>
                    <span>{scan.parsedIngredients.length} ingredients</span>
                    {scan.additives.length > 0 && (
                      <>
                        <span>•</span>
                        <span className="text-amber-700 font-medium">
                          {scan.additives.length} additives
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center">
                <button
                  onClick={() => onDeleteScan(scan.id)}
                  className="p-2 rounded-xl text-brand-900/40 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                  title="Delete from history"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                <button
                  onClick={() => onOpenProduct(scan)}
                  className="px-4 py-2 rounded-xl bg-brand-50 hover:bg-brand-100 text-brand-900 font-semibold text-xs transition-colors flex items-center gap-1.5"
                >
                  View Analysis
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}

        {history.length === 0 && (
          <div className="py-20 text-center bg-white rounded-3xl border border-brand-100 p-8 shadow-soft-sm">
            <History className="w-12 h-12 text-brand-300 mx-auto mb-3" />
            <h3 className="font-bold text-lg text-brand-900 mb-1">No Scans Saved Yet</h3>
            <p className="text-xs text-brand-900/60 max-w-sm mx-auto mb-4">
              Use the camera or barcode scanner on any food product, and your analysis results will appear here.
            </p>
            <button
              onClick={onBack}
              className="px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs shadow-soft transition-all"
            >
              Start First Scan
            </button>
          </div>
        )}
      </div>

      {/* Side-by-Side Product Comparison Modal */}
      {showComparisonModal && compareItems.length === 2 && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-900/60 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-3xl bg-white rounded-3xl shadow-soft-xl border border-brand-100 overflow-hidden flex flex-col max-h-[90vh]">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-brand-100 bg-[#FAFCFA]">
              <div className="flex items-center gap-2">
                <GitCompare className="w-5 h-5 text-brand-500" />
                <h3 className="font-extrabold text-base text-brand-900">Product Comparison</h3>
              </div>
              <button
                onClick={() => setShowComparisonModal(false)}
                className="p-1.5 rounded-full text-brand-900/50 hover:bg-brand-50 hover:text-brand-900 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Comparison Table */}
            <div className="p-6 overflow-y-auto space-y-6 text-xs text-brand-900">
              <div className="grid grid-cols-2 gap-4 pb-4 border-b border-brand-100">
                {compareItems.map((prod, i) => (
                  <div key={i} className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-brand-600">
                      Product {i + 1}
                    </span>
                    <h4 className="font-extrabold text-sm md:text-base text-brand-900">
                      {prod.productName}
                    </h4>
                    {prod.brand && <p className="text-xs text-brand-900/60">{prod.brand}</p>}
                    {prod.healthScore && (
                      <div className="mt-2 inline-flex items-center gap-2 px-2.5 py-1 rounded-xl bg-brand-50 border border-brand-200">
                        <span
                          className="w-6 h-6 rounded-lg text-white font-black text-xs flex items-center justify-center"
                          style={{ backgroundColor: prod.healthScore.color }}
                        >
                          {prod.healthScore.grade}
                        </span>
                        <span className="font-bold text-xs">{prod.healthScore.score}/100</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Nutritional Metric Comparisons */}
              <div className="space-y-2">
                <h5 className="font-bold text-brand-900 uppercase tracking-wider text-[11px] mb-2">
                  Nutritional Values (per 100g)
                </h5>

                {[
                  { label: 'Calories', key: 'calories', unit: 'kcal' },
                  { label: 'Sugars', key: 'sugars', unit: 'g' },
                  { label: 'Saturated Fat', key: 'saturatedFat', unit: 'g' },
                  { label: 'Total Fat', key: 'fat', unit: 'g' },
                  { label: 'Protein', key: 'protein', unit: 'g' },
                  { label: 'Dietary Fiber', key: 'fiber', unit: 'g' },
                ].map((row, rIdx) => {
                  const val1 = (compareItems[0].nutritionFacts as any)?.[row.key];
                  const val2 = (compareItems[1].nutritionFacts as any)?.[row.key];

                  return (
                    <div key={rIdx} className="p-3 bg-[#FAFCFA] rounded-xl border border-brand-100 flex items-center justify-between">
                      <div className="w-2/5 font-semibold text-brand-900">
                        {val1 !== undefined ? `${val1} ${row.unit}` : '—'}
                      </div>
                      <div className="w-1/5 text-center text-brand-900/60 font-bold uppercase text-[10px]">
                        {row.label}
                      </div>
                      <div className="w-2/5 text-right font-semibold text-brand-900">
                        {val2 !== undefined ? `${val2} ${row.unit}` : '—'}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Additives & Allergens comparison */}
              <div className="space-y-2 pt-2">
                <h5 className="font-bold text-brand-900 uppercase tracking-wider text-[11px] mb-2">
                  Ingredients & Additives
                </h5>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-brand-50/60 border border-brand-100 space-y-1">
                    <div className="font-bold text-xs text-brand-900">
                      {compareItems[0].additives.length} Additives Detected
                    </div>
                    <div className="text-[11px] text-brand-900/70">
                      {compareItems[0].additives.map(a => a.cleanName).join(', ') || 'No additives'}
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-brand-50/60 border border-brand-100 space-y-1">
                    <div className="font-bold text-xs text-brand-900">
                      {compareItems[1].additives.length} Additives Detected
                    </div>
                    <div className="text-[11px] text-brand-900/70">
                      {compareItems[1].additives.map(a => a.cleanName).join(', ') || 'No additives'}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-brand-100 bg-[#FAFCFA] flex justify-end">
              <button
                onClick={() => setShowComparisonModal(false)}
                className="px-5 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs shadow-soft transition-all"
              >
                Close Comparison
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
