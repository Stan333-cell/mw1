import { motion } from 'framer-motion';
import { X } from 'lucide-react';

export default function RealityCheck() {
  return (
    <section className="py-24 lg:py-32 bg-carbon border-y border-signal/20">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 border border-signal/30 mb-6 font-mono text-xs text-signal tracking-widest">
            REALITY CHECK / ANALYSIS
          </div>
          <h2 className="font-header text-5xl lg:text-7xl font-bold tracking-tighter text-steel uppercase">
            CLEAN VS. CORRECTED
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-px bg-signal/20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-void p-12 lg:p-16 relative group"
          >
            <div className="absolute top-6 right-6 w-12 h-12 border border-steel/20 flex items-center justify-center">
              <X size={24} strokeWidth={1} className="text-steel/40" />
            </div>

            <div className="mb-8">
              <div className="font-mono text-xs text-steel/40 tracking-widest mb-2">STATUS</div>
              <h3 className="font-header text-4xl lg:text-5xl font-bold text-steel/60 uppercase tracking-tight">
                CLEAN
              </h3>
            </div>

            <div className="space-y-4 font-body text-steel/50">
              <div className="flex items-start gap-3">
                <div className="w-1 h-1 bg-steel/30 mt-2" />
                <p>Surface contamination removed</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-1 h-1 bg-steel/30 mt-2" />
                <p>Temporary appearance enhancement</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-1 h-1 bg-steel/30 mt-2" />
                <p>Paint defects remain embedded</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-1 h-1 bg-steel/30 mt-2" />
                <p>No structural paint alteration</p>
              </div>
            </div>

            <div className="mt-12 pt-6 border-t border-steel/10">
              <div className="font-mono text-xs text-steel/40 tracking-widest">OUTCOME</div>
              <div className="font-body text-steel/60 mt-2">Cosmetic treatment only</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-carbon p-12 lg:p-16 relative group border border-signal/30"
          >
            <div className="absolute top-6 right-6 w-12 h-12 border border-signal flex items-center justify-center">
              <div className="w-2 h-2 bg-signal" />
            </div>

            <div className="mb-8">
              <div className="font-mono text-xs text-signal tracking-widest mb-2">STATUS</div>
              <h3 className="font-header text-4xl lg:text-5xl font-bold text-steel uppercase tracking-tight">
                CORRECTED
              </h3>
            </div>

            <div className="space-y-4 font-body text-steel/90">
              <div className="flex items-start gap-3">
                <div className="w-1 h-1 bg-signal mt-2" />
                <p>Micron-level paint surface leveling</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-1 h-1 bg-signal mt-2" />
                <p>Defect removal via controlled abrasion</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-1 h-1 bg-signal mt-2" />
                <p>Clarity restoration at molecular level</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-1 h-1 bg-signal mt-2" />
                <p>Permanent structural improvement</p>
              </div>
            </div>

            <div className="mt-12 pt-6 border-t border-signal/30">
              <div className="font-mono text-xs text-signal tracking-widest">OUTCOME</div>
              <div className="font-body text-steel mt-2">Factory finish reconstruction</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
