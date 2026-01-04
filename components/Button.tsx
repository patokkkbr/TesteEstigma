import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
}

export const Button: React.FC<ButtonProps> = ({ children, className = '', variant = 'primary', ...props }) => {
  const baseStyles = "px-8 py-3 font-serif tracking-widest text-sm uppercase transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-blood-900 text-blood-100 border border-blood-700 hover:bg-blood-800 hover:border-blood-500 shadow-[0_0_15px_rgba(127,29,29,0.3)] hover:shadow-[0_0_25px_rgba(220,38,38,0.5)]",
    secondary: "bg-transparent text-blood-400 border border-blood-900 hover:border-blood-600 hover:text-blood-200",
    ghost: "text-zinc-500 hover:text-blood-400"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
