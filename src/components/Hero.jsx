import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import { Link } from 'react-router-dom';

/**
 * Hero section component for the homepage.
 */
function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        damping: 10,
        stiffness: 100,
      },
    },
  };

  return (
    <section
      className="relative min-h-screen flex items-center justify-center text-center text-white overflow-hidden"
      style={{
        backgroundImage: 'url(/images/hero-bg.svg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/80 to-accent/80 z-10"></div>
      <div className="relative z-20 container py-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto"
        >
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-extrabold leading-tight mb-6 font-heading drop-shadow-lg"
          >
            Sensasi Pedas{' '}
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, duration: 0.5, type: 'spring' }}
              className="text-secondary"
            >
              Seblak Markontak
            </motion.span>
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="text-xl md:text-2xl mb-10 max-w-2xl mx-auto"
          >
            Nikmati kelezatan seblak otentik dengan bumbu rempah pilihan dan level pedas sesuai seleramu.
            Dijamin bikin nagih!
          </motion.p>
          <motion.div variants={itemVariants}>
            <Link to="/services">
              <Button variant="primary" className="text-lg px-8 py-4">
                Lihat Menu Kami
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;