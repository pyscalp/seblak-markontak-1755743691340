import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import GalleryItem from '../components/GalleryItem';
import Button from '../components/Button';
import { galleryItems } from '../utils/data';
import { motion } from 'framer-motion';

/**
 * Gallery page component.
 */
function Gallery() {
  const [filter, setFilter] = useState('All');

  const categories = ['All', ...new Set(galleryItems.map(item => item.category))];

  const filteredItems = filter === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === filter);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 },
  };

  return (
    <div className="pt-24 pb-16 bg-light">
      <div className="container">
        <SectionHeading
          subtitle="Galeri Kami"
          title="Lihat Kelezatan Seblak Markontak"
        />

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {categories.map((category) => (
            <Button
              key={category}
              variant={filter === category ? 'primary' : 'secondary'}
              onClick={() => setFilter(category)}
              className="px-6 py-2 text-base"
            >
              {category}
            </Button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {filteredItems.map((item) => (
            <motion.div key={item.id} variants={itemVariants}>
              <GalleryItem item={item} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

export default Gallery;