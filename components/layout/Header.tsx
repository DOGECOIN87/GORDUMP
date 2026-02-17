import React from 'react';
import { Bell, ChevronDown, Wallet } from 'lucide-react';

interface HeaderProps {
  balance: number;
}

export const Header: React.FC<HeaderProps> = ({ balance }) => {
  return (
    <header className="flex items-center justify-between px-4 py-3 bg-background border-b border-white/5 z-50 shadow-md">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="relative w-8 h-8 flex items-center justify-center">
            {/* Abstract Crystal Logo */}
            <svg viewBox="0 0 24 24" className="w-full h-full text-primary drop-shadow-[0_0_10px_rgba(189,0,255,0.6)]" fill="currentColor">
                <path d="M12 2L2 12l10 10 10-10L12 2zm0 3.5L18.5 12 12 18.5 5.5 12 12 5.5z"/>
                <path d="M12 22L2 12h20L12 22z" fillOpacity="0.5"/>
            </svg>
        </div>
        <div className="flex flex-col leading-none">
            <div className="flex items-center">
                <span className="font-black text-white text-lg tracking-wider italic">SOL</span>
                <span className="font-black text-primary text-lg tracking-wider italic">PUMP</span>
            </div>
        </div>
      </div>

      {/* Right Side Actions */}
      <div className="flex items-center gap-3">
        {/* Wallet Pill - Desktop */}
        <div className="hidden md:flex items-center bg-[#1a1625] rounded-xl p-1 pl-3 pr-2 border border-white/5 gap-3 cursor-pointer hover:border-primary/30 transition-colors">
            <div className="flex flex-col items-end mr-1">
                <span className="text-[10px] text-primary font-bold tracking-wider uppercase">Primary</span>
                <span className="text-sm font-mono-numbers font-bold flex items-center gap-1 text-white">
                    <img src="https://upload.wikimedia.org/wikipedia/en/b/b9/Solana_logo.png" alt="SOL" className="w-3 h-3 grayscale opacity-90" />
                    {balance.toFixed(4)}
                </span>
            </div>
            <div className="bg-surfaceHighlight p-1 rounded-lg">
                <ChevronDown size={14} className="text-gray-400" />
            </div>
        </div>

        {/* Mobile Balance */}
        <div className="md:hidden flex items-center gap-2 bg-[#1a1625] pl-3 pr-1 py-1 rounded-lg border border-white/5">
             <span className="text-xs font-mono-numbers font-bold text-white flex items-center gap-1">
                <img src="https://upload.wikimedia.org/wikipedia/en/b/b9/Solana_logo.png" alt="SOL" className="w-3 h-3" />
                {balance.toFixed(2)}
             </span>
             <ChevronDown size={12} className="text-gray-500" />
        </div>

        {/* Notification */}
        <button className="hidden md:block p-2 rounded-full hover:bg-white/5 text-gray-400 relative">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-background"></span>
        </button>

        {/* Profile */}
        <div className="flex items-center gap-1 cursor-pointer">
            <div className="w-9 h-9 rounded-xl bg-gray-800 border border-white/10 overflow-hidden relative shadow-lg">
                 <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Avatar" className="w-full h-full object-cover" />
                 <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-background rounded-full"></div>
                 <div className="absolute top-0 right-0 bg-primary text-[8px] font-bold px-1 rounded-bl-lg text-white">18</div>
            </div>
        </div>
      </div>
    </header>
  );
};