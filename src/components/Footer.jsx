import React from 'react';
import { NavLink } from 'react-router-dom';
import { Instagram, Facebook, Phone, MapPin } from 'lucide-react';
import { socialLinks } from '../utils/data';

/**
 * Footer component for site-wide information and navigation.
 */
function Footer() {
  const currentYear = new Date().getFullYear();

  const getIconComponent = (iconName) => {
    switch (iconName) {
      case 'Instagram': return <Instagram size={24} />;
      case 'Facebook': return <Facebook size={24} />;
      case 'Phone': return <Phone size={24} />;
      default: return null;
    }
  };

  return (
    <footer className="bg-dark text-textLight py-10 mt-20">
      <div className="container grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {/* Brand Info */}
        <div className="col-span-full md:col-span-1">
          <h3 className="text-secondary text-2xl font-bold font-heading mb-4">Seblak Markontak</h3>
          <p className="text-sm leading-relaxed">
            Menyajikan seblak pedas nikmat dengan cita rasa otentik dan pilihan topping melimpah.
            Rasakan sensasi pedasnya yang bikin nagih!
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xl font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2">
            <li><NavLink to="/" className="hover:text-secondary transition-colors duration-200">Home</NavLink></li>
            <li><NavLink to="/about" className="hover:text-secondary transition-colors duration-200">About Us</NavLink></li>
            <li><NavLink to="/services" className="hover:text-secondary transition-colors duration-200">Services</NavLink></li>
            <li><NavLink to="/gallery" className="hover:text-secondary transition-colors duration-200">Gallery</NavLink></li>
            <li><NavLink to="/contact" className="hover:text-secondary transition-colors duration-200">Contact Us</NavLink></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-xl font-semibold mb-4">Contact Us</h4>
          <ul className="space-y-2">
            <li className="flex items-center gap-2">
              <Phone size={20} className="text-secondary" />
              <span>+62 812-3456-7890</span>
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={20} className="text-secondary flex-shrink-0 mt-1" />
              <span>Jl. Kenangan Indah No. 123, Kota Seblak, Indonesia</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="font-semibold">Email:</span>
              <span>info@seblakmarkontak.com</span>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h4 className="text-xl font-semibold mb-4">Follow Us</h4>
          <div className="flex space-x-4">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-textLight hover:text-secondary transition-colors duration-200"
                aria-label={`Follow us on ${link.name}`}
              >
                {getIconComponent(link.icon)}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-400">
        &copy; {currentYear} Seblak Markontak. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;