import { motion, useReducedMotion } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, subtitle, align = 'left' }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 md:mb-16 ${align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}`}
    >
      <div
        className={`mb-3 inline-flex items-center gap-2.5 text-xs font-mono tracking-[0.22em] text-[#C6A15B] uppercase ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className="h-[1px] w-6 bg-[#C6A15B]/70" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl leading-tight font-semibold tracking-tight text-[#F3EFE8] sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-sm leading-relaxed text-[#B8B0A4] sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
