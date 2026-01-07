import { Instagram, Linkedin, Facebook } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-luxury-black py-20 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <div className="text-3xl font-serif tracking-[0.3em] text-luxury-gold uppercase mb-12 italic">
          Gezabel Villanueva
        </div>

        <div className="flex gap-8 mb-16">
          <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-luxury-gold hover:border-luxury-gold transition-all duration-500">
            <Instagram size={18} />
          </a>
          <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-luxury-gold hover:border-luxury-gold transition-all duration-500">
            <Linkedin size={18} />
          </a>
          <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-luxury-gold hover:border-luxury-gold transition-all duration-500">
            <Facebook size={18} />
          </a>
        </div>

        <div className="text-center">
          <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400 font-light">
            {t.footer.rights}
          </p>
          <p className="text-[9px] uppercase tracking-[0.3em] text-gray-500 mt-4">
            RIVIERA MAYA · CANCÚN · TULUM
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
