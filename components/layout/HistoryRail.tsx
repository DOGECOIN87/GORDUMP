import React from 'react';
import { HistoryItem } from '../../types';
import { ShieldCheck } from 'lucide-react';

interface HistoryRailProps {
  history: HistoryItem[];
}

export const HistoryRail: React.FC<HistoryRailProps> = ({ history }) => {
  return (
    <div className="w-full h-12 bg-surface border-b border-white/5 flex items-center overflow-hidden">
      <div className="px-3 h-full flex items-center justify-center bg-surfaceHighlight border-r border-white/5 z-10 shadow-lg">
        <ShieldCheck size={18} className="text-gray-500" />
      </div>
      
      <div className="flex-1 flex items-center gap-2 overflow-x-auto px-4 no-scrollbar mask-gradient">
        {history.map((item) => {
          // Color logic based on multiplier
          let colorClass = "text-gray-400 bg-white/5";
          if (item.multiplier >= 10) colorClass = "text-yellow-400 bg-yellow-400/10 shadow-[0_0_10px_rgba(250,204,21,0.2)]";
          else if (item.multiplier >= 2) colorClass = "text-secondary bg-secondary/10";
          else colorClass = "text-primary bg-primary/10";

          return (
            <div 
              key={item.id} 
              className={`flex-shrink-0 px-3 py-1 rounded-md text-xs font-bold font-mono-numbers border border-white/5 ${colorClass}`}
            >
              {item.multiplier.toFixed(2)}x
            </div>
          );
        })}
      </div>
    </div>
  );
};