import { motion } from 'framer-motion';
import { ArrowRight, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-void via-carbon to-void" />

      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMC41Ii8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] bg-repeat" />
      </div>

      <div className="absolute top-0 left-0 w-full h-full">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-px bg-signal/10"
            style={{
              left: `${Math.random() * 100}%`,
              height: `${Math.random() * 40 + 10}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.1, 0.3, 0.1],
              scaleY: [1, 1.2, 1],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
          className="inline-flex items-center gap-3 px-4 py-2 border border-signal/30 mb-8 font-mono text-xs text-signal tracking-widest"
        >
          <Zap size={14} strokeWidth={2} />
          <span>COVENTRY, RI / OPERATIONAL</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, type: 'spring', stiffness: 200 }}
          className="font-header text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-steel mb-6 uppercase leading-[0.9]"
        >
          DEFY THE
          <br />
          <span className="relative">
            ELEMENTS
            <motion.div
              className="absolute -bottom-2 left-0 w-full h-[2px] bg-signal"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.2, duration: 0.8, ease: 'easeOut' }}
            />
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="font-body text-steel/70 text-lg lg:text-xl max-w-2xl mx-auto mb-12 tracking-wide"
        >
          Rhode Island's Premier Paint Correction & Ceramic Laboratory
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, type: 'spring', stiffness: 200 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <button className="group relative px-8 py-4 border-2 border-signal text-signal font-mono text-sm tracking-widest hover:bg-signal hover:text-carbon transition-all duration-300 overflow-hidden">
            <span className="relative z-10 flex items-center gap-3">
              INITIALIZE PROJECT
              <ArrowRight size={18} strokeWidth={2} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </button>

          <a
            href="tel:4013208528"
            className="px-8 py-4 border border-steel/30 text-steel font-mono text-sm tracking-widest hover:border-steel hover:bg-steel/5 transition-all duration-300"
          >
            401-320-8528
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 font-mono text-xs text-signal tracking-widest"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            ↓ SCROLL TO INITIATE
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
