import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';

import { CINEMATIC_EASE } from './motionConfig';

/**
 * Brief, refined page-load cinematic curtain.
 * Auto-dismisses cleanly and skips immediately if the user prefers reduced motion.
 */
export function IntroOverlay() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (prefersReduced) return;
    const timer = window.setTimeout(() => setVisible(false), 950);
    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  const showOverlay = visible && !prefersReduced;

  return (
    <AnimatePresence>
      {showOverlay && (
        <motion.div
          aria-hidden="true"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.72, ease: CINEMATIC_EASE },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FAF9F5] pointer-events-none"
        >
          <div className="overflow-hidden px-4">
            <motion.div
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.55, ease: CINEMATIC_EASE }}
              className="flex items-center gap-3 font-display text-2xl sm:text-3xl font-bold tracking-[0.22em] text-[#0B0B0D]"
            >
              <span>SRIHARAN</span>
              <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
            </motion.div>
          </div>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.65, delay: 0.15, ease: CINEMATIC_EASE }}
            className="mt-4 h-[1px] w-36 origin-left bg-gradient-to-r from-[#0B0B0D]/20 via-[#2563EB] to-[#0B0B0D]/20"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Desktop-only smooth spring cursor follower.
 * Uses MotionValues directly so pointer updates never trigger React re-renders.
 */
export function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [cursorVariant, setCursorVariant] = useState<'default' | 'pointer' | 'view'>('default');
  const [isVisible, setIsVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { stiffness: 380, damping: 32, mass: 0.5 };
  const ringX = useSpring(mouseX, springConfig);
  const ringY = useSpring(mouseY, springConfig);

  useEffect(() => {
    if (prefersReduced) return;
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)');
    const updateEnabled = () => setEnabled(finePointer.matches);
    updateEnabled();
    finePointer.addEventListener('change', updateEnabled);
    return () => finePointer.removeEventListener('change', updateEnabled);
  }, [prefersReduced]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('[data-cursor="view"]')) {
        setCursorVariant('view');
      } else if (target.closest('a, button, [role="button"], input, textarea, select')) {
        setCursorVariant('pointer');
      } else {
        setCursorVariant('default');
      }
    };

    const handleLeave = () => setIsVisible(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, isVisible, mouseX, mouseY]);

  if (!enabled || prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
    >
      {/* Subtle outer ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: isVisible ? 1 : 0,
          width: cursorVariant === 'view' ? 68 : cursorVariant === 'pointer' ? 42 : 28,
          height: cursorVariant === 'view' ? 68 : cursorVariant === 'pointer' ? 42 : 28,
          backgroundColor:
            cursorVariant === 'view'
              ? 'rgba(11, 11, 13, 0.88)'
              : cursorVariant === 'pointer'
                ? 'rgba(37, 99, 235, 0.08)'
                : 'rgba(11, 11, 13, 0)',
          borderColor:
            cursorVariant === 'view'
              ? 'rgba(255, 255, 255, 0.25)'
              : cursorVariant === 'pointer'
                ? 'rgba(37, 99, 235, 0.45)'
                : 'rgba(11, 11, 13, 0.24)',
        }}
        transition={{ duration: 0.2, ease: CINEMATIC_EASE }}
        className="flex items-center justify-center rounded-full border backdrop-blur-[1px]"
      >
        {cursorVariant === 'view' && (
          <span className="font-mono text-[10px] font-medium tracking-[0.18em] text-white">
            VIEW
          </span>
        )}
      </motion.div>

      {/* Center micro dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: isVisible && cursorVariant !== 'view' ? 1 : 0,
          scale: cursorVariant === 'pointer' ? 0.6 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="absolute top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#2563EB]"
      />
    </div>
  );
}

interface MagneticProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
  href?: string;
  onClick?: () => void;
  ariaLabel?: string;
  type?: 'button' | 'submit' | 'reset';
}

/**
 * Magnetic button/anchor that gently attracts toward the pointer on desktop hover.
 */
export function MagneticButton({
  children,
  className = '',
  strength = 0.28,
  href,
  onClick,
  ariaLabel,
  type = 'button',
}: MagneticProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * strength);
    y.set(offsetY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      {href ? (
        <a href={href} onClick={onClick} aria-label={ariaLabel} className={className}>
          {children}
        </a>
      ) : (
        <button type={type} onClick={onClick} aria-label={ariaLabel} className={className}>
          {children}
        </button>
      )}
    </motion.div>
  );
}

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  inView?: boolean;
}

/**
 * Word-by-word masked vertical slide reveal for cinematic editorial typography.
 */
export function TextReveal({
  text,
  className = '',
  delay = 0,
  as: Tag = 'h2',
  inView = true,
}: TextRevealProps) {
  const prefersReduced = useReducedMotion();
  const words = text.split(' ');

  if (prefersReduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={className}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0">
          <motion.span
            className="inline-block"
            initial={{ y: '105%', opacity: 0 }}
            {...(inView
              ? {
                  whileInView: { y: '0%', opacity: 1 },
                  viewport: { once: true, amount: 0.3 },
                }
              : {
                  animate: { y: '0%', opacity: 1 },
                })}
            transition={{
              duration: 0.65,
              delay: delay + idx * 0.055,
              ease: CINEMATIC_EASE,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

interface SectionRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function FadeUp({ children, className = '', delay = 0 }: SectionRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.7, delay, ease: CINEMATIC_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
