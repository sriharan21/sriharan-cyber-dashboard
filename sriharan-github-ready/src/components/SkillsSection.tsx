import { motion, useReducedMotion } from 'framer-motion';
import {
  Camera,
  Film,
  Network,
  ShieldCheck,
  Terminal,
  TerminalSquare,
} from 'lucide-react';
import { SKILLS_LIST } from '../data/portfolioData';
import { FadeUp, TextReveal } from './MotionPrimitives';
import { CINEMATIC_EASE } from './motionConfig';

const SKILL_ICONS = {
  python: TerminalSquare,
  cybersecurity: ShieldCheck,
  networking: Network,
  linux: Terminal,
  'photography-skill': Camera,
  'video-editing': Film,
} as const;

export function SkillsSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="skills"
      tabIndex={-1}
      className="relative bg-[#FAF9F5] py-24 sm:py-32 border-t border-zinc-200/60"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <FadeUp>
              <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.18em] text-[#2563EB] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                03 / Capabilities
              </span>
            </FadeUp>
            <TextReveal
              as="h2"
              text="MY SKILLS"
              className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-[#0B0B0D] sm:text-5xl"
            />
          </div>

          <FadeUp delay={0.1}>
            <p className="max-w-md text-sm leading-relaxed text-zinc-500 sm:text-base">
              Foundational technical systems and creative production tools I actively
              practice and build with.
            </p>
          </FadeUp>
        </div>

        {/* Minimal Skill Cards — animated kinetic indicators without invented percentages */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS_LIST.map((skill, idx) => {
            const Icon =
              SKILL_ICONS[skill.id as keyof typeof SKILL_ICONS] ?? ShieldCheck;
            return (
              <motion.article
                key={skill.id}
                initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: CINEMATIC_EASE,
                }}
                whileHover={prefersReduced ? undefined : { y: -4 }}
                className="group relative flex flex-col justify-between rounded-3xl border border-zinc-200/80 bg-white p-7 shadow-[0_6px_24px_rgba(11,11,13,0.03)] transition-all duration-300 hover:border-zinc-300 hover:shadow-[0_18px_40px_rgba(11,11,13,0.07)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FAF9F5] border border-zinc-200/70 text-[#0B0B0D] transition-colors duration-300 group-hover:bg-[#EFF6FF] group-hover:text-[#2563EB] group-hover:border-[#2563EB]/25">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full border border-zinc-200/80 bg-[#FAF9F5] px-3 py-1 font-mono text-[10px] font-medium tracking-wider text-zinc-600 uppercase">
                      {skill.focusLabel}
                    </span>
                  </div>

                  <p className="mt-6 font-mono text-[11px] tracking-wider text-zinc-400 uppercase">
                    {skill.domain}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-semibold tracking-tight text-[#0B0B0D]">
                    {skill.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                    {skill.summary}
                  </p>
                </div>

                {/* Subtle Animated Kinetic Indicator (no fabricated percentages) */}
                <div className="mt-7 pt-4 border-t border-zinc-100">
                  <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-zinc-100">
                    <motion.div
                      initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{
                        duration: 0.9,
                        delay: 0.15 + idx * 0.08,
                        ease: CINEMATIC_EASE,
                      }}
                      className="relative h-full w-full origin-left overflow-hidden rounded-full bg-gradient-to-r from-[#0B0B0D]/80 via-[#2563EB]/75 to-zinc-300"
                    >
                      <span
                        aria-hidden="true"
                        className="animate-kinetic-sweep absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/75 to-transparent"
                      />
                    </motion.div>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between text-[11px] text-zinc-400">
                    <span className="font-mono">Ongoing Focus</span>
                    <div className="flex items-center gap-1" aria-hidden="true">
                      {Array.from({ length: 5 }).map((_, dotIdx) => (
                        <span
                          key={dotIdx}
                          className={`h-1 w-3 rounded-full transition-colors duration-300 ${
                            dotIdx < skill.segments
                              ? 'bg-[#0B0B0D]/75 group-hover:bg-[#2563EB]'
                              : 'bg-zinc-200'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
