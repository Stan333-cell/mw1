import { motion } from 'framer-motion';
import { MapPin, Phone, Clock } from 'lucide-react';

export default function Map() {
  return (
    <section id="intel" className="py-24 lg:py-32 bg-carbon">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 border border-signal/30 mb-6 font-mono text-xs text-signal tracking-widest">
            LOCATION INTEL / COORDINATES
          </div>
          <h2 className="font-header text-5xl lg:text-7xl font-bold tracking-tighter text-steel uppercase">
            SERVICE INTELLIGENCE
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-px bg-signal/10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-void p-12 lg:p-16 border border-signal/20 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 opacity-5">
              <div className="font-header text-[200px] font-bold text-steel leading-none">RI</div>
            </div>

            <div className="relative z-10">
              <h3 className="font-header text-3xl lg:text-4xl font-bold text-steel uppercase tracking-tight mb-8">
                BASE OF OPERATIONS
              </h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 border border-signal/30 flex items-center justify-center flex-shrink-0">
                    <MapPin size={20} strokeWidth={1.5} className="text-signal" />
                  </div>
                  <div>
                    <div className="font-mono text-xs text-signal tracking-widest mb-2">LOCATION</div>
                    <div className="font-body text-steel/90">Coventry, Rhode Island</div>
                    <div className="font-body text-sm text-steel/60 mt-1">Serving RI & MA regions</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 border border-signal/30 flex items-center justify-center flex-shrink-0">
                    <Phone size={20} strokeWidth={1.5} className="text-signal" />
                  </div>
                  <div>
                    <div className="font-mono text-xs text-signal tracking-widest mb-2">DIRECT LINE</div>
                    <a href="tel:4013208528" className="font-body text-steel/90 hover:text-signal transition-colors">
                      401-320-8528
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 border border-signal/30 flex items-center justify-center flex-shrink-0">
                    <Clock size={20} strokeWidth={1.5} className="text-signal" />
                  </div>
                  <div>
                    <div className="font-mono text-xs text-signal tracking-widest mb-2">OPERATIONAL HOURS</div>
                    <div className="font-body text-steel/90">By Appointment Only</div>
                    <div className="font-body text-sm text-steel/60 mt-1">Monday - Saturday</div>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-signal/20">
                <button className="w-full px-8 py-4 border border-signal text-signal font-mono text-sm tracking-widest hover:bg-signal hover:text-carbon transition-all duration-300">
                  SCHEDULE CONSULTATION
                </button>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-carbon p-12 lg:p-16 border border-signal/20 relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-signal/5 to-transparent" />

            <div className="relative z-10 h-full flex flex-col justify-center">
              <div className="font-mono text-xs text-signal tracking-widest mb-6">COVERAGE RADIUS</div>

              <h3 className="font-header text-3xl lg:text-4xl font-bold text-steel uppercase tracking-tight mb-8">
                SERVICE TERRITORY
              </h3>

              <div className="space-y-4 mb-12">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-signal" />
                  <div className="font-body text-steel/90">Providence Metro Area</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-signal" />
                  <div className="font-body text-steel/90">Warwick / Cranston Region</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-signal" />
                  <div className="font-body text-steel/90">South County Corridor</div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-signal" />
                  <div className="font-body text-steel/90">Southeastern Massachusetts</div>
                </div>
              </div>

              <div className="p-6 border border-signal/30 bg-void/50">
                <div className="font-mono text-xs text-signal tracking-widest mb-3">TRAVEL PROTOCOL</div>
                <p className="font-body text-sm text-steel/70 leading-relaxed">
                  Mobile correction services available for select projects. Contact for territory verification and scheduling.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
