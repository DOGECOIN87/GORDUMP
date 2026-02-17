import React from 'react';
import { Button } from '../ui/Button';
import { GamePhase } from '../../types';
import { ToggleLeft, ToggleRight } from 'lucide-react';

interface BettingControlsProps {
  phase: GamePhase;
  betAmount: number;
  setBetAmount: (val: number) => void;
  onBet: () => void;
  onCashOut: () => void;
  isBetting: boolean; // Has the user placed a bet for the current/upcoming round?
  nextRoundBet: boolean; // User bet for the NEXT round while current is running
}

export const BettingControls: React.FC<BettingControlsProps> = ({ 
  phase, 
  betAmount, 
  setBetAmount, 
  onBet, 
  onCashOut,
  isBetting,
  nextRoundBet
}) => {
  
  const handleHalf = () => setBetAmount(Math.max(0.1, parseFloat((betAmount / 2).toFixed(4))));
  const handleDouble = () => setBetAmount(parseFloat((betAmount * 2).toFixed(4)));

  const renderButton = () => {
    if (phase === GamePhase.RUNNING) {
      if (isBetting) {
        return (
          <Button variant="secondary" fullWidth className="h-full text-lg uppercase tracking-widest" onClick={onCashOut}>
            Cashout
          </Button>
        );
      } else {
        return (
          <Button variant="glass" fullWidth disabled className="h-full text-gray-400 flex flex-col items-center justify-center opacity-50">
            <span className="text-sm font-bold uppercase tracking-wider">Wait for next round</span>
          </Button>
        );
      }
    }

    // IDLE or CRASHED
    if (nextRoundBet) {
       return (
          <Button variant="danger" fullWidth className="h-full text-lg uppercase tracking-widest" onClick={onBet}>
             Cancel Bet
          </Button>
       );
    }

    return (
      <Button variant="primary" fullWidth className="h-full text-lg uppercase tracking-widest" onClick={onBet}>
        Place Bet
      </Button>
    );
  };

  return (
    <div className="bg-[#150a24] p-4 rounded-t-3xl md:rounded-2xl border border-white/5 md:w-full max-w-4xl mx-auto mt-4 shadow-xl">
      <div className="flex items-center justify-between mb-4">
         <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Target: Manual</div>
         <div className="flex items-center gap-2 text-[10px] font-bold text-gray-500 uppercase tracking-widest cursor-pointer">
            <span>Advanced Betting</span>
            <ToggleLeft size={24} className="text-gray-600" />
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        
        {/* Input Section */}
        <div className="md:col-span-5 flex flex-col gap-2">
            <div className="flex justify-between text-xs text-gray-400 font-bold uppercase tracking-wider">
                <span>Bet Amount</span>
                <span>Max: 1000 SOL</span>
            </div>
            <div className="relative group">
                <div className="absolute left-3 top-1/2 -translate-y-1/2">
                   <img src="https://upload.wikimedia.org/wikipedia/en/b/b9/Solana_logo.png" alt="SOL" className="w-4 h-4 grayscale opacity-60" />
                </div>
                <input 
                    type="number" 
                    value={betAmount}
                    onChange={(e) => setBetAmount(parseFloat(e.target.value))}
                    className="w-full bg-[#0b0512] border border-white/10 rounded-xl py-3 pl-10 pr-24 text-white font-mono-numbers font-bold focus:outline-none focus:border-primary transition-colors text-sm"
                />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
                    <button onClick={handleHalf} className="px-3 py-1 text-[10px] bg-white/5 hover:bg-white/10 rounded-md text-gray-400 font-bold border border-white/5">1/2</button>
                    <button onClick={handleDouble} className="px-3 py-1 text-[10px] bg-white/5 hover:bg-white/10 rounded-md text-gray-400 font-bold border border-white/5">2x</button>
                </div>
            </div>
            <div className="grid grid-cols-4 gap-2 mt-1">
                 {[0.1, 0.5, 1.0, 5.0].map(amt => (
                     <button key={amt} onClick={() => setBetAmount(amt)} className="py-1 bg-white/5 rounded text-[10px] font-bold text-gray-500 hover:bg-white/10 hover:text-white transition-colors">
                         {amt}
                     </button>
                 ))}
            </div>
        </div>

        {/* Auto Cashout Section */}
        <div className="hidden md:flex md:col-span-3 flex-col gap-2">
            <div className="text-xs text-gray-400 font-bold uppercase tracking-wider">
                Auto Cashout
            </div>
            <div className="relative">
                 <input 
                    type="text" 
                    placeholder="2.00"
                    className="w-full bg-[#0b0512] border border-white/10 rounded-xl py-3 px-4 text-white font-mono-numbers font-bold focus:outline-none focus:border-primary text-sm"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold text-xs">X</span>
            </div>
        </div>

        {/* Big Button */}
        <div className="md:col-span-4 h-14 md:h-auto mt-auto">
           {renderButton()}
        </div>
      </div>
    </div>
  );
};