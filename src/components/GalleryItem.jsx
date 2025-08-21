import React from 'react';
import { motion } from 'framer-motion';

/**
 * @param {object} props
 * @param {import('../utils/data').GalleryItem} props.item - Gallery item data object.
 */
function GalleryItem({ item }) {
  return (
    <motion.div
      className="relative overflow-hidden rounded-lg shadow-lg group cursor-pointer"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.03, boxShadow: "0 10px 15px rgba(0,0,0,0.2)" }}
    >
      <img
        src={item.src}
        alt={item.alt}
        className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-dark/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <p className="text-white text-xl font-semibold">{item.alt}</p>
      </div>
    </motion.div>
  );
}

export default GalleryItem;