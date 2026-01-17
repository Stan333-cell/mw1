import { motion } from 'framer-motion';
import { Wrench, Shield, Sparkles } from 'lucide-react';

const pillars = [
  {
    id: 'reconstruction',
    icon: Wrench,
    title: 'PAINT RECONSTRUCTION',
    description: 'Controlled abrasion techniques for defect elimination',
    services: [
      'Multi-stage paint correction',
      'Wet sanding for severe defects',
      'Clearcoat leveling procedures',
      'Oxidation removal protocols',
    ],
    metric: '99.8% Defect Elimination',
  },
  {
    id: 'armor',
    icon: Shield,
    title: 'SURFACE ARMOR',
    description: 'Molecular bonding for permanent environmental resistance',
    services: [
      'Ceramic coating installation',
      'Paint protection film application',
      'Graphene polymer layering',
      'Hydrophobic sealing systems',
    ],
    metric: '9H Surface Hardness',
  },
  {
    id: 'tuning',
    icon: Sparkles,
    title: 'AESTHETIC TUNING',
    description: 'Precision detailing for visual and functional enhancement',
    services: [
      'Automotive window tinting',
      'Interior reconditioning',
      'Trim restoration procedures',
      'Wheel & caliper finishing',
    ],
    metric: '100% Precision Standard',
  },
];

export default function Pillars() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-void">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-block px-4 py-2 border border-signal/30 mb-6 font-mono text-xs text-signal tracking-widest">
            SERVICE MATRIX / 03 PILLARS
          </div>
          <h2 className="font-header text-5xl lg:text-7xl font-bold tracking-tighter text-steel uppercase mb-6">
            OPERATIONAL SYSTEMS
          </h2>
          <p className="font-body text-steel/60 text-lg max-w-3xl mx-auto">
            Three-pillar methodology for comprehensive surface protection and enhancement
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-px bg-signal/10">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, type: 'spring', stiffness: 200 }}
              className="bg-carbon p-10 lg:p-12 border border-signal/20 hover:border-signal/50 transition-all duration-300 group"
            >
              <div className="flex items-start justify-between mb-8">
                <div className="w-16 h-16 border border-signal/30 flex items-center justify-center group-hover:border-signal transition-colors">
                  <pillar.icon size={28} strokeWidth={1.5} className="text-signal" />
                </div>
                <div className="font-mono text-xs text-signal tracking-widest">
                  {String(idx + 1).padStart(2, '0')}
                </div>
              </div>

              <h3 className="font-header text-2xl lg:text-3xl font-bold text-steel uppercase tracking-tight mb-4">
                {pillar.title}
              </h3>

              <p className="font-body text-steel/60 mb-8 leading-relaxed">
                {pillar.description}
              </p>

              <div className="space-y-3 mb-8">
                {pillar.services.map((service) => (
                  <div key={service} className="flex items-start gap-3">
                    <div className="w-1 h-1 bg-signal mt-2 flex-shrink-0" />
                    <p className="font-body text-sm text-steel/70">{service}</p>
                  </div>
                ))}
              </div>

              <div className="pt-6 border-t border-signal/20">
                <div className="font-mono text-xs text-signal tracking-widest">
                  {pillar.metric}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-16 text-center"
        >
          <button className="px-12 py-4 border-2 border-signal text-signal font-mono text-sm tracking-widest hover:bg-signal hover:text-carbon transition-all duration-300">
            REQUEST SERVICE PROTOCOL
          </button>
        </motion.div>
      </div>
    </section>
  );
}
