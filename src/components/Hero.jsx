import { motion } from 'framer-motion';
import { fadeIn, staggerContainer } from '../lib/animations';
import { useLanguage } from '../context/LanguageContext';

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Video Placeholder - Using a high-quality image for now */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1920&q=80" 
          alt="Luxury Oceanfront Villa"
          className="w-full h-full object-cover scale-105"
        />
      </div>

      <motion.div 
        variants={staggerContainer(0.2, 0.5)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        className="relative z-20 text-center px-6 max-w-5xl"
      >
        <motion.h1 
          variants={fadeIn('up', 0.2)}
          className="text-white text-5xl md:text-8xl font-serif mb-6 leading-[1.1]"
        >
          {t.hero.title1} <br />
          <span className="italic">{t.hero.title2}</span>
        </motion.h1>
        
        <motion.p 
          variants={fadeIn('up', 0.4)}
          className="text-luxury-cream text-lg md:text-2xl font-light tracking-wide max-w-2xl mx-auto mb-10"
        >
          {t.hero.subtitle}
        </motion.p>

        <motion.div variants={fadeIn('up', 0.6)}>
          <a 
            href="#portfolio"
            className="btn-shimmer inline-block px-12 py-5 bg-white text-luxury-black hover:bg-luxury-gold hover:text-white transition-all duration-500 uppercase tracking-[0.2em] text-xs font-semibold shadow-xl"
          >
            {t.hero.cta}
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
      >
        <div className="w-[1px] h-16 bg-white/30 relative">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-luxury-gold" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
