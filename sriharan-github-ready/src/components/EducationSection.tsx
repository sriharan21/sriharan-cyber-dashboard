import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, GraduationCap, MapPin, ShieldCheck } from 'lucide-react';
import { EDUCATION_TIMELINE } from '../data/portfolioData';
import { FadeUp, TextReveal } from './MotionPrimitives';
import { CINEMATIC_EASE } from './motionConfig';

export function EducationSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="education"
      tabIndex={-1}
      className="relative bg-[#FAF9F5] py-24 sm:py-32 border-t border-zinc-200/60"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Header */}
          <div className="lg:col-span-5">
            <FadeUp>
              <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.18em] text-[#2563EB] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                05 / Academic Journey
              </span>
            </FadeUp>
            <TextReveal
              as="h2"
              text="EDUCATION"
              className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-[#0B0B0D] sm:text-5xl"
            />
            <FadeUp delay={0.1}>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-500 sm:text-base">
                Laying the engineering and cybersecurity foundation while nurturing
                creative disciplines outside the classroom.
              </p>
            </FadeUp>
          </div>

          {/* Right Timeline Track */}
          <div className="lg:col-span-7">
            <div className="relative pl-8 sm:pl-10">
              {/* Animated vertical timeline line */}
              <motion.div
                aria-hidden="true"
                initial={prefersReduced ? { scaleY: 1 } : { scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.85, ease: CINEMATIC_EASE }}
                className="absolute top-2 bottom-2 left-2.5 w-[1px] origin-top bg-gradient-to-b from-[#2563EB] via-zinc-300 to-transparent"
              />

              {EDUCATION_TIMELINE.map((edu, idx) => (
                <motion.article
                  key={edu.id}
                  initial={prefersReduced ? false : { opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.7,
                    delay: idx * 0.12,
                    ease: CINEMATIC_EASE,
                  }}
                  className="relative rounded-[2rem] border border-zinc-200/80 bg-white p-8 shadow-[0_12px_36px_rgba(11,11,13,0.04)] sm:p-10"
                >
                  {/* Timeline Node Dot */}
                  <span
                    aria-hidden="true"
                    className="absolute top-10 -left-[2.05rem] flex h-5 w-5 items-center justify-center rounded-full border-4 border-[#FAF9F5] bg-[#2563EB] shadow-sm sm:-left-[2.55rem]"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-[#EFF6FF] px-3.5 py-1 font-mono text-[11px] font-medium tracking-wider text-[#2563EB] uppercase">
                      <GraduationCap className="h-3.5 w-3.5" />
                      {edu.status}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-500">
                      <Calendar className="h-3.5 w-3.5 text-zinc-400" />
                      {edu.year}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-[#0B0B0D] sm:text-3xl">
                    {edu.institution}
                  </h3>

                  <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-zinc-700">
                    <span className="inline-flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4 text-[#2563EB]" />
                      {edu.course}
                    </span>
                    <span className="inline-flex items-center gap-2 text-zinc-500">
                      <MapPin className="h-4 w-4 text-zinc-400" />
                      {edu.location}
                    </span>
                  </div>

                  <ul className="mt-7 space-y-3 border-t border-zinc-100 pt-6">
                    {edu.highlights.map((point, pIdx) => (
                      <li
                        key={pIdx}
                        className="flex items-start gap-3 text-sm leading-relaxed text-zinc-600"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-300" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
