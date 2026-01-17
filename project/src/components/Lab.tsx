import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'M4 Competition',
    category: 'Paint Reconstruction',
    specs: 'Multi-stage correction / Ceramic install',
  },
  {
    id: 2,
    title: 'Porsche GT3',
    category: 'PPF + Ceramic',
    specs: 'Full front PPF / 9H ceramic coating',
  },
  {
    id: 3,
    title: 'Tesla Model S',
    category: 'Ceramic Coating',
    specs: 'Graphene polymer / Wet sand prep',
  },
  {
    id: 4,
    title: 'Range Rover Sport',
    category: 'Full Correction',
    specs: '3-stage paint correction / Sealant',
  },
  {
    id: 5,
    title: 'Mercedes AMG GT',
    category: 'Paint + Film',
    specs: 'Track package / PPF install',
  },
  {
    id: 6,
    title: 'Audi RS6',
    category: 'Restoration',
    specs: 'Oxidation removal / Multi-coat ceramic',
  },
];

export default function Lab() {
  return (
    <section id="lab" className="py-24 lg:py-32 bg-carbon">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 gap-6"
        >
          <div>
            <div className="inline-block px-4 py-2 border border-signal/30 mb-6 font-mono text-xs text-signal tracking-widest">
              PROJECT ARCHIVE / THE LAB
            </div>
            <h2 className="font-header text-5xl lg:text-7xl font-bold tracking-tighter text-steel uppercase">
              COMPLETED OPERATIONS
            </h2>
          </div>
          <button className="flex items-center gap-3 px-6 py-3 border border-signal text-signal font-mono text-sm tracking-widest hover:bg-signal hover:text-carbon transition-all duration-300 self-start lg:self-auto">
            VIEW FULL ARCHIVE
            <ArrowRight size={16} strokeWidth={2} />
          </button>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-signal/10">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, type: 'spring', stiffness: 200 }}
              className="group relative bg-void aspect-square overflow-hidden cursor-pointer border border-signal/20 hover:border-signal/50 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-carbon/50 to-void/90 z-10" />

              <div className="absolute inset-0 flex items-center justify-center z-0 opacity-10 group-hover:opacity-20 transition-opacity">
                <div className="text-9xl font-header font-bold text-steel">
                  {String(project.id).padStart(2, '0')}
                </div>
              </div>

              <div className="relative z-20 p-8 h-full flex flex-col justify-between">
                <div>
                  <div className="font-mono text-xs text-signal tracking-widest mb-2">
                    PROJECT {String(project.id).padStart(2, '0')}
                  </div>
                  <h3 className="font-header text-3xl font-bold text-steel uppercase tracking-tight mb-3">
                    {project.title}
                  </h3>
                  <div className="inline-block px-3 py-1 border border-steel/30 font-mono text-xs text-steel/70 tracking-wider mb-4">
                    {project.category}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="h-px bg-signal/30" />
                  <p className="font-body text-sm text-steel/60">
                    {project.specs}
                  </p>
                </div>
              </div>

              <motion.div
                className="absolute bottom-0 left-0 w-full h-1 bg-signal"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
