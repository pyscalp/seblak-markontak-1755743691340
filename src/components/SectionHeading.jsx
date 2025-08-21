import React from 'react';
import { motion } from 'framer-motion';

/**
 * @param {object} props
 * @param {string} props.title - The main title of the section.
 * @param {string} [props.subtitle] - An optional subtitle.
 * @param {string} [props.className] - Additional CSS classes for the container.
 */
function SectionHeading({ title, subtitle, className = '' }) {
  return (
    <motion.div
      className={`text-center mb-12 ${className}`}
      initial={{ opacity: 0, y: -20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6 }}
    >
      {subtitle && (
        <p className="text-primary text-lg font-semibold mb-2">{subtitle}</p>
      )}
      <h2 className="text-4xl md:text-5xl font-extrabold text-textDark leading-tight">
        {title}
      </h2>
    </motion.div>
  );
}

export default SectionHeading;