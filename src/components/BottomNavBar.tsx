import React from 'react';
import { Home, Camera, Utensils, History } from 'lucide-react';

interface BottomNavBarProps {
  currentView: 'scanner' | 'library' | 'history' | 'dashboard' | 'sheet';
  onChangeView: (view: 'scanner' | 'library' | 'history' | 'dashboard') => void;
  onOpenScanner: () => void;
  historyCount: number;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({
  currentView,
  onChangeView,
  onOpenScanner,
  historyCount,
}) => {
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 flex justify-center pb-3 px-4 pointer-events-none">
      <nav className="pointer-events-auto relative w-full max-w-md bg-white/95 backdrop-blur-xl border border-brand-100 rounded-full shadow-soft-xl px-6 py-2 flex items-center justify-between">
        
        {/* Left: Home */}
        <button
          onClick={() => onChangeView('scanner')}
          className={`flex flex-col items-center justify-center gap-0.5 py-1 px-3 rounded-2xl transition-all ${
            currentView === 'scanner'
              ? 'text-[#205A32] font-black'
              : 'text-brand-900/50 hover:text-brand-900 font-semibold'
          }`}
        >
          <Home className="w-5 h-5 stroke-[2.2]" />
          <span className="text-[10px]">Home</span>
        </button>

        {/* Center Elevated Camera Shutter Button */}
        <div className="relative -top-5 flex flex-col items-center">
          <button
            onClick={onOpenScanner}
            className="w-14 h-14 rounded-full bg-[#205A32] hover:bg-[#164726] text-white flex items-center justify-center shadow-soft-xl border-4 border-[#FAFCFA] hover:scale-105 active:scale-95 transition-all group"
            title="Scan Food or Barcode"
          >
            <Camera className="w-6 h-6 group-hover:scale-110 transition-transform" />
          </button>
          <span className="text-[9px] font-bold text-brand-900/60 -mt-0.5">Scan</span>
        </div>

        {/* Right: Recipes / Library */}
        <button
          onClick={() => onChangeView('library')}
          className={`flex flex-col items-center justify-center gap-0.5 py-1 px-3 rounded-2xl transition-all ${
            currentView === 'library'
              ? 'text-[#205A32] font-black'
              : 'text-brand-900/50 hover:text-brand-900 font-semibold'
          }`}
        >
          <Utensils className="w-5 h-5 stroke-[2.2]" />
          <span className="text-[10px]">Recipes</span>
        </button>

        {/* Far Right: History / Scans */}
        <button
          onClick={() => onChangeView('history')}
          className={`flex flex-col items-center justify-center gap-0.5 py-1 px-3 rounded-2xl transition-all ${
            currentView === 'history'
              ? 'text-[#205A32] font-black'
              : 'text-brand-900/50 hover:text-brand-900 font-semibold'
          }`}
        >
          <div className="relative">
            <History className="w-5 h-5 stroke-[2.2]" />
            {historyCount > 0 && (
              <span className="absolute -top-1 -right-2 min-w-3.5 h-3.5 px-1 bg-brand-500 text-white text-[8px] font-black rounded-full flex items-center justify-center">
                {historyCount}
              </span>
            )}
          </div>
          <span className="text-[10px]">Scans</span>
        </button>

      </nav>
    </div>
  );
};
