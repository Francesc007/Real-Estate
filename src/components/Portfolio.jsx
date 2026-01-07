import { motion } from 'framer-motion';
import { fadeIn, staggerContainer } from '../lib/animations';
import { MapPin, Maximize2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const properties = [
  {
    id: 1,
    title: "Villa Lumina",
    location: "Tulum, México",
    price: "1.2M USD",
    sqm: "450 m²",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    size: "large"
  },
  {
    id: 2,
    title: "Azure Penthouse",
    location: "Playa del Carmen",
    price: "850k USD",
    sqm: "280 m²",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    size: "small"
  },
  {
    id: 3,
    title: "Casa Maré",
    location: "Cancún, Zona Hotelera",
    price: "2.5M USD",
    sqm: "620 m²",
    image: "https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    size: "small"
  },
  {
    id: 4,
    title: "The Jungle Retreat",
    location: "Aldea Zama, Tulum",
    price: "600k USD",
    sqm: "195 m²",
    image: "https://images.unsplash.com/photo-1628592102751-ba83b0314276?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    size: "large"
  },
  {
    id: 5,
    title: "Esmeralda Estate",
    location: "Puerto Morelos",
    price: "1.8M USD",
    sqm: "520 m²",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    size: "small"
  }
];

const PropertyCard = ({ property, index, t }) => (
  <motion.div
    variants={fadeIn('up', index * 0.2)}
    className={`relative group overflow-hidden cursor-pointer ${
      property.size === 'large' ? 'md:col-span-2 aspect-[16/9]' : 'col-span-1 aspect-[4/5]'
    }`}
  >
    <img 
      src={property.image} 
      alt={property.title}
      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
    />
    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/60 transition-all duration-500" />
    
    <div className="absolute inset-0 p-8 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-500">
      <motion.div 
        initial={{ y: 20 }}
        whileInView={{ y: 0 }}
        className="text-white"
      >
        <p className="text-luxury-gold uppercase tracking-widest text-xs mb-2 font-medium">{t.portfolio.new}</p>
        <h3 className="text-3xl font-serif mb-4">{property.title}</h3>
        
        <div className="flex items-center gap-6 text-sm font-light text-gray-200">
          <div className="flex items-center gap-2">
            <MapPin size={14} className="text-luxury-gold" />
            {property.location}
          </div>
          <div className="flex items-center gap-2">
            <Maximize2 size={14} className="text-luxury-gold" />
            {property.sqm}
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-white/20 flex justify-between items-center">
          <span className="text-lg font-light tracking-tighter">{t.portfolio.from} ${property.price}</span>
          <span className="text-xs uppercase tracking-widest border-b border-luxury-gold pb-1">{t.portfolio.details}</span>
        </div>
      </motion.div>
    </div>
  </motion.div>
);

const Portfolio = () => {
  const { t } = useLanguage();

  return (
    <section id="portfolio" className="py-32 px-6 bg-luxury-cream">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          variants={staggerContainer(0.1, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mb-20"
        >
          <motion.p variants={fadeIn('up', 0.1)} className="text-luxury-gold uppercase tracking-[0.4em] text-xs font-semibold mb-4 text-center">
            {t.portfolio.tag}
          </motion.p>
          <motion.h2 variants={fadeIn('up', 0.2)} className="text-4xl md:text-6xl font-serif text-luxury-black text-center mb-8">
            {t.portfolio.title1} <span className="italic">{t.portfolio.title2}</span>
          </motion.h2>
          <motion.div variants={fadeIn('up', 0.3)} className="w-24 h-[1px] bg-luxury-gold mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((property, index) => (
            <PropertyCard key={property.id} property={property} index={index} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
