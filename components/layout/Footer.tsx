import React from 'react';
import { Send, Gamepad2, MessageCircle, MessageSquare, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#0b0512] border-t border-white/5 pt-12 pb-24 md:pb-8 mt-12">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Top Section: Logo & Socials */}
        <div className="flex flex-col md:flex-row gap-8 mb-12">
          
          {/* Brand & Disclaimer */}
          <div className="md:w-1/3 flex flex-col gap-6">
             {/* Logo */}
            <div className="flex items-center gap-2">
                <div className="relative w-8 h-8 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-full h-full text-primary drop-shadow-[0_0_10px_rgba(189,0,255,0.6)]" fill="currentColor">
                        <path d="M12 2L2 12l10 10 10-10L12 2zm0 3.5L18.5 12 12 18.5 5.5 12 12 5.5z"/>
                        <path d="M12 22L2 12h20L12 22z" fillOpacity="0.5"/>
                    </svg>
                </div>
                <div className="flex flex-col leading-none">
                    <div className="flex items-center">
                        <span className="font-black text-white text-2xl tracking-wider italic">SOL</span>
                        <span className="font-black text-primary text-2xl tracking-wider italic">PUMP</span>
                    </div>
                </div>
            </div>

            {/* Social Icons */}
            <div className="flex gap-2">
                <button className="w-10 h-10 rounded-lg bg-[#229ED9]/20 hover:bg-[#229ED9] text-[#229ED9] hover:text-white flex items-center justify-center transition-all">
                    <Send size={20} />
                </button>
                <button className="w-10 h-10 rounded-lg bg-[#53FC18]/20 hover:bg-[#53FC18] text-[#53FC18] hover:text-black flex items-center justify-center transition-all">
                    <div className="font-black text-xs">K</div>
                </button>
                <button className="w-10 h-10 rounded-lg bg-[#5865F2]/20 hover:bg-[#5865F2] text-[#5865F2] hover:text-white flex items-center justify-center transition-all">
                    <MessageCircle size={20} />
                </button>
                <button className="w-10 h-10 rounded-lg bg-[#FF4500]/20 hover:bg-[#FF4500] text-[#FF4500] hover:text-white flex items-center justify-center transition-all">
                    <MessageSquare size={20} />
                </button>
            </div>

            <div className="text-xs text-gray-500 leading-relaxed space-y-4">
                <p>
                    Welcome to <strong className="text-gray-300">Solpump</strong>. Play 100% fair on-chain Solana games like Crash, Coinflip and Futures. SolPump provides instant on-chain Solana deposits and Solana withdrawals. Earn $SOLPUMP by wagering Solana and be sure to claim our free rewards or join in our hourly Solana airdrops.
                </p>
                <p>
                    The user also attests that they are not a resident of or located at: USA, United Kingdom, France, Germany, Spain, Netherlands or any other blacklisted or restricted jurisdiction where gambling may be illegal. It is your responsibility to ensure that the use of the service is lawful in your country.
                </p>
                <div className="flex items-center gap-2 text-gray-400 hover:text-white cursor-pointer transition-colors">
                    <Mail size={14} />
                    <span>contact@solpump.com</span>
                </div>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-8">
             
             {/* Games */}
             <div className="flex flex-col gap-4">
                <h4 className="font-bold text-white text-sm">Games</h4>
                <ul className="flex flex-col gap-2 text-xs text-gray-500 font-medium">
                    <li><a href="#" className="hover:text-primary transition-colors">Crash</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Coinflip</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Blackjack</a></li>
                </ul>
             </div>

             {/* Features */}
             <div className="flex flex-col gap-4">
                <h4 className="font-bold text-white text-sm">Features</h4>
                <ul className="flex flex-col gap-2 text-xs text-gray-500 font-medium">
                    <li><a href="#" className="hover:text-primary transition-colors">Affiliates</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Statistics</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Settings</a></li>
                    <li><a href="#" className="text-primary hover:text-purple-400 transition-colors">$SOLPUMP</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Whitepaper</a></li>
                </ul>
             </div>

             {/* Rewards */}
             <div className="flex flex-col gap-4">
                <h4 className="font-bold text-white text-sm">Rewards</h4>
                <ul className="flex flex-col gap-2 text-xs text-gray-500 font-medium">
                    <li><a href="#" className="text-gray-600 cursor-not-allowed">AirDrop</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Daily Case</a></li>
                </ul>
             </div>

             {/* Info */}
             <div className="flex flex-col gap-4">
                <h4 className="font-bold text-white text-sm">Info</h4>
                <ul className="flex flex-col gap-2 text-xs text-gray-500 font-medium">
                    <li><a href="#" className="hover:text-primary transition-colors">Help</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Fairness</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">FAQ</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">TOS</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">AML Policy</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Privacy</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
                    <li><a href="#" className="hover:text-primary transition-colors">Soliloquy</a></li>
                </ul>
             </div>

          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="border-t border-white/5 pt-8 text-[10px] text-gray-600 text-center leading-relaxed">
            <p>
                Solpump is owned and operated by 3-102-932956 Ltd located at Calle 37 bis, Los Yoses, Montes, de Oca, San Jose, Costa Rica. Solpump is licensed and regulated by the Tuvalu Gaming Authority under license number GLN - 9301.
            </p>
        </div>

      </div>
    </footer>
  );
};