import React from 'react';
import { motion } from 'framer-motion';

/**
 * @param {object} props
 * @param {'primary' | 'secondary'} props.variant - The button style variant.
 * @param {string} props.children - The content of the button.
 * @param {string} [props.className] - Additional CSS classes.
 * @param {() => void} [props.onClick] - Click handler.
 * @param {'button' | 'submit' | 'reset'} [props.type] - Button type.
 */
function Button({ variant = 'primary', children, className = '', onClick, type = 'button' }) {
  const baseClasses = 'py-3 px-6 rounded-lg font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2';
  const variantClasses = {
    primary: 'bg-primary text-white hover:bg-accent shadow-md focus:ring-primary',
    secondary: 'bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary',
  };

  return (
    <motion.button
      type={type}
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.button>
  );
}

export default Button;