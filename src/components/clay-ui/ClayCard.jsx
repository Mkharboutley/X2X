import React from 'react';
import { motion } from 'framer-motion';

export default function ClayCard({ 
  children, 
  className = '',
  hover = true,
  ...props 
}) {
  const Component = hover ? motion.div : 'div';
  
  return (
    <Component
      className={`clay-card p-6 ${className}`}
      {...(hover && {
        whileHover: { y: -2 },
        transition: { duration: 0.2 }
      })}
      {...props}
    >
      {children}
    </Component>
  );
}