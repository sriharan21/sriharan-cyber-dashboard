import { motion, useReducedMotion } from 'framer-motion';
import { Camera, Clapperboard, ShieldCheck } from 'lucide-react';
import { ABOUT_COPY, ABOUT_HIGHLIGHTS } from '../data/portfolioData';
import { FadeUp, TextReveal } from './MotionPrimitives';
import { CINEMATIC_EASE } from './motionConfig';

const HIGHLIGHT_ICONS = {
  cybersecurity: ShieldCheck,
  photography: Camera,
  videography: Clapperboard,
} as const;

export function AboutSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="about"
      tabIndex={-1}
      className="relative bg-[#FAF9F5] py-24 sm:py-32 border-t border-zinc-200/60"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Section Label + Heading */}
          <div className="lg:col-span-5">
            <FadeUp>
              <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.18em] text-[#2563EB] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                01 / Introduction
              </span>
            </FadeUp>

            <TextReveal
              as="h2"
              text={ABOUT_COPY.heading}
              className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-[#0B0B0D] sm:text-5xl"
            />
          </div>

          {/* Editorial Bio Copy */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <FadeUp delay={0.1}>
              <p className="text-lg leading-[1.8] text-zinc-600 sm:text-xl">
                {ABOUT_COPY.description}
              </p>
            </FadeUp>
          </div>
        </div>

        {/* Three Interest Cards */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ABOUT_HIGHLIGHTS.map((item, idx) => {
            const Icon =
              HIGHLIGHT_ICONS[item.id as keyof typeof HIGHLIGHT_ICONS] ?? ShieldCheck;
            return (
              <motion.article
                key={item.id}
                initial={prefersReduced ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.1,
                  ease: CINEMATIC_EASE,
                }}
                whileHover={prefersReduced ? undefined : { y: -6 }}
                className="group relative flex flex-col justify-between rounded-3xl border border-zinc-200/80 bg-white p-8 shadow-[0_8px_30px_rgba(11,11,13,0.03)] transition-all duration-300 hover:border-zinc-300 hover:shadow-[0_20px_45px_rgba(11,11,13,0.07)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-zinc-200/80 bg-[#FAF9F5] text-[#0B0B0D] transition-colors duration-300 group-hover:border-[#2563EB]/30 group-hover:bg-[#EFF6FF] group-hover:text-[#2563EB]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[11px] tracking-wider text-zinc-400">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="mt-8 font-display text-xl font-semibold tracking-tight text-[#0B0B0D]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-500">
                    {item.description}
                  </p>
                </div>

                <div className="mt-8 h-[1px] w-full bg-zinc-100 overflow-hidden">
                  <div className="h-full w-0 bg-gradient-to-r from-[#0B0B0D] to-[#2563EB] transition-all duration-500 group-hover:w-full" />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
