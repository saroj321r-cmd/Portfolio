import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { Github, ExternalLink, CheckCircle2 } from 'lucide-react';
import SectionHeading from './SectionHeading';
import ProjectPreview from './ProjectPreview';
import { PROJECTS } from '../data/portfolioData';

function TiltProjectCard({ project, index }) {
  const prefersReducedMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [5, -5]), {
    stiffness: 260,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-5, 5]), {
    stiffness: 260,
    damping: 22,
  });

  const handleMouseMove = (e) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.6,
        delay: prefersReducedMotion ? 0 : (index % 3) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={prefersReducedMotion ? undefined : { y: -8 }}
      style={
        prefersReducedMotion
          ? undefined
          : { rotateX, rotateY, transformPerspective: 1100 }
      }
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#64152B]/45 bg-gradient-to-b from-[#12090D] to-[#080808] transition-all duration-300 hover:border-[#C6A15B]/55 hover:shadow-[0_24px_60px_rgba(100,21,43,0.55),0_0_24px_rgba(198,161,91,0.1)]"
    >
      {/* Preview */}
      <ProjectPreview project={project} />

      {/* Body */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] tracking-widest text-[#C6A15B] uppercase">
              {project.category}
            </span>
            {project.liveUrl && (
              <span className="rounded-full border border-[#C6A15B]/35 bg-[#3B0A18]/70 px-2.5 py-0.5 text-[10px] font-medium text-[#DFC083]">
                Live Demo
              </span>
            )}
          </div>

          <h3 className="font-display text-2xl font-semibold text-[#F3EFE8] transition-colors group-hover:text-[#DFC083]">
            {project.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-[#B8B0A4]">
            {project.summary}
          </p>

          <ul className="mt-4 space-y-1.5">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-xs leading-snug text-[#B8B0A4]/90"
              >
                <CheckCircle2
                  size={13}
                  className="mt-0.5 shrink-0 text-[#C6A15B]/80"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech badges & links */}
        <div className="mt-6 border-t border-[#64152B]/40 pt-4">
          <div className="mb-4 flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-md border border-[#64152B]/50 bg-[#3B0A18]/35 px-2 py-0.5 font-mono text-[11px] text-[#F3EFE8]/90"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#64152B]/65 bg-[#12090D] px-3.5 py-2 text-xs font-medium text-[#F3EFE8] transition-colors hover:border-[#C6A15B]/70 hover:bg-[#3B0A18]/65"
            >
              <Github size={14} className="text-[#C6A15B]" />
              <span>Source Code</span>
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#C6A15B]/55 bg-gradient-to-r from-[#3B0A18] to-[#64152B] px-3.5 py-2 text-xs font-medium text-[#F3EFE8] transition-all hover:shadow-[0_0_20px_rgba(198,161,91,0.28)]"
              >
                <ExternalLink size={14} className="text-[#DFC083]" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="gold-divider mb-20" />
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="03 · Featured Projects"
          title="Selected builds across web & AI."
          subtitle="Each project reflects hands-on engineering—spanning full-stack SaaS, MVC systems, and Retrieval-Augmented Generation pipelines."
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => (
            <TiltProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
