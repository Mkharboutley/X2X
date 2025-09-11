import React from 'react';

export default function ClayButton({ 
  children, 
  onClick, 
  variant = 'primary', 
  size = 'md',
  className = '',
  disabled = false,
  ...props 
}) {
  const baseStyles = "clay-button font-medium transition-all duration-300 flex items-center justify-center gap-2";
  
  const variants = {
    primary: "text-[var(--clay-button-text)]",
    secondary: "text-[var(--clay-button-text)]", // In this theme, they might look similar but can be customized
  };
  
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };
  
  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}