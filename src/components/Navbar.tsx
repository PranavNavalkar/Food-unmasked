import React from 'react';
import { Leaf, BookOpen, History, User } from 'lucide-react';
import type { UserProfile } from '../types';

interface NavbarProps {
  currentView: 'scanner' | 'library' | 'history' | 'dashboard' | 'sheet';
  onChangeView: (view: 'scanner' | 'library' | 'history') => void;
  onOpenProfile: () => void;
  profile: UserProfile;
  currentUser: any;
  historyCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onChangeView,
  onOpenProfile,
  profile,
  currentUser,
  historyCount,
}) => {
  const declaredAllergiesCount = profile.declaredAllergies?.length || 0;

  return (
    <header className="sticky top-0 z-30 w-full glass-panel border-b border-brand-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <div
          onClick={() => onChangeView('scanner')}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-2xl bg-brand-500 text-white flex items-center justify-center shadow-soft group-hover:scale-105 transition-transform">
            <Leaf className="w-5 h-5 fill-white/20" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-black text-lg tracking-tight text-brand-900 group-hover:text-brand-600 transition-colors block leading-tight">
                Food <span className="text-brand-500">Unmasked</span>
              </span>
              <span className="text-[9px] font-black uppercase text-emerald-800 bg-emerald-100 px-1.5 py-0.2 rounded">
                AI
              </span>
            </div>
            <span className="text-[10px] text-brand-600 font-bold block">
              Unmask What's In Your Food
            </span>
          </div>
        </div>

        {/* Center Nav Links */}
        <nav className="hidden md:flex items-center gap-1 bg-[#FAFCFA] p-1.5 rounded-2xl border border-brand-100 shadow-soft-sm">
          <button
            onClick={() => onChangeView('scanner')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              currentView === 'scanner' || currentView === 'dashboard'
                ? 'bg-white text-brand-700 shadow-soft-sm'
                : 'text-brand-900/70 hover:text-brand-900 hover:bg-brand-50'
            }`}
          >
            Scanner
          </button>

          <button
            onClick={() => onChangeView('library')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              currentView === 'library'
                ? 'bg-white text-brand-700 shadow-soft-sm'
                : 'text-brand-900/70 hover:text-brand-900 hover:bg-brand-50'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 text-brand-500" />
            Ingredient Library
          </button>

          <button
            onClick={() => onChangeView('history')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              currentView === 'history'
                ? 'bg-white text-brand-700 shadow-soft-sm'
                : 'text-brand-900/70 hover:text-brand-900 hover:bg-brand-50'
            }`}
          >
            <History className="w-3.5 h-3.5 text-brand-500" />
            Scans ({historyCount})
          </button>
        </nav>

        {/* Profile / Preferences Trigger */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenProfile}
            className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white border border-brand-200 text-brand-900 hover:bg-brand-50 transition-all shadow-soft-sm"
          >
            <div className="relative">
              <User className="w-4 h-4 text-brand-600" />
              {declaredAllergiesCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-rose-500"
                  title={`${declaredAllergiesCount} active declared allergies`}
                />
              )}
            </div>
            <span className="text-xs font-bold hidden sm:inline">
              {currentUser ? profile.displayName || 'Profile' : 'My Preferences'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Sub-Navigation Bar */}
      <div className="md:hidden flex items-center justify-around border-t border-brand-100/70 bg-white/90 px-2 py-2">
        <button
          onClick={() => onChangeView('scanner')}
          className={`flex-1 py-1.5 text-center text-xs font-bold rounded-lg transition-colors ${
            currentView === 'scanner' || currentView === 'dashboard'
              ? 'text-brand-700 bg-brand-50'
              : 'text-brand-900/60'
          }`}
        >
          Scanner
        </button>
        <button
          onClick={() => onChangeView('library')}
          className={`flex-1 py-1.5 text-center text-xs font-bold rounded-lg transition-colors ${
            currentView === 'library' ? 'text-brand-700 bg-brand-50' : 'text-brand-900/60'
          }`}
        >
          Library
        </button>
        <button
          onClick={() => onChangeView('history')}
          className={`flex-1 py-1.5 text-center text-xs font-bold rounded-lg transition-colors ${
            currentView === 'history' ? 'text-brand-700 bg-brand-50' : 'text-brand-900/60'
          }`}
        >
          History ({historyCount})
        </button>
      </div>
    </header>
  );
};
