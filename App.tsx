import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GamePhase, HistoryItem, Player } from './types';
import { INITIAL_BALANCE, MOCK_HISTORY, MOCK_USERNAMES, AVATARS } from './constants';
import { Header } from './components/layout/Header';
import { HistoryRail } from './components/layout/HistoryRail';
import { GameCanvas } from './components/game/GameCanvas';
import { BettingControls } from './components/game/BettingControls';
import { BottomNav } from './components/layout/BottomNav';
import { LiveBets } from './components/game/LiveBets';
import { Footer } from './components/layout/Footer';
import { TrendingUp, Coins, Club, Archive, MessageSquare } from 'lucide-react';

function App() {
  // Game State
  const [phase, setPhase] = useState<GamePhase>(GamePhase.IDLE);
  const [multiplier, setMultiplier] = useState<number>(1.00);
  const [crashPoint, setCrashPoint] = useState<number>(2.00);
  const [history, setHistory] = useState<HistoryItem[]>(MOCK_HISTORY);
  
  // User State
  const [balance, setBalance] = useState<number>(INITIAL_BALANCE);
  const [betAmount, setBetAmount] = useState<number>(0.1000);
  
  // Betting Logic State
  const [isBetting, setIsBetting] = useState<boolean>(false); 
  const [nextRoundBet, setNextRoundBet] = useState<boolean>(false); 
  const [profit, setProfit] = useState<number | null>(null);

  // Live Players State
  const [livePlayers, setLivePlayers] = useState<Player[]>([]);

  const gameLoopRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Helper to create mock players for a round
  const generateMockPlayers = useCallback(() => {
    const count = Math.floor(Math.random() * 8) + 8; // 8 to 16 players
    const newPlayers: Player[] = [];
    
    // Add current user if betting
    if (nextRoundBet) {
       newPlayers.push({
         id: 'currentUser',
         username: 'You', // Or fetch from profile
         avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
         betAmount: betAmount,
         targetMultiplier: 9999, // Manual cashout usually, or can set auto
         isUser: true
       });
    }

    for (let i = 0; i < count; i++) {
       const username = MOCK_USERNAMES[Math.floor(Math.random() * MOCK_USERNAMES.length)];
       const avatar = AVATARS[Math.floor(Math.random() * AVATARS.length)];
       const bet = parseFloat((Math.random() * 2 + 0.01).toFixed(4));
       // Generate a target multiplier (simulated cashout behavior)
       // Bias towards lower numbers
       let target = 1.0 + Math.random() * 3;
       if (Math.random() > 0.8) target += Math.random() * 10; // Moonshots

       newPlayers.push({
         id: `bot-${i}-${Date.now()}`,
         username,
         avatar,
         betAmount: bet,
         targetMultiplier: target
       });
    }
    setLivePlayers(newPlayers);
  }, [nextRoundBet, betAmount]);


  // --- Game Logic Engine ---

  const startGame = useCallback(() => {
    // Generate players for this round BEFORE state change so they appear immediately
    generateMockPlayers();

    setPhase(GamePhase.RUNNING);
    setMultiplier(1.00);
    setProfit(null);
    
    // Determine crash point
    const crash = Math.max(1.00, (Math.random() * 5) + (Math.random() < 0.3 ? 10 : 0)); 
    setCrashPoint(crash);

    // Apply queued bets
    if (nextRoundBet) {
      setIsBetting(true);
      setNextRoundBet(false);
      setBalance(prev => prev - betAmount);
    }
  }, [nextRoundBet, betAmount, generateMockPlayers]);

  const crashGame = useCallback(() => {
    setPhase(GamePhase.CRASHED);
    setIsBetting(false);
    
    // Add to history
    const newItem: HistoryItem = {
      multiplier: multiplier,
      id: Date.now().toString()
    };
    setHistory(prev => [newItem, ...prev]);

    // Cleanup
    if (gameLoopRef.current) clearInterval(gameLoopRef.current);

    // Auto restart
    setTimeout(() => {
        setPhase(GamePhase.IDLE);
        setTimeout(startGame, 3000); 
    }, 2000);
  }, [multiplier, startGame]);

  // Main Loop
  useEffect(() => {
    if (phase === GamePhase.RUNNING) {
      const startTime = Date.now();
      
      gameLoopRef.current = setInterval(() => {
        setMultiplier(prev => {
            // Slower growth at start, faster later
            const growthRate = 0.00006 * Math.pow(prev, 2) + 0.005;
            const next = prev + growthRate;
            
            if (next >= crashPoint) {
               crashGame();
               return crashPoint;
            }
            return next;
        });
      }, 30); 
    }

    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [phase, crashPoint, crashGame]);

  // Initial Start
  useEffect(() => {
    setTimeout(startGame, 1000);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  // --- User Actions ---

  const handlePlaceBet = () => {
    if (phase === GamePhase.RUNNING) {
      setNextRoundBet(true);
    } else {
      setNextRoundBet(!nextRoundBet);
    }
  };

  const handleCashOut = () => {
    if (!isBetting || phase !== GamePhase.RUNNING) return;
    
    const winAmount = betAmount * multiplier;
    setBalance(prev => prev + winAmount);
    setProfit(winAmount - betAmount);
    setIsBetting(false);
    
    // Update user player object in live list to reflect cashout
    setLivePlayers(prev => prev.map(p => {
        if (p.isUser) return { ...p, targetMultiplier: multiplier };
        return p;
    }));
  };

  // --- UI ---

  return (
    <div className="flex flex-col h-screen bg-background text-white font-sans overflow-hidden">
      <Header balance={balance} />
      
      <HistoryRail history={history} />

      <main className="flex-1 relative flex flex-col md:flex-row md:p-6 overflow-hidden md:gap-6">
        
        {/* LEFT/TOP: Game & Controls */}
        <div className="flex-1 flex flex-col relative w-full max-w-5xl mx-auto overflow-y-auto no-scrollbar pb-20 md:pb-0">
            
            {/* Game Canvas Container */}
            <div className="relative min-h-[300px] md:min-h-[450px] md:rounded-2xl overflow-hidden shadow-2xl border-b md:border border-white/10 bg-black/40">
                <GameCanvas phase={phase} multiplier={multiplier} />
                
                {/* Floating Game Selector (Desktop) */}
                <div className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 z-30">
                     <div className="flex bg-[#1a1625]/90 backdrop-blur-md p-1 rounded-2xl border border-white/5 shadow-2xl gap-1">
                        <button className="flex items-center gap-2 px-5 py-3 bg-surfaceHighlight rounded-xl text-white text-sm font-bold shadow-inner border border-white/5">
                            <TrendingUp size={16} className="text-primary" />
                            Crash
                        </button>
                        <button className="flex items-center gap-2 px-5 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl text-sm font-bold transition-all">
                            <Coins size={16} />
                            Coinflip
                        </button>
                        <button className="flex items-center gap-2 px-5 py-3 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl text-sm font-bold transition-all">
                            <Club size={16} />
                            Blackjack
                        </button>
                     </div>
                </div>

                {/* Profit Popup */}
                {profit && phase !== GamePhase.IDLE && (
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 translate-y-20 animate-bounce z-40">
                        <div className="bg-[#00ff9d]/20 border border-[#00ff9d] text-[#00ff9d] px-6 py-2 rounded-xl font-bold font-mono-numbers shadow-[0_0_30px_rgba(0,255,157,0.4)] backdrop-blur-md flex flex-col items-center">
                            <span className="text-xs uppercase tracking-widest text-white mb-1">You Won</span>
                            <span className="text-lg">+{profit.toFixed(4)} SOL</span>
                        </div>
                    </div>
                )}
            </div>

            {/* Betting Controls & Live Bets for Mobile flow */}
            <div className="p-4 md:p-0 z-20 flex flex-col gap-4">
                <BettingControls 
                    phase={phase}
                    betAmount={betAmount}
                    setBetAmount={setBetAmount}
                    onBet={handlePlaceBet}
                    onCashOut={handleCashOut}
                    isBetting={isBetting}
                    nextRoundBet={nextRoundBet}
                />
                
                {/* Mobile Live Bets location */}
                <div className="md:hidden">
                    <LiveBets 
                        players={livePlayers}
                        currentMultiplier={multiplier}
                        phase={phase}
                        crashPoint={crashPoint}
                    />
                </div>
            </div>

            {/* Footer attached to the scrollable area */}
            <Footer />
        </div>

        {/* RIGHT: Live Bets Desktop */}
        <div className="hidden md:flex flex-col w-80 shrink-0 h-full overflow-hidden bg-[#150a24] rounded-2xl border border-white/5">
             <div className="p-4 border-b border-white/5 bg-[#1a1625]">
                <h3 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2">
                    <TrendingUp size={16} className="text-primary" />
                    Live Stats
                </h3>
             </div>
             <LiveBets 
                players={livePlayers}
                currentMultiplier={multiplier}
                phase={phase}
                crashPoint={crashPoint}
             />
        </div>

        {/* Floating Action Button for Chat */}
        <button className="fixed bottom-24 right-4 md:bottom-8 md:right-8 w-14 h-14 bg-primary hover:bg-purple-600 rounded-full shadow-[0_0_20px_rgba(189,0,255,0.5)] flex items-center justify-center text-white transition-transform hover:scale-110 active:scale-95 z-50">
            <MessageSquare size={24} fill="currentColor" />
        </button>

      </main>

      {/* Mobile Floating Game Pill (Above nav) */}
      <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-40 md:hidden">
         <div className="flex bg-[#1a1625]/95 backdrop-blur-md p-1 rounded-2xl border border-white/10 shadow-2xl scale-90">
            <button className="flex flex-col items-center justify-center w-16 h-12 bg-surfaceHighlight rounded-xl text-white text-[10px] font-bold border border-white/5">
                <TrendingUp size={16} className="text-primary mb-1" />
                Crash
            </button>
            <button className="flex flex-col items-center justify-center w-16 h-12 text-gray-400 hover:text-white text-[10px] font-bold">
                <Coins size={16} className="mb-1" />
                Coinflip
            </button>
            <button className="flex flex-col items-center justify-center w-16 h-12 text-gray-400 hover:text-white text-[10px] font-bold">
                <Archive size={16} className="mb-1" />
                Cases
            </button>
         </div>
      </div>

      <div className="h-4 md:hidden"></div>
      <BottomNav />
    </div>
  );
}

export default App;