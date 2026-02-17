import React, { useMemo } from 'react';
import { GamePhase, Player } from '../../types';
import { User, Trophy } from 'lucide-react';

interface LiveBetsProps {
  players: Player[];
  currentMultiplier: number;
  phase: GamePhase;
  crashPoint: number;
}

export const LiveBets: React.FC<LiveBetsProps> = ({ players, currentMultiplier, phase, crashPoint }) => {
  // Sort players: Current user first, then by bet amount
  // Calculate display state for each player
  const displayedPlayers = useMemo(() => {
    return players.map(p => {
      let status: 'playing' | 'cashed' | 'busted' = 'playing';
      let displayMultiplier = currentMultiplier;

      // Logic to determine visual state
      if (phase === GamePhase.RUNNING) {
        if (currentMultiplier >= p.targetMultiplier) {
          status = 'cashed';
          displayMultiplier = p.targetMultiplier;
        } else {
          status = 'playing';
          displayMultiplier = currentMultiplier; // Or just show "-"
        }
      } else if (phase === GamePhase.CRASHED) {
        if (p.targetMultiplier < crashPoint) {
           status = 'cashed';
           displayMultiplier = p.targetMultiplier;
        } else {
           status = 'busted';
           displayMultiplier = crashPoint;
        }
      } else {
        // IDLE
        status = 'playing';
        displayMultiplier = 0;
      }

      return { ...p, status, displayMultiplier };
    }).sort((a, b) => (b.betAmount - a.betAmount));
  }, [players, currentMultiplier, phase, crashPoint]);

  const playingCount = displayedPlayers.filter(p => p.status === 'playing').length;
  const totalWagered = displayedPlayers.reduce((acc, curr) => acc + curr.betAmount, 0);

  return (
    <div className="w-full flex flex-col bg-background md:bg-transparent mt-2">
      {/* Stats Header */}
      <div className="flex justify-between items-center px-4 py-3 border-b border-white/5 bg-[#150a24] md:rounded-t-xl">
        <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 text-gray-400 text-xs font-bold uppercase tracking-wider">
                <User size={14} className="text-gray-500" />
                <span>{phase === GamePhase.RUNNING ? playingCount : players.length} Playing</span>
            </div>
        </div>
        <div className="flex items-center gap-1 text-xs font-mono-numbers">
            <img src="https://upload.wikimedia.org/wikipedia/en/b/b9/Solana_logo.png" alt="SOL" className="w-3 h-3 grayscale opacity-50" />
            <span className="text-white font-bold">{totalWagered.toFixed(4)}</span>
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto min-h-[300px] max-h-[400px] bg-[#0f0819] md:rounded-b-xl border-x border-b border-white/5">
         {displayedPlayers.map((player) => (
             <div key={player.id} className={`flex items-center justify-between px-4 py-2 border-b border-white/5 hover:bg-white/5 transition-colors ${player.isUser ? 'bg-white/5 border-l-2 border-l-primary' : ''}`}>
                 
                 {/* Left: User Info */}
                 <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded-lg overflow-hidden bg-gray-800 border border-white/10">
                         <img src={player.avatar} alt={player.username} className="w-full h-full object-cover" />
                     </div>
                     <div className="flex flex-col">
                         <span className={`text-xs font-bold ${player.isUser ? 'text-primary' : 'text-gray-300'}`}>
                             {player.username}
                         </span>
                         <span className="text-[10px] text-gray-500 font-mono-numbers flex items-center gap-1">
                             <img src="https://upload.wikimedia.org/wikipedia/en/b/b9/Solana_logo.png" alt="sol" className="w-2 h-2 opacity-50" />
                             {player.betAmount.toFixed(4)}
                         </span>
                     </div>
                 </div>

                 {/* Right: Status */}
                 <div className="flex items-center">
                    {player.status === 'playing' && (
                        <div className="text-xs font-bold italic text-gray-500 tracking-wider">IN-PLAY</div>
                    )}
                    {player.status === 'cashed' && (
                        <div className="flex flex-col items-end">
                            <span className="text-secondary text-sm font-bold font-mono-numbers drop-shadow-[0_0_8px_rgba(0,255,157,0.3)]">
                                {player.displayMultiplier.toFixed(2)}x
                            </span>
                            <span className="text-[10px] text-secondary/70 font-mono-numbers">
                                +{(player.betAmount * player.displayMultiplier).toFixed(4)}
                            </span>
                        </div>
                    )}
                    {player.status === 'busted' && (
                        <div className="text-xs font-bold text-red-900/50">BUSTED</div>
                    )}
                 </div>
             </div>
         ))}
      </div>
    </div>
  );
};