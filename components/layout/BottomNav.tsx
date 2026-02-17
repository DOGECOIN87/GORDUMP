import React from 'react';
import { Home, Gamepad2, Repeat, MessageSquare, Search } from 'lucide-react';

export const BottomNav: React.FC = () => {
  const items = [
    { icon: <Home size={20} />, label: 'Home', active: false },
    { icon: <Gamepad2 size={20} />, label: 'Game', active: true },
    { icon: <Repeat size={20} />, label: 'Swap', active: false },
    { icon: <MessageSquare size={20} />, label: 'Chat', active: false },
    { icon: <Search size={20} />, label: 'Search', active: false },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full bg-surface border-t border-white/5 px-4 pb-4 pt-2 md:hidden z-50">
      <div className="flex justify-between items-end">
        {items.map((item, idx) => (
          <button 
            key={idx} 
            className={`flex flex-col items-center gap-1 p-2 transition-colors ${item.active ? 'text-primary' : 'text-gray-500'}`}
          >
            <div className={`${item.active ? 'bg-primary/20 p-2 rounded-full' : ''}`}>
                {item.icon}
            </div>
            {/* <span className="text-[10px] font-medium">{item.label}</span> */}
          </button>
        ))}
      </div>
    </nav>
  );
};