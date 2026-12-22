import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE_INFO, SOCIAL_LINKS } from '../data/portfolioData';
import { FadeUp, MagneticButton, TextReveal } from './MotionPrimitives';
import { CINEMATIC_EASE } from './motionConfig';

function InstagramIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function GithubIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const SOCIAL_ICONS = {
  instagram: InstagramIcon,
  github: GithubIcon,
  linkedin: LinkedinIcon,
  email: Mail,
} as const;

export function ContactSection() {
  const prefersReduced = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [formNotice, setFormNotice] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setFormNotice(`Email address: ${PROFILE_INFO.email}`);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${senderName.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Hi Sriharan,\n\n${message.trim()}\n\nBest,\n${senderName.trim()}\n${senderEmail.trim()}`
    );
    window.location.href = `mailto:${PROFILE_INFO.email}?subject=${subject}&body=${body}`;
    setFormNotice('Opening your default mail client with your drafted message.');
  };

  return (
    <section
      id="contact"
      tabIndex={-1}
      className="relative overflow-hidden bg-white py-24 sm:py-32 border-t border-zinc-200/60"
    >
      {/* Subtle bottom radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-gradient-to-t from-[#2563EB]/[0.07] via-zinc-200/30 to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Heading & Social Cards */}
          <div className="lg:col-span-7">
            <FadeUp>
              <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.18em] text-[#2563EB] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                06 / Contact
              </span>
            </FadeUp>

            <TextReveal
              as="h2"
              text="LET'S CONNECT."
              className="mt-4 font-display text-4xl font-extrabold tracking-[-0.035em] text-[#0B0B0D] sm:text-6xl"
            />

            <FadeUp delay={0.1}>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-zinc-500 sm:text-lg">
                Whether it&apos;s cybersecurity discussions, creative photography shoots,
                or visual storytelling collaborations — I&apos;d love to hear from you.
              </p>
            </FadeUp>

            {/* Quick Copy Email Action */}
            <FadeUp delay={0.16}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <MagneticButton
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2.5 rounded-full border border-zinc-200 bg-[#FAF9F5] px-5 py-3 text-sm font-medium text-[#0B0B0D] shadow-xs transition-all hover:border-[#0B0B0D] hover:bg-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#2563EB]" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-zinc-500" />
                      <span className="font-mono text-xs sm:text-sm">
                        {PROFILE_INFO.email}
                      </span>
                    </>
                  )}
                </MagneticButton>
                <span role="status" aria-live="polite" className="sr-only">
                  {copied ? 'Email address copied to clipboard' : ''}
                </span>
              </div>
            </FadeUp>

            {/* Social Cards Grid */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {SOCIAL_LINKS.map((item, idx) => {
                const Icon = SOCIAL_ICONS[item.id];
                const isExternal = item.id !== 'email';
                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    {...(isExternal
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                    initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.08,
                      ease: CINEMATIC_EASE,
                    }}
                    whileHover={prefersReduced ? undefined : { y: -4 }}
                    className="group flex flex-col justify-between rounded-3xl border border-zinc-200/80 bg-[#FAF9F5]/80 p-6 transition-all duration-300 hover:border-zinc-300 hover:bg-white hover:shadow-[0_18px_40px_rgba(11,11,13,0.06)]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-zinc-200 bg-white text-[#0B0B0D] transition-colors group-hover:border-[#2563EB]/30 group-hover:bg-[#EFF6FF] group-hover:text-[#2563EB]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-zinc-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0B0B0D]" />
                    </div>
                    <div className="mt-6">
                      <p className="font-display text-base font-semibold text-[#0B0B0D]">
                        {item.label}
                      </p>
                      <p className="mt-0.5 font-mono text-xs text-[#2563EB]">
                        {item.handle}
                      </p>
                      <p className="mt-2 text-xs text-zinc-500">{item.description}</p>
                    </div>
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Right Minimal Message Card */}
          <div className="lg:col-span-5 flex items-center">
            <FadeUp delay={0.14} className="w-full">
              <form
                onSubmit={handleSubmit}
                className="rounded-[2rem] border border-zinc-200/80 bg-[#FAF9F5] p-7 shadow-[0_16px_44px_rgba(11,11,13,0.04)] sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl font-bold tracking-tight text-[#0B0B0D]">
                    Send a Note
                  </h3>
                  <span className="font-mono text-[11px] text-zinc-400">DIRECT MAIL</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">
                  Drafts a ready-to-send email directly in your mail app.
                </p>

                <div className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-zinc-700"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Alex Mercer"
                      className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-[#0B0B0D] placeholder:text-zinc-400 transition-colors focus:border-[#2563EB] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-zinc-700"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-[#0B0B0D] placeholder:text-zinc-400 transition-colors focus:border-[#2563EB] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-zinc-700"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Let's collaborate on a shoot or talk cybersecurity..."
                      className="mt-1.5 w-full resize-none rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-[#0B0B0D] placeholder:text-zinc-400 transition-colors focus:border-[#2563EB] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0B0B0D] px-6 py-3.5 text-sm font-medium text-white shadow-sm transition-all duration-300 hover:bg-[#2563EB]"
                  >
                    <span>Open Mail Draft</span>
                    <Send className="h-4 w-4" />
                  </button>
                </div>

                {formNotice && (
                  <p
                    role="status"
                    aria-live="polite"
                    className="mt-3 text-center text-xs text-[#2563EB]"
                  >
                    {formNotice}
                  </p>
                )}
              </form>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
