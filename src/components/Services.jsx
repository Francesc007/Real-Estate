import { motion } from 'framer-motion';
import { fadeIn, staggerContainer } from '../lib/animations';
import { ShieldCheck, Map, Diamond } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Services = () => {
  const { t } = useLanguage();

  const services = [
    {
      title: t.services.expertise.title,
      description: t.services.expertise.desc,
      icon: Map,
    },
    {
      title: t.services.security.title,
      description: t.services.security.desc,
      icon: ShieldCheck,
    },
    {
      title: t.services.lifestyle.title,
      description: t.services.lifestyle.desc,
      icon: Diamond,
    }
  ];

  return (
    <section className="py-32 px-6 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          variants={staggerContainer(0.2, 0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-16"
        >
          {services.map((service, index) => (
            <motion.div 
              key={index}
              variants={fadeIn('up', index * 0.2)}
              className="text-center group"
            >
              <div className="mb-8 relative inline-block">
                <div className="w-20 h-20 bg-luxury-cream rounded-full flex items-center justify-center transition-all duration-500 group-hover:bg-luxury-gold group-hover:rotate-[360deg]">
                  <service.icon size={32} className="text-luxury-black group-hover:text-white transition-colors duration-500" />
                </div>
                <div className="absolute -inset-2 border border-luxury-gold/20 rounded-full scale-0 group-hover:scale-100 transition-transform duration-700" />
              </div>
              <h3 className="text-2xl font-serif text-luxury-black mb-4">{service.title}</h3>
              <p className="text-gray-500 font-light leading-relaxed max-w-xs mx-auto">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
