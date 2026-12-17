import { motion, useReducedMotion } from 'framer-motion';
import {
  Code2,
  Layout,
  Server,
  Database,
  BrainCircuit,
  Wrench,
  Terminal,
  FileCode2,
  Cpu,
  Globe,
  Layers,
  GitBranch,
  Github,
  Send,
  Triangle,
  Cloud,
  Package,
  BookOpen,
  Sparkles,
  Search,
  FileText,
  Network,
  Braces,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const CATEGORY_ICONS = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  databases: Database,
  'ai-ml': BrainCircuit,
  tools: Wrench,
};

const SKILL_ICONS = {
  C: Terminal,
  'C++': Cpu,
  Python: FileCode2,
  JavaScript: Braces,
  HTML5: Globe,
  CSS3: Layout,
  'React.js': Layers,
  Redux: Network,
  'Node.js': Server,
  'Express.js': Terminal,
  'REST APIs': Globe,
  MongoDB: Database,
  PostgreSQL: Database,
  ChromaDB: Database,
  'Retrieval-Augmented Generation (RAG)': BrainCircuit,
  'Large Language Models (LLMs)': Sparkles,
  Embeddings: Network,
  'Vector Databases': Database,
  LangChain: Layers,
  'Semantic Search': Search,
  'Document Processing': FileText,
  Git: GitBranch,
  GitHub: Github,
  'VS Code': Code2,
  Postman: Send,
  Vercel: Triangle,
  Render: Cloud,
  npm: Package,
  'Jupyter Notebook': BookOpen,
};

export default function Skills() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="gold-divider mb-20" />
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="02 · Skills & Technologies"
          title="A practical stack forged through real projects."
          subtitle="Technologies, AI pipelines, and developer tools I use across full-stack applications and RAG systems."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const CategoryIcon = CATEGORY_ICONS[category.id] || Code2;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: prefersReducedMotion ? 0 : idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="group relative flex flex-col justify-between rounded-2xl border border-[#64152B]/45 bg-gradient-to-b from-[#12090D] to-[#080808] p-6 transition-all duration-300 hover:border-[#C6A15B]/50 hover:shadow-[0_18px_45px_rgba(100,21,43,0.45)]"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C6A15B]/30 bg-[#3B0A18]/60 text-[#C6A15B] transition-transform duration-300 group-hover:scale-105">
                        <CategoryIcon size={18} />
                      </div>
                      <h3 className="font-display text-2xl font-semibold text-[#F3EFE8]">
                        {category.title}
                      </h3>
                    </div>
                    <span className="font-mono text-xs text-[#C6A15B]/75">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mb-5 text-xs text-[#B8B0A4]">{category.subtitle}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => {
                    const SkillIcon = SKILL_ICONS[skill] || Code2;
                    return (
                      <motion.span
                        key={skill}
                        whileHover={prefersReducedMotion ? undefined : { scale: 1.04, y: -1 }}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#64152B]/55 bg-[#3B0A18]/40 px-3 py-1.5 text-xs font-medium text-[#F3EFE8] transition-colors hover:border-[#C6A15B]/70 hover:bg-[#64152B]/65 hover:text-[#DFC083]"
                      >
                        <SkillIcon size={13} className="shrink-0 text-[#C6A15B]" />
                        <span>{skill}</span>
                      </motion.span>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
