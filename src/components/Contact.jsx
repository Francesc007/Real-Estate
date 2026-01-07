import { motion } from 'framer-motion';
import { fadeIn } from '../lib/animations';
import { Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Contact = () => {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-32 px-6 bg-luxury-cream overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          variants={fadeIn('up', 0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-luxury-gold uppercase tracking-[0.4em] text-xs font-semibold mb-4">{t.contact.tag}</p>
          <h2 className="text-4xl md:text-6xl font-serif text-luxury-black mb-6 italic">{t.contact.title}</h2>
        </motion.div>

        <motion.form 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold ml-1">{t.contact.name}</label>
              <input 
                type="text" 
                placeholder={t.contact.placeholderName}
                className="w-full bg-transparent border-b border-gray-300 py-4 px-2 focus:border-luxury-gold outline-none transition-colors text-luxury-black font-light"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold ml-1">{t.contact.email}</label>
              <input 
                type="email" 
                placeholder={t.contact.placeholderEmail}
                className="w-full bg-transparent border-b border-gray-300 py-4 px-2 focus:border-luxury-gold outline-none transition-colors text-luxury-black font-light"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold ml-1">{t.contact.message}</label>
            <textarea 
              rows="4"
              placeholder={t.contact.placeholderMsg}
              className="w-full bg-transparent border-b border-gray-300 py-4 px-2 focus:border-luxury-gold outline-none transition-colors text-luxury-black font-light resize-none"
            />
          </div>

          <div className="pt-6 text-center">
            <button className="group flex items-center justify-center gap-3 mx-auto px-16 py-5 bg-luxury-black text-white hover:bg-luxury-gold transition-all duration-500 uppercase tracking-[0.3em] text-[10px] font-bold">
              {t.contact.cta}
              <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
