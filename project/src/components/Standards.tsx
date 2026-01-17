import { motion } from 'framer-motion';
import { Microscope, Lock, Target } from 'lucide-react';

const standards = [
  {
    icon: Microscope,
    title: 'MICRON PRECISION',
    description: 'Paint correction measured in micrometers. Surface analysis performed under high-intensity LED arrays. Every defect tracked, assessed, and eliminated.',
    metrics: ['±2μm tolerance', 'LED verification', 'Digital depth gauge'],
  },
  {
    icon: Lock,
    title: 'CHEMICAL BONDING',
    description: 'Ceramic coatings applied at molecular level. Curing protocols strictly controlled. Temperature and humidity monitored throughout installation.',
    metrics: ['9H hardness rating', 'IR curing process', 'Bond verification'],
  },
  {
    icon: Target,
    title: 'ZERO DEFECTS',
    description: 'Final inspection under multiple lighting angles. No swirls, scratches, or holograms permitted. If it exists, we eliminate it. No compromises.',
    metrics: ['Multi-angle inspection', 'Sun gun analysis', 'Client verification'],
  },
];

export default function Standards() {
  return (
    <section id="standards" className="py-24 lg:py-32 bg-void border-y border-signal/20">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-block px-4 py-2 border border-signal/30 mb-6 font-mono text-xs text-signal tracking-widest">
            OPERATIONAL PROTOCOL / STANDARDS
          </div>
          <h2 className="font-header text-5xl lg:text-7xl font-bold tracking-tighter text-steel uppercase mb-6">
            THE STANDARD
          </h2>
          <p className="font-body text-steel/60 text-lg max-w-3xl mx-auto">
            Three non-negotiable principles that define every project executed at MASTERWERX
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-px bg-signal/10">
          {standards.map((standard, idx) => (
            <motion.div
              key={standard.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, type: 'spring', stiffness: 200 }}
              className="bg-carbon p-10 lg:p-12 border border-signal/20 hover:border-signal/50 transition-all duration-300 group"
            >
              <div className="mb-8">
                <div className="w-20 h-20 border border-signal/30 flex items-center justify-center group-hover:border-signal transition-colors mb-6">
                  <standard.icon size={32} strokeWidth={1.5} className="text-signal" />
                </div>
                <h3 className="font-header text-2xl lg:text-3xl font-bold text-steel uppercase tracking-tight">
                  {standard.title}
                </h3>
              </div>

              <p className="font-body text-steel/70 mb-8 leading-relaxed">
                {standard.description}
              </p>

              <div className="space-y-3 pt-6 border-t border-signal/20">
                {standard.metrics.map((metric) => (
                  <div key={metric} className="flex items-center gap-3">
                    <div className="w-1 h-1 bg-signal" />
                    <p className="font-mono text-xs text-steel/70 tracking-wide">{metric}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-20 p-12 lg:p-16 border border-signal/30 bg-carbon/50"
        >
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="text-center lg:text-left">
              <div className="font-header text-5xl font-bold text-signal mb-2">10+</div>
              <div className="font-mono text-xs text-steel/60 tracking-widest">YEARS OPERATIONAL</div>
            </div>
            <div className="text-center lg:text-left">
              <div className="font-header text-5xl font-bold text-signal mb-2">500+</div>
              <div className="font-mono text-xs text-steel/60 tracking-widest">VEHICLES CORRECTED</div>
            </div>
            <div className="text-center lg:text-left">
              <div className="font-header text-5xl font-bold text-signal mb-2">100%</div>
              <div className="font-mono text-xs text-steel/60 tracking-widest">SATISFACTION RATE</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
