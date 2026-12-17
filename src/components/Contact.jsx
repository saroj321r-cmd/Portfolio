import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Mail, Github, Linkedin, ArrowUpRight, Copy, Check, MapPin } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PERSONAL_INFO.email}`;
    }
  };

  const contactLinks = [
    {
      label: 'Email',
      value: PERSONAL_INFO.email,
      href: `mailto:${PERSONAL_INFO.email}`,
      icon: Mail,
      external: false,
    },
    {
      label: 'GitHub',
      value: 'github.com/saroj321r-cmd',
      href: PERSONAL_INFO.github,
      icon: Github,
      external: true,
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/saroj-vishwakarma',
      href: PERSONAL_INFO.linkedin,
      icon: Linkedin,
      external: true,
    },
  ];

  return (
    <section id="contact" className="relative pt-24 pb-12 md:pt-32">
      <div className="gold-divider mb-20" />
      <div className="mx-auto max-w-6xl px-6">
        <div className="rounded-3xl border border-[#C6A15B]/25 bg-gradient-to-br from-[#210711] via-[#10070A] to-[#080808] p-8 shadow-[0_24px_70px_rgba(0,0,0,0.65)] sm:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <SectionHeading
                eyebrow="06 · Contact"
                title="Let's build something meaningful together."
                subtitle="Open to collaborating on web applications, AI & RAG systems, and creative technical projects."
              />

              <div className="flex flex-wrap items-center gap-3">
                <motion.a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  className="inline-flex items-center gap-2 rounded-full border border-[#C6A15B]/60 bg-gradient-to-r from-[#3B0A18] to-[#64152B] px-6 py-3 text-sm font-semibold text-[#F3EFE8] shadow-[0_8px_30px_rgba(100,21,43,0.5)] transition-shadow hover:shadow-[0_10px_35px_rgba(198,161,91,0.28)]"
                >
                  <Mail size={16} className="text-[#DFC083]" />
                  <span>Send an Email</span>
                </motion.a>

                <motion.button
                  type="button"
                  onClick={handleCopyEmail}
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#C6A15B]/35 bg-[#080808]/65 px-5 py-3 text-sm font-medium text-[#F3EFE8] transition-colors hover:border-[#C6A15B]"
                >
                  {copied ? (
                    <>
                      <Check size={15} className="text-[#C6A15B]" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={15} className="text-[#C6A15B]" />
                      <span>Copy Email</span>
                    </>
                  )}
                </motion.button>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-6">
              {contactLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    whileHover={prefersReducedMotion ? undefined : { x: 4 }}
                    className="group flex items-center justify-between rounded-2xl border border-[#C6A15B]/20 bg-[#080808]/75 p-4 transition-colors hover:border-[#C6A15B]/55 hover:bg-[#3B0A18]/30"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C6A15B]/30 bg-[#3B0A18]/50 text-[#C6A15B]">
                        <Icon size={18} />
                      </div>
                      <div>
                        <div className="text-xs font-mono tracking-wider text-[#C6A15B] uppercase">
                          {item.label}
                        </div>
                        <div className="text-sm font-medium text-[#F3EFE8] break-all">
                          {item.value}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="shrink-0 text-[#B8B0A4] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C6A15B]"
                    />
                  </motion.a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 border-t border-[#C6A15B]/15 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-xs text-[#B8B0A4] sm:flex-row">
            <div className="flex items-center gap-2">
              <span className="font-display text-base font-semibold text-[#F3EFE8]">
                Saroj Vishwakarma
              </span>
              <span className="text-[#C6A15B]">·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin size={12} className="text-[#C6A15B]" />
                {PERSONAL_INFO.location}
              </span>
            </div>

            <div className="flex items-center gap-5">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label="Email Saroj Vishwakarma"
                className="transition-colors hover:text-[#C6A15B]"
              >
                <Mail size={16} />
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Saroj Vishwakarma on GitHub"
                className="transition-colors hover:text-[#C6A15B]"
              >
                <Github size={16} />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Saroj Vishwakarma on LinkedIn"
                className="transition-colors hover:text-[#C6A15B]"
              >
                <Linkedin size={16} />
              </a>
            </div>

            <p className="font-mono text-[11px] text-[#B8B0A4]/80">
              &copy; {new Date().getFullYear()} Saroj Vishwakarma
            </p>
          </div>
        </footer>
      </div>
    </section>
  );
}
