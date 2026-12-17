import { motion, useReducedMotion } from 'framer-motion';
import { Trophy, Award, ShieldCheck, Edit3 } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { ACHIEVEMENTS } from '../data/portfolioData';

export default function Achievements() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="achievements" className="relative py-24 md:py-32">
      <div className="gold-divider mb-20" />
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="04 · Achievements & Certifications"
          title="Milestones & verified credentials."
          subtitle="Recognition earned through collaborative problem-solving and continuous technical upskilling."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = item.verified ? Trophy : Award;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: prefersReducedMotion ? 0 : idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="relative overflow-hidden rounded-2xl border border-[#C6A15B]/25 bg-gradient-to-br from-[#19080F] via-[#10070A] to-[#080808] p-7 transition-all duration-300 hover:border-[#C6A15B]/55 hover:shadow-[0_16px_45px_rgba(100,21,43,0.4)]"
              >
                <div className="mb-5 flex items-center justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#C6A15B]/35 bg-[#3B0A18]/55 text-[#C6A15B]">
                    <Icon size={22} />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C6A15B]/30 bg-[#3B0A18]/40 px-3 py-1 font-mono text-[11px] text-[#DFC083]">
                    {item.verified ? (
                      <>
                        <ShieldCheck size={13} className="text-[#C6A15B]" />
                        <span>{item.badge}</span>
                      </>
                    ) : (
                      <>
                        <Edit3 size={12} className="text-[#C6A15B]" />
                        <span>{item.badge}</span>
                      </>
                    )}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-semibold text-[#F3EFE8]">
                  {item.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#C6A15B]/85">{item.issuer}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#B8B0A4]">
                  {item.description}
                </p>

                {item.editableNote && (
                  <p className="mt-4 inline-block rounded-lg border border-dashed border-[#C6A15B]/35 bg-[#080808]/60 px-3 py-1.5 font-mono text-[11px] text-[#B8B0A4]">
                    Note: {item.editableNote}
                  </p>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
