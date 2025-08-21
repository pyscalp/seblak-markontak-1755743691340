import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import TestimonialCard from '../components/TestimonialCard';
import Button from '../components/Button';
import { services, testimonials } from '../utils/data';
import { motion } from 'framer-motion';

/**
 * Home page component.
 */
function Home() {
  const featuredServices = services.slice(0, 3); // Show first 3 services
  const featuredTestimonials = testimonials.slice(0, 3); // Show first 3 testimonials

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="pt-16"> {/* Padding top for fixed navbar */}
      <Hero />

      {/* Services Preview Section */}
      <section className="py-16 bg-light">
        <div className="container">
          <SectionHeading
            subtitle="Menu Pilihan Kami"
            title="Nikmati Sensasi Rasa Seblak Terbaik"
          />
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {featuredServices.map((service) => (
              <motion.div key={service.id} variants={itemVariants}>
                <ServiceCard service={service} />
              </motion.div>
            ))}
          </motion.div>
          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Link to="/services">
              <Button variant="secondary">Lihat Semua Menu</Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-white">
        <div className="container">
          <SectionHeading
            subtitle="Apa Kata Mereka?"
            title="Pelanggan Kami Sangat Puas"
          />
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {featuredTestimonials.map((testimonial) => (
              <motion.div key={testimonial.id} variants={itemVariants}>
                <TestimonialCard testimonial={testimonial} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-primary text-white text-center">
        <div className="container">
          <motion.h2
            className="text-4xl md:text-5xl font-extrabold mb-6 font-heading"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
          >
            Siap Mencoba Seblak Markontak?
          </motion.h2>
          <motion.p
            className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Jangan lewatkan kesempatan untuk merasakan kelezatan seblak yang tiada duanya.
            Pesan sekarang atau kunjungi lokasi kami!
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Link to="/contact">
              <Button variant="secondary" className="bg-white text-primary hover:bg-secondary hover:text-white border-white text-lg px-8 py-4">
                Hubungi Kami
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Home;