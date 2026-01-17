import { motion } from 'framer-motion';
import { Phone, MapPin, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-carbon border-t border-signal/20">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="py-20 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-header text-7xl md:text-9xl lg:text-[180px] font-bold tracking-tighter text-steel uppercase leading-none mb-8">
              MASTERWERX
            </h2>
            <p className="font-body text-steel/60 text-lg lg:text-xl max-w-2xl mx-auto mb-12">
              Industrial precision detailing operations. Coventry, Rhode Island.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a
                href="tel:4013208528"
                className="flex items-center gap-3 px-8 py-4 border-2 border-signal text-signal font-mono text-sm tracking-widest hover:bg-signal hover:text-carbon transition-all duration-300"
              >
                <Phone size={18} strokeWidth={1.5} />
                401-320-8528
              </a>
              <button className="px-8 py-4 border border-steel/30 text-steel font-mono text-sm tracking-widest hover:border-steel hover:bg-steel/5 transition-all duration-300">
                REQUEST CONSULTATION
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="grid md:grid-cols-3 gap-12 mb-16 pb-16 border-b border-signal/20"
          >
            <div>
              <div className="font-mono text-xs text-signal tracking-widest mb-4">LOCATION</div>
              <div className="flex items-start gap-3">
                <MapPin size={18} strokeWidth={1.5} className="text-steel/60 mt-1" />
                <div>
                  <p className="font-body text-steel/90 mb-1">Coventry, Rhode Island</p>
                  <p className="font-body text-sm text-steel/60">Serving RI & MA regions</p>
                </div>
              </div>
            </div>

            <div>
              <div className="font-mono text-xs text-signal tracking-widest mb-4">CONTACT</div>
              <div className="flex items-start gap-3">
                <Phone size={18} strokeWidth={1.5} className="text-steel/60 mt-1" />
                <div>
                  <a href="tel:4013208528" className="font-body text-steel/90 hover:text-signal transition-colors">
                    401-320-8528
                  </a>
                  <p className="font-body text-sm text-steel/60 mt-1">By appointment only</p>
                </div>
              </div>
            </div>

            <div>
              <div className="font-mono text-xs text-signal tracking-widest mb-4">SOCIAL FEED</div>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-10 h-10 border border-steel/30 flex items-center justify-center hover:border-signal hover:bg-signal/10 transition-all duration-300"
                >
                  <Instagram size={18} strokeWidth={1.5} className="text-steel/60" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 border border-steel/30 flex items-center justify-center hover:border-signal hover:bg-signal/10 transition-all duration-300"
                >
                  <Facebook size={18} strokeWidth={1.5} className="text-steel/60" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="flex flex-col md:flex-row items-center justify-between gap-6 font-mono text-xs text-steel/40 tracking-wider"
          >
            <div>
              © {new Date().getFullYear()} MASTERWERX DETAILING. ALL RIGHTS RESERVED.
            </div>
            <div className="flex gap-8">
              <a href="#" className="hover:text-signal transition-colors">PRIVACY</a>
              <a href="#" className="hover:text-signal transition-colors">TERMS</a>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
