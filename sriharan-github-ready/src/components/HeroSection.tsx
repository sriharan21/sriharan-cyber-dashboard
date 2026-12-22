import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Camera, Shield } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolioData';
import { MagneticButton, TextReveal } from './MotionPrimitives';
import { CINEMATIC_EASE } from './motionConfig';

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 72]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, prefersReduced ? 1 : 0.96]);
  const floatBadgeY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : -40]);

  return (
    <section
      id="home"
      ref={heroRef}
      tabIndex={-1}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-gradient-to-b from-white via-[#FAF9F5]/75 to-white pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      {/* Subtle moving ambient background gradients */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={
            prefersReduced
              ? undefined
              : {
                  x: [0, 36, -24, 0],
                  y: [0, -28, 18, 0],
                  scale: [1, 1.07, 0.96, 1],
                }
          }
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-32 -right-24 h-[34rem] w-[34rem] rounded-full bg-gradient-to-br from-[#2563EB]/[0.07] via-zinc-200/40 to-transparent blur-3xl"
        />
        <motion.div
          animate={
            prefersReduced
              ? undefined
              : {
                  x: [0, -32, 22, 0],
                  y: [0, 26, -18, 0],
                  scale: [1, 0.95, 1.06, 1],
                }
          }
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-36 -left-24 h-[30rem] w-[30rem] rounded-full bg-gradient-to-tr from-[#F2F0E8] via-zinc-200/50 to-[#2563EB]/[0.05] blur-3xl"
        />
        <div className="bg-editorial-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.95, ease: CINEMATIC_EASE }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-zinc-200/90 bg-white/85 px-4 py-1.5 shadow-xs backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2563EB] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2563EB]" />
              </span>
              <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-zinc-600 uppercase">
                KPRIET · Coimbatore · B.E. Cybersecurity
              </span>
            </motion.div>

            <TextReveal
              as="h1"
              text={PROFILE_INFO.heroHeading}
              inView={false}
              delay={1.0}
              className="font-display text-4xl font-extrabold tracking-[-0.035em] text-[#0B0B0D] sm:text-6xl lg:text-[4.4rem] lg:leading-[1.02]"
            />

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.25, ease: CINEMATIC_EASE }}
              className="mt-5 font-display text-lg font-medium tracking-tight text-zinc-800 sm:text-xl"
            >
              {PROFILE_INFO.subtitle}
            </motion.p>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.38, ease: CINEMATIC_EASE }}
              className="mt-4 max-w-xl text-base leading-relaxed text-zinc-500 sm:text-lg"
            >
              {PROFILE_INFO.description}
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.5, ease: CINEMATIC_EASE }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                href="#about"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#0B0B0D] px-7 py-3.5 text-sm font-medium text-white shadow-[0_10px_28px_rgba(11,11,13,0.16)] transition-all duration-300 hover:bg-[#2563EB] hover:shadow-[0_12px_32px_rgba(37,99,235,0.28)]"
              >
                <span>Explore My World</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full border border-zinc-300/90 bg-white/90 px-7 py-3.5 text-sm font-medium text-[#0B0B0D] shadow-xs backdrop-blur-sm transition-all duration-300 hover:border-[#0B0B0D] hover:bg-[#FAF9F5]"
              >
                <span>Get In Touch</span>
                <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0B0B0D]" />
              </MagneticButton>
            </motion.div>

            {/* Minimalist quick metrics row */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.65, ease: CINEMATIC_EASE }}
              className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-zinc-200/80 pt-6 text-xs text-zinc-500"
            >
              <div className="flex items-center gap-2">
                <Shield className="h-3.5 w-3.5 text-[#2563EB]" />
                <span>First-Year Cybersecurity</span>
              </div>
              <div className="flex items-center gap-2">
                <Camera className="h-3.5 w-3.5 text-zinc-700" />
                <span>Visual Storytelling</span>
              </div>
              <div className="font-mono text-[11px] text-zinc-400">
                11.0168° N, 76.9558° E
              </div>
            </motion.div>
          </div>

          {/* Profile Photograph Column */}
          <div className="lg:col-span-5">
            <motion.div
              style={{ y: portraitY, scale: portraitScale }}
              initial={prefersReduced ? false : { opacity: 0, y: 36, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.95, delay: 1.05, ease: CINEMATIC_EASE }}
              className="relative mx-auto max-w-md lg:ml-auto"
            >
              {/* Soft silver ambient halo */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[2.2rem] bg-gradient-to-tr from-[#2563EB]/10 via-zinc-200/40 to-[#FAF9F5] blur-2xl"
              />

              <div className="relative overflow-hidden rounded-[2rem] border border-zinc-200/80 bg-[#FAF9F5] p-3 shadow-[0_24px_60px_rgba(11,11,13,0.09)]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-zinc-100">
                  <img
                    src={PROFILE_INFO.profileImageUrl}
                    alt={PROFILE_INFO.profileImageAlt}
                    width={800}
                    height={1000}
                    fetchPriority="high"
                    className="h-full w-full object-cover object-top grayscale-[18%] transition-all duration-700 hover:scale-[1.03] hover:grayscale-0"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/35 via-transparent to-transparent" />

                  {/* Bottom overlay caption inside frame */}
                  <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-white/25 bg-white/85 px-4 py-3 backdrop-blur-md">
                    <div>
                      <p className="font-display text-xs font-semibold tracking-tight text-[#0B0B0D]">
                        Sriharan
                      </p>
                      <p className="text-[11px] text-zinc-500">
                        Portrait Placeholder · Replaceable
                      </p>
                    </div>
                    <span className="rounded-full bg-[#0B0B0D] px-2.5 py-1 font-mono text-[10px] font-medium text-white">
                      2026
                    </span>
                  </div>
                </div>
              </div>

              {/* Subtle floating glass badge */}
              <motion.div
                style={{ y: floatBadgeY }}
                animate={prefersReduced ? undefined : { y: [0, -7, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-5 -left-4 hidden sm:flex items-center gap-3 rounded-2xl border border-zinc-200/90 bg-white/92 px-4 py-3 shadow-[0_14px_34px_rgba(11,11,13,0.08)] backdrop-blur-md"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                  <Camera className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#0B0B0D]">Lens &amp; Logic</p>
                  <p className="text-[11px] text-zinc-500">Security · Frames · Stories</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll down to About section"
        initial={prefersReduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.7 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-zinc-400 transition-colors hover:text-[#0B0B0D] sm:flex"
      >
        <span className="font-mono text-[10px] tracking-[0.22em] uppercase">Scroll</span>
        <span className="relative h-8 w-[1px] overflow-hidden bg-zinc-200">
          <motion.span
            animate={prefersReduced ? undefined : { y: ['-100%', '100%'] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-x-0 top-0 h-1/2 bg-[#2563EB]"
          />
        </span>
      </motion.a>
    </section>
  );
}
