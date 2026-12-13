import React from 'react';
import { Clapperboard, Sparkles } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B0D12]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF6B4A] to-[#FF9248] text-white shadow-lg shadow-[#FF6B4A]/20">
            <Clapperboard className="h-5 w-5" />
          </div>
          <span className="font-display text-lg font-extrabold tracking-tight text-white">
            Theodora<span className="text-[#FF6B4A]">.cuts</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 text-sm font-medium text-gray-300 md:flex">
          <a href="#shorts" className="transition hover:text-white">Short-Form</a>
          <a href="#full-videos" className="transition hover:text-white">Full Videos</a>
          {/* <a href="#voiceover" className="transition hover:text-white">Voiceovers</a> */}
          <a href="#workflow" className="transition hover:text-white">Workflow</a>
        </nav>

        <a
          href="#contact"
          className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#FF6B4A] hover:text-white sm:text-sm"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#FF6B4A]" />
          <span>Book a Project</span>
        </a>
      </div>
    </header>
  );
}
