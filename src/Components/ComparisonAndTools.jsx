import React, { useState } from 'react';
import { SlidersHorizontal, CheckCircle2, AlertCircle } from 'lucide-react';
import { RAW_VS_EDITED, TOOL_GROUPS } from '../Data/portfolioData';

export default function ComparisonAndTools() {
  const [viewMode, setViewMode] = useState('edited');

  const activePoints = viewMode === 'edited' ? RAW_VS_EDITED.edited : RAW_VS_EDITED.raw;

  return (
    <section className="border-b border-white/10 bg-[#0E1118] py-20">
      <div className="mx-auto max-w-6xl px-6">
        {/* Raw vs Edited Interactive Switcher */}
        <div className="rounded-3xl border border-white/10 bg-[#131824] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF8F6B]">
                What Changes in the Edit
              </p>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-white sm:text-3xl">
                Raw Footage vs. Theodora’s Cut
              </h2>
            </div>

            <div className="inline-flex rounded-full border border-white/10 bg-[#0B0D12] p-1">
              <button
                type="button"
                onClick={() => setViewMode('raw')}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  viewMode === 'raw'
                    ? 'bg-rose-500/20 text-rose-300'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Raw Footage
              </button>
              <button
                type="button"
                onClick={() => setViewMode('edited')}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  viewMode === 'edited'
                    ? 'bg-[#FF6B4A] text-white shadow'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Edited Cut
              </button>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {activePoints.map((point) => (
              <div
                key={point}
                className={`flex items-start gap-3 rounded-2xl border p-4 ${
                  viewMode === 'edited'
                    ? 'border-emerald-500/25 bg-emerald-500/5 text-gray-200'
                    : 'border-rose-500/20 bg-rose-500/5 text-gray-300'
                }`}
              >
                {viewMode === 'edited' ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                ) : (
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
                )}
                <p className="text-sm leading-relaxed">{point}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tools & Capabilities */}
        <div className="mt-14">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#38BDF8]">
            <SlidersHorizontal className="h-4 w-4" />
            <span>Tools &amp; Strengths</span>
          </div>
          <h3 className="mt-2 font-display text-2xl font-extrabold text-white">
            Editing Stack &amp; Remote Support
          </h3>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {TOOL_GROUPS.map((group) => (
              <div
                key={group.label}
                className="rounded-2xl border border-white/10 bg-[#121620] p-6"
              >
                <h4 className="font-display text-sm font-bold uppercase tracking-wider text-gray-300">
                  {group.label}
                </h4>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-gray-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
