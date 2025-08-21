import React from 'react';
import { motion } from 'framer-motion';

/**
 * @param {object} props
 * @param {string} props.children - The content of the card.
 * @param {string} [props.className] - Additional CSS classes.
 */
function Card({ children, className = '' }) {
  return (
    <motion.div
      className={`bg-white p-6 rounded-lg shadow-lg ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
    >
      {children}
    </motion.div>
  );
}

export default Card;