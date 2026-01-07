import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import { LanguageProvider } from './context/LanguageContext';
import './App.css';

function App() {
  return (
    <LanguageProvider>
      <main className="bg-luxury-cream min-h-screen selection:bg-luxury-gold selection:text-white">
        <Navbar />
        <Hero />
        <div id="services">
          <Services />
        </div>
        <Portfolio />
        <About />
        <Contact />
        <Footer />
        <WhatsAppButton />
      </main>
    </LanguageProvider>
  );
}

export default App;
