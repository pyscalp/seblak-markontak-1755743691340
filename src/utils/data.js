/**
 * @typedef {Object} Service
 * @property {string} id
 * @property {string} name
 * @property {string} description
 * @property {string} price
 * @property {string[]} features
 * @property {string} icon
 */

/**
 * @typedef {Object} Testimonial
 * @property {string} id
 * @property {string} name
 * @property {string} role
 * @property {string} quote
 * @property {string} avatar
 */

/**
 * @typedef {Object} GalleryItem
 * @property {string} id
 * @property {string} src
 * @property {string} alt
 * @property {string} category
 */

export const services = [
  {
    id: 's1',
    name: 'Seblak Original',
    description: 'Seblak klasik dengan kerupuk basah, telur, dan bumbu rempah pilihan.',
    price: 'Rp 15.000',
    features: ['Kerupuk basah', 'Telur', 'Bumbu rempah', 'Level pedas 1-5'],
    icon: 'BowlFood',
  },
  {
    id: 's2',
    name: 'Seblak Ceker',
    description: 'Tambahan ceker ayam empuk yang gurih, cocok untuk pecinta ceker.',
    price: 'Rp 18.000',
    features: ['Ceker ayam empuk', 'Kerupuk basah', 'Sayuran segar', 'Level pedas 1-5'],
    icon: 'Drumstick',
  },
  {
    id: 's3',
    name: 'Seblak Seafood',
    description: 'Perpaduan seblak dengan aneka seafood segar seperti udang dan cumi.',
    price: 'Rp 25.000',
    features: ['Udang', 'Cumi', 'Bakso ikan', 'Bumbu spesial', 'Level pedas 1-5'],
    icon: 'Fish',
  },
  {
    id: 's4',
    name: 'Seblak Komplit Markontak',
    description: 'Semua topping favorit dalam satu mangkuk: ceker, bakso, sosis, dan telur.',
    price: 'Rp 22.000',
    features: ['Ceker', 'Bakso', 'Sosis', 'Telur', 'Sayuran', 'Level pedas 1-5'],
    icon: 'UtensilsCrossed',
  },
  {
    id: 's5',
    name: 'Seblak Mie Instan',
    description: 'Kombinasi mie instan favorit Anda dengan bumbu seblak khas Markontak.',
    price: 'Rp 17.000',
    features: ['Mie instan pilihan', 'Telur', 'Sayuran', 'Bumbu seblak', 'Level pedas 1-5'],
    icon: 'NoodleOff',
  },
  {
    id: 's6',
    name: 'Seblak Bakso Sapi',
    description: 'Bakso sapi kenyal dengan kuah seblak pedas yang menggugah selera.',
    price: 'Rp 20.000',
    features: ['Bakso sapi premium', 'Kerupuk basah', 'Tahu', 'Bumbu pedas', 'Level pedas 1-5'],
    icon: 'Beef',
  },
];

export const testimonials = [
  {
    id: 't1',
    name: 'Budi Santoso',
    role: 'Food Blogger',
    quote: 'Seblak Markontak benar-benar juara! Pedasnya pas, bumbunya medok, bikin nagih terus. Highly recommended!',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=BS',
  },
  {
    id: 't2',
    name: 'Siti Aminah',
    role: 'Pelanggan Setia',
    quote: 'Setiap kali kangen seblak, pasti ke Markontak. Rasanya konsisten enak, pelayanannya cepat dan ramah. Top!',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=SA',
  },
  {
    id: 't3',
    name: 'Rizky Pratama',
    role: 'Mahasiswa',
    quote: 'Harga terjangkau, porsi melimpah, dan rasanya otentik. Cocok banget buat kantong mahasiswa. Seblak ceker favoritku!',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=RP',
  },
];

export const galleryItems = [
  { id: 'g1', src: '/images/gallery-1.svg', alt: 'Seblak Original', category: 'Klasik' },
  { id: 'g2', src: '/images/gallery-2.svg', alt: 'Seblak Ceker', category: 'Favorit' },
  { id: 'g3', src: '/images/gallery-3.svg', alt: 'Seblak Seafood', category: 'Premium' },
  { id: 'g4', src: '/images/gallery-4.svg', alt: 'Seblak Komplit', category: 'Spesial' },
  { id: 'g5', src: '/images/gallery-5.svg', alt: 'Seblak Bakso', category: 'Klasik' },
  { id: 'g6', src: '/images/gallery-6.svg', alt: 'Seblak Mie', category: 'Favorit' },
  { id: 'g7', src: '/images/gallery-1.svg', alt: 'Seblak Kuah', category: 'Klasik' },
  { id: 'g8', src: '/images/gallery-2.svg', alt: 'Seblak Kering', category: 'Spesial' },
];

export const socialLinks = [
  { name: 'Instagram', icon: 'Instagram', url: 'https://instagram.com/seblakmarkontak' },
  { name: 'Facebook', icon: 'Facebook', url: 'https://facebook.com/seblakmarkontak' },
  { name: 'WhatsApp', icon: 'Phone', url: 'https://wa.me/6281234567890' },
];