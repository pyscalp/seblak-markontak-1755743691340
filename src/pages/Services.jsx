import React from 'react';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import Card from '../components/Card';
import { services } from '../utils/data';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

/**
 * Services page component.
 */
function Services() {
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
    <div className="pt-24 pb-16 bg-light">
      <div className="container">
        <SectionHeading
          subtitle="Menu Lengkap Kami"
          title="Pilihan Seblak yang Menggugah Selera"
        />

        {/* Service Cards */}
        <motion.section
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {services.map((service) => (
            <motion.div key={service.id} variants={itemVariants}>
              <ServiceCard service={service} />
            </motion.div>
          ))}
        </motion.section>

        {/* Pricing & Features Overview */}
        <SectionHeading
          subtitle="Mengapa Memilih Kami?"
          title="Keunggulan Seblak Markontak"
          className="mt-16"
        />
        <motion.section
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={itemVariants}>
            <Card className="p-8">
              <h3 className="text-2xl font-bold text-textDark mb-4 font-heading">Harga Terjangkau, Kualitas Premium</h3>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Kami percaya bahwa seblak berkualitas tidak harus mahal. Nikmati hidangan lezat
                dengan harga yang bersahabat di kantong Anda.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center text-textDark text-lg">
                  <CheckCircle size={24} className="text-primary mr-3 flex-shrink-0" />
                  <span>Bahan baku segar pilihan setiap hari.</span>
                </li>
                <li className="flex items-center text-textDark text-lg">
                  <CheckCircle size={24} className="text-primary mr-3 flex-shrink-0" />
                  <span>Racikan bumbu otentik yang kaya rasa.</span>
                </li>
                <li className="flex items-center text-textDark text-lg">
                  <CheckCircle size={24} className="text-primary mr-3 flex-shrink-0" />
                  <span>Porsi melimpah, dijamin kenyang.</span>
                </li>
              </ul>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="p-8">
              <h3 className="text-2xl font-bold text-textDark mb-4 font-heading">Pilihan Topping & Level Pedas</h3>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Kustomisasi seblak Anda sesuai selera! Dari topping favorit hingga level pedas yang menantang.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center text-textDark text-lg">
                  <CheckCircle size={24} className="text-primary mr-3 flex-shrink-0" />
                  <span>Aneka kerupuk, mie, kwetiau.</span>
                </li>
                <li className="flex items-center text-textDark text-lg">
                  <CheckCircle size={24} className="text-primary mr-3 flex-shrink-0" />
                  <span>Topping lengkap: ceker, bakso, sosis, telur, seafood.</span>
                </li>
                <li className="flex items-center text-textDark text-lg">
                  <CheckCircle size={24} className="text-primary mr-3 flex-shrink-0" />
                  <span>Level pedas 1-5, atau bahkan lebih!</span>
                </li>
              </ul>
            </Card>
          </motion.div>
        </motion.section>
      </div>
    </div>
  );
}

export default Services;