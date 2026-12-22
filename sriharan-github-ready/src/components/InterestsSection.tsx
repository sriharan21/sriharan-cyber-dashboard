import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { INTEREST_CARDS } from '../data/portfolioData';
import { FadeUp, TextReveal } from './MotionPrimitives';
import { CINEMATIC_EASE } from './motionConfig';

export function InterestsSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="interests" tabIndex={-1} className="relative bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <FadeUp>
              <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.18em] text-[#2563EB] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                02 / Creative &amp; Technical Focus
              </span>
            </FadeUp>
            <TextReveal
              as="h2"
              text="MY INTERESTS"
              className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-[#0B0B0D] sm:text-5xl"
            />
          </div>

          <FadeUp delay={0.1}>
            <p className="max-w-md text-sm leading-relaxed text-zinc-500 sm:text-base">
              Three disciplines that shape how I observe the world, engineer solutions,
              and compose visual stories.
            </p>
          </FadeUp>
        </div>

        {/* Three Large Visual Interest Cards */}
        <div className="mt-14 grid grid-cols-1 gap-7 lg:grid-cols-3">
          {INTEREST_CARDS.map((card, idx) => (
            <motion.article
              key={card.id}
              initial={prefersReduced ? false : { opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: 0.75,
                delay: idx * 0.12,
                ease: CINEMATIC_EASE,
              }}
              className="group relative flex flex-col overflow-hidden rounded-[2rem] border border-zinc-200/80 bg-[#FAF9F5] shadow-[0_12px_36px_rgba(11,11,13,0.04)] transition-all duration-500 hover:border-zinc-300 hover:shadow-[0_24px_56px_rgba(11,11,13,0.1)]"
            >
              {/* Large Visual Container */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-200">
                <img
                  src={card.imageUrl}
                  alt={card.imageAlt}
                  loading="lazy"
                  width={1200}
                  height={900}
                  className="h-full w-full object-cover grayscale-[22%] transition-all duration-700 ease-out group-hover:scale-108 group-hover:grayscale-0"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/55 via-[#0B0B0D]/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-90" />

                {/* Top Floating Meta */}
                <div className="absolute inset-x-5 top-5 flex items-center justify-between">
                  <span className="rounded-full border border-white/25 bg-white/85 px-3 py-1 font-mono text-[10px] font-medium tracking-wider text-[#0B0B0D] uppercase backdrop-blur-md">
                    {card.tag}
                  </span>
                  <span className="font-mono text-xs font-medium text-white/90">
                    {card.number}
                  </span>
                </div>

                {/* Title Over Bottom Image Edge */}
                <div className="absolute inset-x-6 bottom-5 flex items-end justify-between">
                  <div>
                    <p className="text-xs font-medium text-white/80">{card.subtitle}</p>
                    <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-white">
                      {card.title}
                    </h3>
                  </div>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-md transition-transform duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-[#0B0B0D]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>

              {/* Clean Description Body */}
              <div className="flex flex-1 flex-col justify-between p-7">
                <p className="text-sm leading-relaxed text-zinc-600">{card.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
