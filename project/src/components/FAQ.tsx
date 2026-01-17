import { motion } from 'framer-motion';
import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: 'What is the difference between paint correction and polishing?',
    answer: 'Paint correction is a controlled abrasion process that removes defects by leveling the clearcoat surface. Standard polishing may temporarily mask defects with fillers. Correction eliminates them permanently at the structural level.',
  },
  {
    question: 'How long does ceramic coating installation require?',
    answer: 'Full ceramic coating installation typically requires 2-3 days minimum. This includes multi-stage paint correction, surface preparation, coating application, and proper curing protocols. Rushed installations compromise bonding integrity.',
  },
  {
    question: 'Can all paint defects be corrected?',
    answer: 'Most defects can be corrected if sufficient clearcoat thickness remains. We measure paint depth digitally before correction. Deep scratches penetrating the base coat cannot be fully removed without repainting.',
  },
  {
    question: 'What is the lifespan of ceramic coating protection?',
    answer: 'Professional-grade ceramic coatings provide 2-5+ years of protection depending on coating type, maintenance protocols, and environmental exposure. We offer multiple tiers with varying durability characteristics.',
  },
  {
    question: 'Do you offer mobile correction services?',
    answer: 'Mobile services available for select projects within our service territory. Controlled environment at our facility provides optimal conditions for precision work. Contact for project evaluation.',
  },
  {
    question: 'What vehicles do you service?',
    answer: 'We service all vehicle types: luxury, exotic, classic, daily drivers. Our protocols adapt to specific paint systems and manufacturer specifications. No project too complex.',
  },
];

function FAQItem({ faq, index }: { faq: typeof faqs[0]; index: number }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="border border-signal/20 bg-carbon hover:border-signal/50 transition-all duration-300"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 lg:p-8 flex items-start justify-between gap-6 text-left"
      >
        <div className="flex-1">
          <div className="font-mono text-xs text-signal tracking-widest mb-3">
            Q{String(index + 1).padStart(2, '0')}
          </div>
          <h3 className="font-header text-xl lg:text-2xl font-bold text-steel uppercase tracking-tight">
            {faq.question}
          </h3>
        </div>
        <div className="w-10 h-10 border border-signal/30 flex items-center justify-center flex-shrink-0">
          {isOpen ? (
            <Minus size={18} strokeWidth={1.5} className="text-signal" />
          ) : (
            <Plus size={18} strokeWidth={1.5} className="text-signal" />
          )}
        </div>
      </button>

      <motion.div
        initial={false}
        animate={{
          height: isOpen ? 'auto' : 0,
          opacity: isOpen ? 1 : 0,
        }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="overflow-hidden"
      >
        <div className="px-6 lg:px-8 pb-6 lg:pb-8">
          <div className="h-px bg-signal/20 mb-6" />
          <p className="font-body text-steel/70 leading-relaxed">
            {faq.answer}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <section className="py-24 lg:py-32 bg-void">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 border border-signal/30 mb-6 font-mono text-xs text-signal tracking-widest">
            INTELLIGENCE BRIEFING / FAQ
          </div>
          <h2 className="font-header text-5xl lg:text-7xl font-bold tracking-tighter text-steel uppercase">
            OPERATIONAL INTEL
          </h2>
        </motion.div>

        <div className="space-y-px bg-signal/10">
          {faqs.map((faq, index) => (
            <FAQItem key={index} faq={faq} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
