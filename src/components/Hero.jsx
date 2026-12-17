import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Sparkles, MapPin, ChevronDown } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();

  const bgTextY = useTransform(scrollY, [0, 600], [0, 70]);
  const portraitY = useTransform(scrollY, [0, 600], [0, -28]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.12,
        delayChildren: 0.25,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 md:pt-32 md:pb-24"
    >
      {/* Dramatic Maroon Spotlight Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_34%_46%,rgba(100,21,43,0.42)_0%,rgba(59,10,24,0.22)_45%,transparent_75%)]"
      />

      {/* Giant Layered Background Typography Behind Portrait */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { y: bgTextY }}
        initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-x-0 top-1/2 z-0 -translate-y-1/2 select-none px-4 text-center lg:text-left"
      >
        <div className="mx-auto max-w-7xl">
          <div className="font-display text-[clamp(3.6rem,11.5vw,9.8rem)] leading-[0.86] font-bold tracking-[0.04em] text-[#F3EFE8]/[0.06] uppercase">
            SAROJ
          </div>
          <div className="font-display text-[clamp(3.1rem,10.5vw,9rem)] leading-[0.86] font-bold tracking-[0.03em] text-[#64152B]/[0.28] uppercase">
            VISHWAKARMA
          </div>
        </div>
      </motion.div>

      {/* Main Foreground Editorial Composition */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-12">
        {/* Left/Foreground: Prominent Portrait Overlapping Background Typography */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: portraitY }}
          initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="flex justify-center lg:col-span-5 lg:justify-start"
        >
          <div className="relative">
            {/* Deep maroon ambient halo behind portrait */}
            <div
              aria-hidden="true"
              className="absolute -inset-8 rounded-[2.75rem] bg-[radial-gradient(circle_at_50%_40%,rgba(100,21,43,0.78),rgba(59,10,24,0.45)_55%,transparent_76%)] blur-2xl"
            />

            {/* Subtle architectural frame accent */}
            <motion.div
              aria-hidden="true"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { y: [-5, 5, -5], rotate: [0, 2, 0] }
              }
              transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-4 -left-4 h-24 w-24 rounded-2xl border border-[#C6A15B]/30 bg-[#3B0A18]/25 backdrop-blur-sm"
            />
            <motion.div
              aria-hidden="true"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { y: [5, -5, 5], rotate: [0, -2, 0] }
              }
              transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -right-4 -bottom-4 h-20 w-20 rounded-full border border-[#64152B]/60 bg-[#12090D]/80 backdrop-blur-sm"
            />

            {/* Floating foreground portrait container */}
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [-7, 7, -7] }}
              transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
              className="relative overflow-hidden rounded-[2rem] border border-[#C6A15B]/40 bg-[#12090D] p-2.5 shadow-[0_28px_80px_rgba(0,0,0,0.92),0_0_55px_rgba(100,21,43,0.55)]"
            >
              <div className="relative h-[340px] w-[275px] overflow-hidden rounded-[1.5rem] border border-[#64152B]/50 sm:h-[410px] sm:w-[330px]">
                <img
                  src={PERSONAL_INFO.profileImage}
                  alt="Saroj Vishwakarma"
                  className="h-full w-full object-cover object-top"
                />
                {/* Bottom editorial gradient fade */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#080808]/90 via-[#12090D]/35 to-transparent" />
                <div className="pointer-events-none absolute right-4 bottom-3.5 left-4 flex items-center justify-between font-mono text-[11px] tracking-widest text-[#F3EFE8]/90">
                  <span>DELHI NCR</span>
                  <span className="text-[#C6A15B]">PORTFOLIO</span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Right: Introduction Beside Portrait */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start lg:col-span-7"
        >
          <motion.div
            variants={itemVariants}
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#64152B]/80 bg-[#12090D]/90 px-4 py-1.5 text-xs font-medium tracking-[0.16em] text-[#F3EFE8] uppercase shadow-[0_0_24px_rgba(59,10,24,0.6)] backdrop-blur-md"
          >
            <Sparkles size={13} className="text-[#C6A15B]" />
            <span>{PERSONAL_INFO.role}</span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="font-display text-4xl leading-[1.04] font-semibold tracking-tight text-[#F3EFE8] sm:text-5xl lg:text-6xl"
          >
            Saroj{' '}
            <span className="bg-gradient-to-r from-[#F3EFE8] via-[#DFC083] to-[#C6A15B] bg-clip-text text-transparent italic">
              Vishwakarma
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-5 max-w-xl text-base leading-relaxed text-[#B8B0A4] sm:text-lg"
          >
            {PERSONAL_INFO.intro}
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-5 flex items-center gap-2 font-mono text-xs tracking-widest text-[#C6A15B]/90 uppercase"
          >
            <MapPin size={14} className="text-[#C6A15B]" />
            <span>{PERSONAL_INFO.location}</span>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <motion.button
              type="button"
              onClick={() => scrollTo('projects')}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              className="group relative inline-flex cursor-pointer items-center gap-2.5 overflow-hidden rounded-full border border-[#C6A15B]/55 bg-gradient-to-r from-[#3B0A18] via-[#64152B] to-[#3B0A18] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#F3EFE8] shadow-[0_12px_38px_rgba(100,21,43,0.65)] transition-shadow hover:shadow-[0_14px_42px_rgba(100,21,43,0.85),0_0_20px_rgba(198,161,91,0.22)]"
            >
              <span>Explore My Work</span>
              <ArrowDownRight
                size={17}
                className="text-[#C6A15B] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </motion.button>

            <motion.button
              type="button"
              onClick={() => scrollTo('contact')}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#64152B]/70 bg-[#12090D]/80 px-7 py-3.5 text-sm font-medium tracking-wide text-[#F3EFE8] backdrop-blur-md transition-colors hover:border-[#C6A15B]/70 hover:bg-[#3B0A18]/50"
            >
              <span>Let&apos;s Connect</span>
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        type="button"
        aria-label="Scroll to About section"
        onClick={() => scrollTo('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.15, duration: 0.6 }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 cursor-pointer flex-col items-center gap-1.5 font-mono text-[11px] tracking-[0.22em] text-[#B8B0A4] uppercase transition-colors hover:text-[#C6A15B] md:flex"
      >
        <span>Scroll</span>
        <motion.div
          animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={16} className="text-[#C6A15B]" />
        </motion.div>
      </motion.button>
    </section>
  );
}
