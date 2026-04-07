// src/components/Common/Button.jsx
// Reusable button component with multiple variants
import React from 'react';

export const Button = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  isLoading = false,
  disabled = false,
  ...props 
}) => {
  // Define button variants with Tailwind classes
  const variants = {
    primary: 'bg-[#B35656] hover:bg-[#9a4545] text-white shadow-md hover:shadow-lg',
    secondary: 'bg-[#87B6BC] hover:bg-[#6e9aa1] text-white',
    outline: 'border-2 border-[#B35656] text-[#B35656] hover:bg-[#B35656] hover:text-white',
    danger: 'bg-red-600 hover:bg-red-700 text-white',
    success: 'bg-green-600 hover:bg-green-700 text-white',
  };

  const baseClasses = `
    px-4 py-2 rounded-md font-medium transition-all duration-200 
    transform hover:scale-105 focus:outline-none focus:ring-2 
    focus:ring-offset-2 focus:ring-[#B35656] disabled:opacity-50 
    disabled:cursor-not-allowed disabled:transform-none
    ${variants[variant] || variants.primary}
    ${className}
  `;

  return (
    <button 
      className={baseClasses}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <div className="flex items-center justify-center space-x-2">
          <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
          <span>Loading...</span>
        </div>
      ) : (
        children
      )}
    </button>
  );
};