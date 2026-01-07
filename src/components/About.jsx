import { motion } from 'framer-motion';
import { fadeIn } from '../lib/animations';
import { useLanguage } from '../context/LanguageContext';

const About = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-32 px-6 bg-luxury-black text-white overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-24">
        {/* Image Side */}
        <motion.div 
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative w-full md:w-1/2"
        >
          <div className="relative aspect-[4/5] z-10 overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Gezabel Villanueva"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
            />
          </div>
          <div className="absolute -top-10 -left-10 w-40 h-40 border border-luxury-gold/30 z-0 hidden md:block" />
          <div className="absolute -bottom-10 -right-10 w-full h-full bg-luxury-gold/5 z-0" />
          
          <div className="absolute -right-8 top-1/2 -translate-y-1/2 z-20 hidden lg:block">
            <p className="text-luxury-gold text-7xl font-serif italic opacity-20 rotate-90 origin-center whitespace-nowrap">
              Gezabel Villanueva
            </p>
          </div>
        </motion.div>

        {/* Text Side */}
        <div className="w-full md:w-1/2 space-y-8">
          <motion.div
            variants={fadeIn('up', 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <p className="text-luxury-gold uppercase tracking-[0.4em] text-xs font-semibold mb-6">{t.about.tag}</p>
            <h2 className="text-4xl md:text-6xl font-serif leading-tight mb-8">
              {t.about.title1} <span className="italic">{t.about.title2}</span>
            </h2>
            <div className="w-20 h-[1px] bg-luxury-gold mb-10" />
            
            <p className="text-gray-400 text-lg font-light leading-relaxed mb-6 italic">
              {t.about.quote}
            </p>
            
            <p className="text-gray-300 text-base font-light leading-relaxed mb-10">
              {t.about.desc}
            </p>

            <button className="px-10 py-4 border border-luxury-gold text-luxury-gold hover:bg-luxury-gold hover:text-black transition-all duration-500 uppercase tracking-widest text-xs font-bold">
              {t.about.cta}
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
