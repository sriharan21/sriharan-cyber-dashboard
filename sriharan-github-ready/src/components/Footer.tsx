import { ArrowUp } from 'lucide-react';
import { NAV_ITEMS, PROFILE_INFO } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-zinc-200/80 bg-[#FAF9F5] py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <div>
          <p className="font-display text-base font-bold tracking-tight text-[#0B0B0D]">
            {PROFILE_INFO.name}
            <span className="text-[#2563EB]">.</span>
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            B.E. Cybersecurity · {PROFILE_INFO.institution} · {PROFILE_INFO.location}
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-5">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="text-xs font-medium text-zinc-500 transition-colors hover:text-[#0B0B0D]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#home"
          aria-label="Back to top"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-[#0B0B0D] shadow-xs transition-transform hover:-translate-y-0.5 hover:border-[#0B0B0D]"
        >
          <ArrowUp className="h-4 w-4" />
        </a>
      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-zinc-200/70 px-6 pt-6 sm:px-8 lg:px-12">
        <p className="text-[11px] text-zinc-400">
          © {CURRENT_YEAR} {PROFILE_INFO.name}. Crafted with clarity, motion,
          and curiosity.
        </p>
      </div>
    </footer>
  );
}
