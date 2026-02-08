
import React from 'react';
import { MarketingMedium } from '../types';
import { MARKETING_MEDIUMS } from '../constants';

interface MediumSelectorProps {
  onSelect: (medium: MarketingMedium) => void;
  disabled?: boolean;
}

const MediumSelector: React.FC<MediumSelectorProps> = ({ onSelect, disabled }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {MARKETING_MEDIUMS.map((medium) => (
        <button
          key={medium.id}
          disabled={disabled}
          onClick={() => onSelect(medium)}
          className={`group flex flex-col items-center p-4 rounded-xl glass hover:bg-indigo-600/20 transition-all border border-slate-700/50 hover:border-indigo-500/50 ${disabled ? 'opacity-50 cursor-not-allowed' : 'active:scale-95'}`}
        >
          <span className="text-3xl mb-2 group-hover:scale-110 transition-transform">{medium.icon}</span>
          <span className="font-semibold text-slate-200 text-sm mb-1">{medium.name}</span>
          <span className="text-[10px] text-slate-400 text-center leading-tight">{medium.description}</span>
        </button>
      ))}
    </div>
  );
};

export default MediumSelector;
