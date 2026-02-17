import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'glass';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "px-4 py-3 rounded-xl font-bold transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-primary hover:bg-purple-600 text-white shadow-[0_0_15px_rgba(189,0,255,0.4)]",
    secondary: "bg-secondary hover:bg-emerald-400 text-black shadow-[0_0_15px_rgba(0,255,157,0.4)]",
    danger: "bg-danger hover:bg-red-600 text-white shadow-[0_0_15px_rgba(255,46,46,0.4)]",
    ghost: "bg-transparent hover:bg-white/10 text-gray-300",
    glass: "bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 text-white",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};