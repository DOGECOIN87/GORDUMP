export enum GamePhase {
  IDLE = 'IDLE',       // Waiting for next round
  RUNNING = 'RUNNING', // Rocket is flying
  CRASHED = 'CRASHED'  // Round over
}

export interface HistoryItem {
  multiplier: number;
  id: string;
}

export interface BetState {
  amount: number;
  cashedOutAt: number | null;
  isBetting: boolean;
}

export interface UserWallet {
  balance: number;
  username: string;
  avatar: string;
}

export interface Player {
  id: string;
  username: string;
  avatar: string;
  betAmount: number;
  targetMultiplier: number; // For simulation: when they will cash out
  isUser?: boolean; // Is this the current user?
}