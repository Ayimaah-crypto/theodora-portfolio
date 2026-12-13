import React, { useState } from 'react';
import { Play, Mic, RotateCcw, MonitorPlay } from 'lucide-react';

export default function HeroStudio() {
  const [animKey, setAnimKey] = useState(0);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/10 bg-[#0B0D12] pt-10 pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Subtle studio grid & ambient monitor glows */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 75% 45%, rgba(56, 189, 248, 0.25), transparent 45%), radial-gradient(circle at 25% 60%, rgba(255, 107, 74, 0.18), transparent 45%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '42px 42px',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Top status pill + Replay button */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Open for Short-Form, Full Edits &amp; Voiceover Roles</span>
          </div>

          <button
            onClick={() => setAnimKey((k) => k + 1)}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-gray-300 transition hover:border-white/25 hover:text-white"
            title="Replay studio entrance"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Replay Intro</span>
          </button>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Copy Column */}
          <div className="lg:col-span-5" key={`copy-${animKey}`}>
            <p className="animate-headline mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B4A]">
              Video Editor &amp; Voice Artist
            </p>

            <h1 className="animate-headline font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl">
              Hello, my name is{' '}
              <span className="bg-gradient-to-r from-[#FF6B4A] via-[#FF8F6B] to-[#38BDF8] bg-clip-text text-transparent">
                Theodora
              </span>{' '}
              and I am your video editor.
            </h1>

            <p className="animate-subtext mt-5 text-base leading-relaxed text-gray-300 sm:text-lg">
              I turn raw footage into scroll-stopping{' '}
              <strong className="font-semibold text-white">TikToks, Reels &amp; Shorts</strong>,
              craft engaging{' '}
              <strong className="font-semibold text-white">full-length videos</strong>, and record
              crisp{' '}
              <strong className="font-semibold text-white">voiceovers</strong> that keep viewers
              watching.
            </p>

            <div className="animate-cta mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#shorts"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#FF6B4A] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#FF6B4A]/25 transition hover:-translate-y-0.5 hover:bg-[#ff5733]"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>Watch Short-Form Edits</span>
              </a>
              <a
                href="#full-videos"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-semibold text-gray-200 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
              >
                <MonitorPlay className="h-4 w-4 text-[#38BDF8]" />
                <span>Full Videos &amp; VO</span>
              </a>
            </div>
          </div>

          {/* Right Animated Studio Illustration Stage */}
          <div className="lg:col-span-7" key={`stage-${animKey}`}>
            <div className="relative mx-auto max-w-2xl rounded-3xl border border-white/10 bg-[#121620]/90 p-4 shadow-2xl backdrop-blur-sm sm:p-6">
              {/* Studio Window Header */}
              <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2.5 text-[11px] text-gray-400">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 font-mono text-gray-400">theodora_edit_suite.prproj</span>
                </div>
                <span className="rounded bg-[#FF6B4A]/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#FF8F6B]">
                  ● REC / EDITING
                </span>
              </div>

              {/* SVG Scene: Multi-PC Editing Desk + Boom Mic + Rolling Cartoon Character */}
              <svg
                viewBox="0 0 680 370"
                className="h-auto w-full overflow-visible"
                role="img"
                aria-label="Animated illustration of Theodora wheeling on her studio chair up to a multi-monitor video editing desk"
              >
                <defs>
                  <linearGradient id="screenGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1E293B" />
                    <stop offset="100%" stopColor="#0F172A" />
                  </linearGradient>
                  <linearGradient id="deskGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#262D3D" />
                    <stop offset="100%" stopColor="#1B202C" />
                  </linearGradient>
                  <linearGradient id="hoodieGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FF6B4A" />
                    <stop offset="100%" stopColor="#E14B2A" />
                  </linearGradient>
                </defs>

                {/* Studio Floor Shadow */}
                <ellipse cx="345" cy="342" rx="305" ry="12" fill="#07090D" opacity="0.85" />

                {/* ================= MULTI-MONITOR EDITING DESK (RIGHT SIDE) ================= */}
                <g id="editing-station">
                  {/* Left Angled Vertical Monitor (9:16 Shorts Preview) */}
                  <g transform="translate(275, 76) rotate(-4)">
                    <rect
                      x="0"
                      y="0"
                      width="76"
                      height="128"
                      rx="8"
                      fill="#090D16"
                      stroke="#38BDF8"
                      strokeWidth="2"
                    />
                    <rect x="6" y="7" width="64" height="114" rx="4" fill="url(#screenGlow)" />
                    <rect x="14" y="18" width="48" height="58" rx="4" fill="#FF6B4A" opacity="0.25" />
                    <polygon points="34,39 34,55 47,47" fill="#FF6B4A" />
                    <rect x="14" y="84" width="48" height="6" rx="3" fill="#38BDF8" opacity="0.8" />
                    <rect x="20" y="95" width="36" height="5" rx="2.5" fill="#94A3B8" opacity="0.5" />
                    <rect x="31" y="128" width="14" height="32" fill="#334155" />
                  </g>

                  {/* Center Main Ultrawide Timeline Monitor */}
                  <g transform="translate(362, 64)">
                    <rect
                      x="0"
                      y="0"
                      width="174"
                      height="118"
                      rx="9"
                      fill="#090D16"
                      stroke="#475569"
                      strokeWidth="2.5"
                    />
                    <rect x="7" y="7" width="160" height="104" rx="5" fill="url(#screenGlow)" />

                    {/* Program Preview Window */}
                    <rect x="14" y="14" width="84" height="50" rx="4" fill="#172033" />
                    <circle cx="56" cy="39" r="13" fill="#FF6B4A" opacity="0.25" />
                    <polygon points="52,33 52,45 63,39" fill="#FF6B4A" />

                    {/* Audio Level & VO Meter Panel */}
                    <rect x="104" y="14" width="56" height="50" rx="4" fill="#131B2E" />
                    <text x="111" y="26" fill="#94A3B8" fontSize="7" fontFamily="monospace">
                      VO TRACK
                    </text>
                    <rect
                      x="112"
                      y="33"
                      width="6"
                      height="24"
                      rx="2"
                      fill="#38BDF8"
                      className="eq-1"
                      style={{ transformOrigin: '115px 57px' }}
                    />
                    <rect
                      x="122"
                      y="33"
                      width="6"
                      height="24"
                      rx="2"
                      fill="#FF6B4A"
                      className="eq-2"
                      style={{ transformOrigin: '125px 57px' }}
                    />
                    <rect
                      x="132"
                      y="33"
                      width="6"
                      height="24"
                      rx="2"
                      fill="#34D399"
                      className="eq-3"
                      style={{ transformOrigin: '135px 57px' }}
                    />
                    <rect
                      x="142"
                      y="33"
                      width="6"
                      height="24"
                      rx="2"
                      fill="#38BDF8"
                      className="eq-4"
                      style={{ transformOrigin: '145px 57px' }}
                    />

                    {/* Multi-track Video & Audio Timeline */}
                    <rect x="14" y="70" width="146" height="34" rx="4" fill="#0B1120" />
                    <rect x="18" y="75" width="44" height="7" rx="2" fill="#FF6B4A" />
                    <rect x="66" y="75" width="58" height="7" rx="2" fill="#F59E0B" />
                    <rect x="128" y="75" width="28" height="7" rx="2" fill="#FF6B4A" />
                    <rect x="18" y="85" width="82" height="6" rx="2" fill="#38BDF8" />
                    <rect x="104" y="85" width="52" height="6" rx="2" fill="#38BDF8" opacity="0.7" />
                    <rect x="18" y="94" width="138" height="5" rx="2" fill="#34D399" opacity="0.8" />
                    {/* Playhead */}
                    <line x1="88" y1="68" x2="88" y2="106" stroke="#F43F5E" strokeWidth="1.5" />
                    <polygon points="84,68 92,68 88,73" fill="#F43F5E" />

                    {/* Monitor Stand */}
                    <rect x="77" y="118" width="20" height="44" fill="#334155" />
                    <rect x="57" y="158" width="60" height="6" rx="3" fill="#475569" />
                  </g>

                  {/* Right Angled Color/Script Monitor */}
                  <g transform="translate(546, 84) rotate(5)">
                    <rect
                      x="0"
                      y="0"
                      width="94"
                      height="112"
                      rx="8"
                      fill="#090D16"
                      stroke="#475569"
                      strokeWidth="2"
                    />
                    <rect x="6" y="6" width="82" height="100" rx="4" fill="url(#screenGlow)" />
                    <circle cx="32" cy="36" r="14" fill="none" stroke="#38BDF8" strokeWidth="3" />
                    <circle cx="64" cy="36" r="14" fill="none" stroke="#FF6B4A" strokeWidth="3" />
                    <rect x="14" y="62" width="66" height="6" rx="3" fill="#64748B" opacity="0.6" />
                    <rect x="14" y="74" width="52" height="6" rx="3" fill="#64748B" opacity="0.4" />
                    <rect x="14" y="86" width="60" height="6" rx="3" fill="#34D399" opacity="0.5" />
                    <rect x="40" y="112" width="14" height="44" fill="#334155" />
                  </g>

                  {/* Studio Condenser Mic on Boom Arm */}
                  <g transform="translate(242, 130)">
                    <path
                      d="M 35 95 L 14 48 L 42 22"
                      fill="none"
                      stroke="#64748B"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <rect x="38" y="10" width="14" height="24" rx="7" fill="#94A3B8" />
                    <rect x="38" y="10" width="14" height="12" rx="6" fill="#FF6B4A" />
                    <circle cx="45" cy="22" r="11" fill="none" stroke="#CBD5E1" strokeWidth="1.5" />
                  </g>

                  {/* Editing Desk Surface & Legs */}
                  <rect x="245" y="224" width="405" height="14" rx="7" fill="url(#deskGrad)" />
                  <rect x="275" y="238" width="14" height="102" rx="4" fill="#1E2433" />
                  <rect x="605" y="238" width="14" height="102" rx="4" fill="#1E2433" />
                  <rect x="330" y="218" width="76" height="6" rx="3" fill="#475569" />
                  <rect x="422" y="219" width="24" height="5" rx="2.5" fill="#38BDF8" />
                </g>

                {/* ================= CARTOON BLACK GIRL ON ROLLING CHAIR ================= */}
                <g className="animate-wheel-in">
                  {/* Rolling Chair Base & 3 Spinning Caster Wheels */}
                  <g id="rolling-chair">
                    {/* Chair Gas Lift Cylinder */}
                    <rect x="166" y="266" width="12" height="46" rx="4" fill="#475569" />
                    {/* Chair Spider Legs */}
                    <path
                      d="M 172 308 L 122 326 M 172 308 L 172 328 M 172 308 L 222 326"
                      stroke="#64748B"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                    {/* Caster Wheel 1 (Left) */}
                    <g style={{ transformOrigin: '120px 332px' }} className="animate-spin-wheels">
                      <circle cx="120" cy="332" r="9" fill="#1E293B" stroke="#FF6B4A" strokeWidth="2.5" />
                      <line x1="120" y1="325" x2="120" y2="339" stroke="#94A3B8" strokeWidth="2" />
                    </g>
                    {/* Caster Wheel 2 (Center) */}
                    <g style={{ transformOrigin: '172px 334px' }} className="animate-spin-wheels">
                      <circle cx="172" cy="334" r="9" fill="#1E293B" stroke="#38BDF8" strokeWidth="2.5" />
                      <line x1="165" y1="334" x2="179" y2="334" stroke="#94A3B8" strokeWidth="2" />
                    </g>
                    {/* Caster Wheel 3 (Right) */}
                    <g style={{ transformOrigin: '224px 332px' }} className="animate-spin-wheels">
                      <circle cx="224" cy="332" r="9" fill="#1E293B" stroke="#FF6B4A" strokeWidth="2.5" />
                      <line x1="224" y1="325" x2="224" y2="339" stroke="#94A3B8" strokeWidth="2" />
                    </g>

                    {/* Ergonomic Backrest */}
                    <rect
                      x="114"
                      y="165"
                      width="22"
                      height="96"
                      rx="11"
                      fill="#1E293B"
                      stroke="#334155"
                      strokeWidth="2"
                    />
                    <rect x="118" y="178" width="6" height="68" rx="3" fill="#FF6B4A" />
                    {/* Chair Seat Cushion */}
                    <rect
                      x="126"
                      y="252"
                      width="94"
                      height="18"
                      rx="9"
                      fill="#1E293B"
                      stroke="#334155"
                      strokeWidth="2"
                    />
                  </g>

                  {/* Character: Theodora (Facing Right Toward the Monitors) */}
                  <g id="character-theodora">
                    {/* Legs & Sneakers */}
                    <path
                      d="M 196 262 L 244 262 L 254 316"
                      fill="none"
                      stroke="#1E293B"
                      strokeWidth="18"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <rect x="244" y="310" width="32" height="13" rx="6" fill="#F8FAFC" />
                    <path d="M 246 318 L 274 318" stroke="#FF6B4A" strokeWidth="3" />

                    {/* Torso / Cropped Studio Hoodie */}
                    <path
                      d="M 148 182 C 148 168, 192 168, 198 186 L 204 252 L 146 252 Z"
                      fill="url(#hoodieGrad)"
                    />

                    {/* Afro Puff / Curly Hair Back & High Puff */}
                    <circle cx="152" cy="116" r="24" fill="#18121E" />
                    <circle cx="136" cy="106" r="14" fill="#231A2C" />
                    <circle cx="172" cy="128" r="27" fill="#18121E" />
                    <path
                      d="M 145 104 Q 160 112 166 124"
                      stroke="#FF6B4A"
                      strokeWidth="4"
                      strokeLinecap="round"
                      fill="none"
                    />

                    {/* Neck & Head (Rich Warm Brown Skin Tone) */}
                    <rect x="169" y="152" width="14" height="20" rx="6" fill="#6F422B" />
                    <circle cx="180" cy="134" r="23" fill="#7C4A30" />

                    {/* Hairline & Baby Hairs */}
                    <path
                      d="M 157 132 C 157 114, 184 108, 198 122 C 186 116, 170 120, 166 138 Z"
                      fill="#18121E"
                    />

                    {/* Expressive Face Looking Right at Screens */}
                    <circle cx="192" cy="132" r="2.7" fill="#111827" />
                    <circle cx="193" cy="131" r="0.9" fill="#FFFFFF" />
                    <path
                      d="M 188 126 Q 193 124 197 126"
                      stroke="#18121E"
                      strokeWidth="2"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <path
                      d="M 190 143 Q 196 147 201 142"
                      stroke="#2B140E"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      fill="none"
                    />
                    {/* Gold Hoop Earring */}
                    <circle cx="171" cy="142" r="5" fill="none" stroke="#FBBF24" strokeWidth="2" />

                    {/* Studio Headphones */}
                    <path
                      d="M 168 112 C 176 105, 188 108, 190 118"
                      fill="none"
                      stroke="#38BDF8"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                    <rect x="164" y="125" width="11" height="17" rx="5" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />

                    {/* Arm Reaching Forward Toward Keyboard & Mouse */}
                    <path
                      d="M 176 196 L 214 216 L 258 216"
                      fill="none"
                      stroke="#FF6B4A"
                      strokeWidth="15"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="264" cy="216" r="6.5" fill="#7C4A30" />
                  </g>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
