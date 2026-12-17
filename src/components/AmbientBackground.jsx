import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

const PARTICLES = [
  { id: 1, left: '12%', top: '18%', size: 3, duration: 9, delay: 0 },
  { id: 2, left: '28%', top: '72%', size: 2, duration: 12, delay: 1.5 },
  { id: 3, left: '46%', top: '28%', size: 2.5, duration: 10, delay: 0.8 },
  { id: 4, left: '64%', top: '64%', size: 3, duration: 13, delay: 2.1 },
  { id: 5, left: '78%', top: '22%', size: 2, duration: 11, delay: 1.2 },
  { id: 6, left: '88%', top: '54%', size: 2.5, duration: 14, delay: 0.4 },
  { id: 7, left: '20%', top: '44%', size: 2, duration: 10, delay: 2.8 },
  { id: 8, left: '54%', top: '84%', size: 3, duration: 12, delay: 1.9 },
];

export default function AmbientBackground() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const orbOneY = useTransform(scrollYProgress, [0, 1], ['0%', '38%']);
  const orbTwoY = useTransform(scrollYProgress, [0, 1], ['0%', '-28%']);
  const orbThreeX = useTransform(scrollYProgress, [0, 1], ['-6%', '8%']);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle grain texture */}
      <div className="bg-grain absolute inset-0 opacity-50" />

      {/* Top-left moving deep maroon light */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: orbOneY }}
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: [1, 1.1, 1],
                opacity: [0.48, 0.65, 0.48],
              }
        }
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-44 -left-36 h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(100,21,43,0.52)_0%,rgba(59,10,24,0.28)_45%,transparent_72%)] blur-3xl"
      />

      {/* Mid-right burgundy & subtle warm wash */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: orbTwoY }}
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: [1, 1.12, 1],
                opacity: [0.34, 0.5, 0.34],
              }
        }
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute top-[36%] -right-44 h-[660px] w-[660px] rounded-full bg-[radial-gradient(circle,rgba(59,10,24,0.62)_0%,rgba(100,21,43,0.22)_50%,transparent_74%)] blur-3xl"
      />

      {/* Bottom drifting maroon aura */}
      <motion.div
        style={prefersReducedMotion ? undefined : { x: orbThreeX }}
        className="absolute -bottom-48 left-1/4 h-[520px] w-[720px] rounded-full bg-[radial-gradient(circle,rgba(100,21,43,0.32)_0%,rgba(18,9,13,0.18)_55%,transparent_72%)] blur-3xl"
      />

      {/* Subtle floating background particles */}
      {!prefersReducedMotion &&
        PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
            }}
            animate={{
              y: [-14, 14, -14],
              opacity: [0.14, 0.45, 0.14],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: p.delay,
            }}
            className="absolute rounded-full bg-[#C6A15B]/60 shadow-[0_0_8px_rgba(100,21,43,0.8)]"
          />
        ))}
    </div>
  );
}
