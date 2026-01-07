import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton = () => {
  return (
    <motion.a
      href="https://wa.me/your-number"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-8 right-8 z-50 group"
    >
      {/* Pulse effect */}
      <div className="absolute inset-0 bg-luxury-gold rounded-full animate-ping opacity-20" />
      
      <div className="relative w-16 h-16 bg-luxury-gold rounded-full flex items-center justify-center shadow-2xl text-white transition-colors duration-500 group-hover:bg-white group-hover:text-luxury-gold">
        <MessageCircle size={30} strokeWidth={1.5} />
      </div>

      {/* Tooltip */}
      <div className="absolute right-20 top-1/2 -translate-y-1/2 bg-white text-luxury-black px-4 py-2 rounded-sm shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap text-xs uppercase tracking-widest font-bold">
        Chat con Gezabel
      </div>
    </motion.a>
  );
};

export default WhatsAppButton;
