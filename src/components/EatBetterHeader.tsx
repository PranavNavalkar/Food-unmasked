import React from 'react';
import type { UserProfile } from '../types';

interface EatBetterHeaderProps {
  onOpenProfile: () => void;
  profile: UserProfile;
}

export const EatBetterHeader: React.FC<EatBetterHeaderProps> = ({
  onOpenProfile,
  profile,
}) => {
  const initial = profile.displayName ? profile.displayName.charAt(0).toUpperCase() : 'A';

  return (
    <div className="relative w-full overflow-hidden bg-[#FAFCFA]">
      {/* Top Olive Green Organic Shape */}
      <div className="relative bg-[#749E35] pt-4 pb-14 px-6 rounded-b-[40px] text-white shadow-soft-sm">
        {/* Decorative subtle texture/gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#80AA3E] via-[#749E35] to-[#638C2A] rounded-b-[40px] -z-0" />

        {/* Top bar with Avatar and Logo */}
        <div className="relative z-10 flex items-center justify-between">
          {/* User Avatar Circle */}
          <button
            onClick={onOpenProfile}
            className="w-10 h-10 rounded-full bg-white text-[#749E35] font-black text-base flex items-center justify-center shadow-soft hover:scale-105 transition-transform"
            title="Open User Profile & Allergens"
          >
            {initial}
          </button>

          {/* Eat better Logo */}
          <div className="text-right select-none">
            <span className="block text-3xl font-black tracking-tight leading-none text-white/95">
              Eat
            </span>
            <span className="block text-xs font-bold tracking-[0.28em] uppercase text-white/90 -mt-0.5">
              better
            </span>
          </div>
        </div>
      </div>

      {/* Smooth organic curve transition */}
      <div className="w-full -mt-6">
        <svg
          viewBox="0 0 500 60"
          preserveAspectRatio="none"
          className="w-full h-8 text-[#749E35] fill-current"
        >
          <path d="M0,0 C150,55 350,55 500,0 L500,0 L0,0 Z" />
        </svg>
      </div>
    </div>
  );
};
