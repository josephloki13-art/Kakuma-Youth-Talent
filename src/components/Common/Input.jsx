// src/components/Common/Input.jsx
// Reusable input component with label and error handling
import React from 'react';

export const Input = ({ 
  label, 
  type = 'text', 
  error, 
  className = '',
  ...props 
}) => {
  return (
    <div className="mb-4">
      {/* Label */}
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}
      
      {/* Input Field */}
      <input
        type={type}
        className={`
          w-full px-3 py-2 border rounded-md shadow-sm 
          focus:outline-none focus:ring-2 focus:ring-[#87B6BC] 
          focus:border-transparent transition duration-200
          ${error ? 'border-red-500' : 'border-gray-300'}
          ${className}
        `}
        {...props}
      />
      
      {/* Error Message */}
      {error && (
        <p className="mt-1 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
};