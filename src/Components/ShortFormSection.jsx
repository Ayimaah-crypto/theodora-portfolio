import React, { useState, useEffect } from 'react';
import {
  Smartphone,
  Upload,
  Maximize2,
  Volume2,
  VolumeX,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { SHORT_FORM_EDITS } from '../Data/portfolioData';

const FILTERS = ['All Edits', 'TikTok & Reels', 'YouTube Shorts'];

export default function ShortFormSection({ onSelectVideo = () => {} }) {
  const [activeFilter, setActiveFilter] = useState('All Edits');
  const [customVideos, setCustomVideos] = useState({});
  const [mutedMap, setMutedMap] = useState({});

  useEffect(() => {
    return () => {
      Object.values(customVideos).forEach((url) => {
        if (url) URL.revokeObjectURL(url);
      });
    };
  }, [customVideos]);

  const filteredItems =
    activeFilter === 'All Edits'
      ? SHORT_FORM_EDITS
      : SHORT_FORM_EDITS.filter((item) => item.platform === activeFilter);

  const handleFileUpload = (id, event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setCustomVideos((prev) => {
      if (prev[id]) URL.revokeObjectURL(prev[id]);
      return { ...prev, [id]: objectUrl };
    });
  };

  const toggleMute = (e, id) => {
    e.stopPropagation();
    setMutedMap((prev) => ({ ...prev, [id]: !(prev[id] ?? true) }));
  };

  return (
    <section id="shorts" className="border-b border-white/10 bg-[#0B0D12] py-20">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header + Filter Pills */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#FF6B4A]">
              <Smartphone className="h-4 w-4" />
              <span>Short-Form Showcase (9:16)</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Looping Mobile Edits for TikTok, Reels &amp; Shorts
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-gray-400 sm:text-base">
              Daily social edits for <strong className="text-gray-200">Eat4Me</strong> and
              repurposed vertical Shorts for{' '}
              <strong className="text-gray-200">The Locker Detectives</strong>. Click any phone
              to expand with sound, open an external post, or load your own MP4/MOV clips
              directly into a frame.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? 'bg-[#FF6B4A] text-white shadow-md shadow-[#FF6B4A]/25'
                      : 'border border-white/10 bg-white/5 text-gray-300 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile Phone Frames Grid */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const activeSrc = customVideos[item.id] || item.videoUrl;
            const isMuted = mutedMap[item.id] ?? true;

            return (
              <div key={item.id} className="group flex flex-col items-center">
                {/* Smartphone Bezel */}
                <div
                  onClick={() => onSelectVideo({ ...item, videoUrl: activeSrc })}
                  className="relative w-full max-w-[290px] cursor-pointer rounded-[2.6rem] border-[6px] border-[#252B3B] bg-[#111520] p-2.5 shadow-2xl transition duration-300 group-hover:-translate-y-1.5 group-hover:border-[#FF6B4A]/60"
                >
                  {/* Top Speaker / Dynamic Notch */}
                  <div className="mx-auto mb-2 flex h-5 w-24 items-center justify-center rounded-full bg-[#07090E]">
                    <span className="h-1.5 w-10 rounded-full bg-white/15" />
                  </div>

                  {/* 9:16 Video Screen */}
                  <div
                    className={`relative aspect-[9/16] w-full overflow-hidden rounded-[1.85rem] border border-white/10 bg-gradient-to-b ${item.posterGradient}`}
                  >
                    {activeSrc ? (
                      <video
                        src={activeSrc}
                        autoPlay
                        loop
                        muted={isMuted}
                        playsInline
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      /* Animated Placeholder Reel Visual Until MP4 Is Attached */
                      <div className="flex h-full flex-col justify-between p-4">
                        <div className="flex items-center justify-between">
                          <span className="rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-sm">
                            {item.platform}
                          </span>
                          <span className="rounded-full bg-black/55 px-2 py-0.5 font-mono text-[10px] text-gray-200">
                            {item.duration}
                          </span>
                        </div>

                        {/* Center Visual Cue */}
                        <div className="my-auto flex flex-col items-center text-center">
                          <div
                            className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-black/45 text-white backdrop-blur-sm transition group-hover:scale-110"
                            style={{ boxShadow: `0 0 28px ${item.accent}44` }}
                          >
                            <Sparkles className="h-6 w-6" style={{ color: item.accent }} />
                          </div>
                          <p className="mt-3 px-2 font-display text-sm font-bold text-white drop-shadow">
                            {item.title}
                          </p>
                          <p className="mt-1 text-[11px] font-medium text-gray-300">
                            Use the link below or upload MP4
                          </p>
                        </div>

                        {/* Simulated Vertical Caption & Social UI Overlay */}
                        <div className="space-y-2">
                          <div className="inline-block rounded bg-black/70 px-2.5 py-1 text-[11px] font-bold text-amber-300">
                            “{item.client} • 9:16 Loop”
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                            <div
                              className="h-full w-2/3 rounded-full animate-pulse"
                              style={{ backgroundColor: item.accent }}
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Top-Right Quick Controls (Mute + Expand) */}
                    <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
                      {activeSrc && (
                        <button
                          type="button"
                          onClick={(e) => toggleMute(e, item.id)}
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-sm transition hover:bg-black/85"
                          title={isMuted ? 'Unmute preview' : 'Mute preview'}
                        >
                          {isMuted ? (
                            <VolumeX className="h-3.5 w-3.5" />
                          ) : (
                            <Volume2 className="h-3.5 w-3.5" />
                          )}
                        </button>
                      )}
                      <span
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-sm"
                        title="Open in theater view"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>

                  {/* Bottom Home Indicator Bar */}
                  <div className="mx-auto mt-2.5 h-1 w-24 rounded-full bg-white/25" />
                </div>

                {/* Caption, External Link & Local Clip Uploader Below Phone */}
                <div className="mt-4 w-full max-w-[290px] text-left">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#FF8F6B]">{item.tag}</span>

                    <div className="flex items-center gap-1.5">
                      {item.externalUrl && (
                        <a
                          href={item.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 rounded-md border border-[#FF6B4A]/35 bg-[#FF6B4A]/15 px-2 py-1 text-[11px] font-medium text-[#FF8F6B] transition hover:bg-[#FF6B4A]/25 hover:text-white"
                        >
                          <ExternalLink className="h-3 w-3" />
                          <span>Watch</span>
                        </a>
                      )}

                      <label className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[11px] font-medium text-gray-300 transition hover:border-white/25 hover:text-white">
                        <Upload className="h-3 w-3" />
                        <span>{customVideos[item.id] ? 'Change Clip' : 'Load Clip'}</span>
                        <input
                          type="file"
                          accept="video/mp4,video/quicktime,video/webm"
                          onChange={(e) => handleFileUpload(item.id, e)}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-gray-400">{item.roleNote}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
