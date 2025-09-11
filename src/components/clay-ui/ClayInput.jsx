import React from 'react';

export default function ClayInput({ 
  placeholder,
  value,
  onChange,
  type = 'text',
  className = '',
  ...props 
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`clay-input w-full px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-400/50 dark:focus:ring-purple-500/50 ${className}`}
      {...props}
    />
  );
}