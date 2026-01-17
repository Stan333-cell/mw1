import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';

export default function Nav() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="fixed top-0 left-0 right-0 z-50 bg-carbon/95 backdrop-blur-sm border-b border-signal/20"
    >
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="font-header text-2xl lg:text-3xl font-bold tracking-tighter text-steel"
          >
            MASTERWERX
          </motion.div>

          <div className="hidden lg:flex items-center gap-8 font-mono text-xs tracking-wider">
            {['SERVICES', 'LAB', 'STANDARDS', 'INTEL'].map((item, idx) => (
              <motion.button
                key={item}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * idx, type: 'spring', stiffness: 300 }}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-steel/70 hover:text-signal transition-colors duration-300 relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-signal group-hover:w-full transition-all duration-300" />
              </motion.button>
            ))}
          </div>

          <motion.a
            href="tel:4013208528"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 300 }}
            className="flex items-center gap-3 px-6 py-3 border border-signal text-signal font-mono text-xs tracking-wider hover:bg-signal hover:text-carbon transition-all duration-300"
          >
            <Phone size={16} strokeWidth={1.5} />
            <span className="hidden lg:inline">INITIALIZE</span>
            <span className="lg:hidden">CALL</span>
          </motion.a>
        </div>
      </div>
    </motion.nav>
  );
}
