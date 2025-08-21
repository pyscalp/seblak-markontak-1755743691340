import React from 'react';
import SectionHeading from '../components/SectionHeading';
import Card from '../components/Card';
import { motion } from 'framer-motion';
import { Users, Building, Globe, Heart } from 'lucide-react'; // Using allowed icons

/**
 * About page component.
 */
function About() {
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
          subtitle="Tentang Kami"
          title="Kisah di Balik Seblak Markontak"
        />

        {/* Company Story */}
        <motion.section
          className="mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Card className="p-8">
            <h3 className="text-3xl font-bold text-textDark mb-6 font-heading">Perjalanan Rasa Kami</h3>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              Seblak Markontak lahir dari kecintaan kami terhadap kuliner pedas khas Indonesia, khususnya seblak.
              Dimulai dari dapur rumahan dengan resep turun-temurun, kami bertekad untuk menyajikan seblak
              dengan cita rasa otentik yang kaya rempah dan pedasnya pas di lidah.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Setiap mangkuk Seblak Markontak dibuat dengan bahan-bahan segar pilihan dan bumbu racikan rahasia
              yang telah disempurnakan selama bertahun-tahun. Kami percaya bahwa kualitas adalah kunci,
              dan kepuasan pelanggan adalah prioritas utama kami. Mari rasakan sendiri bedanya!
            </p>
          </Card>
        </motion.section>

        {/* Our Values */}
        <SectionHeading
          subtitle="Nilai-nilai Kami"
          title="Prinsip yang Kami Pegang Teguh"
          className="mt-16"
        />
        <motion.section
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={itemVariants}>
            <Card className="text-center">
              <Heart size={60} className="text-primary mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-textDark mb-2">Kualitas Bahan</h4>
              <p className="text-gray-600">Kami hanya menggunakan bahan-bahan segar dan berkualitas tinggi untuk setiap hidangan.</p>
            </Card>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Card className="text-center">
              <Users size={60} className="text-primary mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-textDark mb-2">Kepuasan Pelanggan</h4>
              <p className="text-gray-600">Senyum pelanggan adalah motivasi terbesar kami. Kami selalu berusaha memberikan yang terbaik.</p>
            </Card>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Card className="text-center">
              <Building size={60} className="text-primary mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-textDark mb-2">Inovasi Rasa</h4>
              <p className="text-gray-600">Terus berinovasi menciptakan varian seblak baru yang unik dan menggugah selera.</p>
            </Card>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Card className="text-center">
              <Globe size={60} className="text-primary mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-textDark mb-2">Kebersihan & Higienis</h4>
              <p className="text-gray-600">Proses pengolahan makanan kami selalu menjaga standar kebersihan tertinggi.</p>
            </Card>
          </motion.div>
        </motion.section>

        {/* Mission & Vision */}
        <SectionHeading
          subtitle="Visi & Misi"
          title="Masa Depan Seblak Markontak"
          className="mt-16"
        />
        <motion.section
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={itemVariants}>
            <Card className="p-8">
              <h3 className="text-2xl font-bold text-textDark mb-4 font-heading">Visi Kami</h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                Menjadi destinasi utama bagi pecinta seblak di seluruh Indonesia, dikenal karena cita rasa otentik,
                kualitas premium, dan pengalaman kuliner yang tak terlupakan.
              </p>
            </Card>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Card className="p-8">
              <h3 className="text-2xl font-bold text-textDark mb-4 font-heading">Misi Kami</h3>
              <ul className="list-disc list-inside text-lg text-gray-700 space-y-2">
                <li>Menyajikan seblak dengan bahan-bahan segar dan bumbu berkualitas tinggi.</li>
                <li>Terus berinovasi dalam menciptakan varian rasa seblak yang beragam.</li>
                <li>Memberikan pelayanan terbaik dan pengalaman makan yang menyenangkan bagi setiap pelanggan.</li>
                <li>Membangun komunitas pecinta seblak yang loyal dan bersemangat.</li>
              </ul>
            </Card>
          </motion.div>
        </motion.section>

        {/* Team Section (Placeholder) */}
        <SectionHeading
          subtitle="Tim Kami"
          title="Wajah di Balik Kelezatan"
          className="mt-16"
        />
        <motion.section
          className="text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8 }}
        >
          <Card className="p-8">
            <h3 className="text-2xl font-bold text-textDark mb-4 font-heading">Tim Seblak Markontak</h3>
            <p className="text-lg text-gray-700 leading-relaxed">
              Kami adalah tim yang bersemangat dan berdedikasi, terdiri dari koki berpengalaman dan staf yang ramah,
              siap melayani Anda dengan sepenuh hati. Setiap anggota tim kami berkomitmen untuk
              menghadirkan seblak terbaik ke meja Anda.
            </p>
            <p className="text-md text-gray-500 mt-4">
              (Foto tim akan ditambahkan di kemudian hari!)
            </p>
          </Card>
        </motion.section>
      </div>
    </div>
  );
}

export default About;