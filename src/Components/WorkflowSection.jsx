import React from 'react';
import { Workflow } from 'lucide-react';
import { WORKFLOW_STEPS } from '../Data/portfolioData';

export default function WorkflowSection() {
  return (
    <section id="workflow" className="border-b border-white/10 bg-[#0B0D12] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B4A]">
            <Workflow className="h-4 w-4" />
            <span>How I Work</span>
          </div>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            A Smooth Workflow From Raw Footage to Final Cut
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-gray-400 sm:text-base">
            Whether you send footage a week ahead or need fast recurring turnarounds, I keep the
            process structured, clear, and consistent.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {WORKFLOW_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-3xl border border-white/10 bg-[#121620] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#FF6B4A]/45"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FF6B4A]/15 font-display text-base font-extrabold text-[#FF6B4A]">
                {item.step}
              </span>
              <h3 className="mt-5 font-display text-xl font-bold text-white">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
