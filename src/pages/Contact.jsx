import React from 'react';
import SectionHeading from '../components/SectionHeading';
import FormField from '../components/FormField';
import Button from '../components/Button';
import Card from '../components/Card';
import { useForm } from 'react-hook-form';
import { MapPin, Phone, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * Contact page component.
 */
function Contact() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    console.log('Form Data:', data);
    alert('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
    reset();
  };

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
          subtitle="Hubungi Kami"
          title="Mari Berinteraksi dengan Seblak Markontak"
        />

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Contact Form */}
          <motion.div variants={itemVariants}>
            <Card className="p-8">
              <h3 className="text-2xl font-bold text-textDark mb-6 font-heading">Kirim Pesan Kepada Kami</h3>
              <form onSubmit={handleSubmit(onSubmit)}>
                <FormField
                  label="Nama Lengkap"
                  id="name"
                  type="text"
                  placeholder="Masukkan nama lengkap Anda"
                  register={register('name', { required: 'Nama lengkap wajib diisi' })}
                  error={errors.name}
                />
                <FormField
                  label="Email"
                  id="email"
                  type="email"
                  placeholder="Masukkan alamat email Anda"
                  register={register('email', {
                    required: 'Email wajib diisi',
                    pattern: {
                      value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                      message: 'Alamat email tidak valid',
                    },
                  })}
                  error={errors.email}
                />
                <FormField
                  label="Subjek"
                  id="subject"
                  type="text"
                  placeholder="Subjek pesan Anda"
                  register={register('subject', { required: 'Subjek wajib diisi' })}
                  error={errors.subject}
                />
                <FormField
                  label="Pesan Anda"
                  id="message"
                  type="textarea"
                  placeholder="Tulis pesan Anda di sini..."
                  register={register('message', { required: 'Pesan wajib diisi' })}
                  error={errors.message}
                />
                <Button type="submit" variant="primary" className="w-full mt-4 text-lg">
                  Kirim Pesan
                </Button>
              </form>
            </Card>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div variants={itemVariants}>
            <Card className="p-8 h-full flex flex-col">
              <h3 className="text-2xl font-bold text-textDark mb-6 font-heading">Informasi Kontak</h3>
              <div className="space-y-6 mb-8">
                <div className="flex items-start gap-4">
                  <MapPin size={32} className="text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-xl text-textDark">Alamat Kami</h4>
                    <p className="text-gray-700">Jl. Kenangan Indah No. 123, Kota Seblak, Indonesia</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Phone size={32} className="text-primary flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-xl text-textDark">Telepon</h4>
                    <p className="text-gray-700">+62 812-3456-7890</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Mail size={32} className="text-primary flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-xl text-textDark">Email</h4>
                    <p className="text-gray-700">info@seblakmarkontak.com</p>
                  </div>
                </div>
              </div>

              <div className="flex-grow">
                <h3 className="text-2xl font-bold text-textDark mb-4 font-heading">Lokasi Kami</h3>
                <div className="w-full h-64 bg-gray-200 rounded-lg overflow-hidden flex items-center justify-center text-gray-500 text-center">
                  {/* Placeholder for map */}
                  <img
                    src="https://via.placeholder.com/600x400?text=Peta+Lokasi+Seblak+Markontak"
                    alt="Map of Seblak Markontak location"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export default Contact;