import { motion, useReducedMotion } from 'framer-motion';
import { Code2, BrainCircuit, Lightbulb, Compass } from 'lucide-react';
import SectionHeading from './SectionHeading';

const PILLARS = [
  {
    icon: Code2,
    title: 'Full-Stack Web Craft',
    description:
      'Building clean, structured applications—from React & Tailwind interfaces to Node.js, Express, MongoDB, and PostgreSQL backends.',
  },
  {
    icon: BrainCircuit,
    title: 'Applied AI & RAG Systems',
    description:
      'Engineering Retrieval-Augmented Generation pipelines with embeddings, ChromaDB vector stores, and cross-encoder reranking.',
  },
  {
    icon: Lightbulb,
    title: 'Creative Problem-Solving',
    description:
      'Breaking down ambiguous ideas into practical architectures, iterating thoughtfully, and shipping solutions that feel intuitive.',
  },
  {
    icon: Compass,
    title: 'Continuous Learning',
    description:
      'Driven by curiosity—exploring new frameworks, refining engineering fundamentals, and turning every project into deeper mastery.',
  },
];

export default function About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="gold-divider mb-20" />
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial narrative */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="01 · About Me"
              title="Turning curiosity into purposeful software."
            />
            <motion.div
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5 text-sm leading-relaxed text-[#B8B0A4] sm:text-base"
            >
              <p>
                Based in <span className="font-medium text-[#F3EFE8]">Delhi NCR, India</span>, I am a
                developer and AI enthusiast who enjoys bridging thoughtful user interfaces with
                intelligent, reliable backends.
              </p>
              <p>
                Whether I am designing a multi-platform creator workspace, architecting an MVC
                logistics platform, or building PDF-grounded RAG pipelines, I focus on clarity,
                real-world utility, and learning deeply from every system I build.
              </p>
              <div className="pt-2">
                <div className="inline-flex items-center gap-3 rounded-2xl border border-[#C6A15B]/25 bg-[#3B0A18]/30 px-5 py-3.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#C6A15B] shadow-[0_0_12px_#C6A15B]" />
                  <span className="text-xs font-medium tracking-wide text-[#F3EFE8]">
                    Focused on Full-Stack Engineering &amp; Applied AI
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* 2x2 Pillar grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: prefersReducedMotion ? 0 : index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  className="group rounded-2xl border border-[#C6A15B]/20 bg-gradient-to-br from-[#16080D] to-[#0B0809] p-6 transition-all duration-300 hover:border-[#C6A15B]/50 hover:shadow-[0_14px_40px_rgba(100,21,43,0.35)]"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[#C6A15B]/30 bg-[#3B0A18]/50 text-[#C6A15B] transition-transform duration-300 group-hover:scale-105">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#F3EFE8]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#B8B0A4]">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
