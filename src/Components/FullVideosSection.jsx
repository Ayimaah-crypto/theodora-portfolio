import React, { useState, useEffect } from 'react';
import { MonitorPlay, Play, Upload, Maximize2, ExternalLink } from 'lucide-react';
import { FULL_VIDEOS } from '../Data/portfolioData';

// Helper to convert standard YouTube watch/share links into embeddable URLs
function getYouTubeEmbedUrl(url) {
  if (!url) return null;
  const regExp =
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
  const match = url.match(regExp);
  return match ? `https://www.youtube.com/embed/${match[1]}?rel=0` : null;
}

export default function FullVideosSection({ onSelectVideo = () => {} }) {
  const [customVideos, setCustomVideos] = useState({});

  useEffect(() => {
    return () => {
      Object.values(customVideos).forEach((url) => {
        if (url) URL.revokeObjectURL(url);
      });
    };
  }, [customVideos]);

  const handleFileUpload = (id, event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setCustomVideos((prev) => {
      if (prev[id]) URL.revokeObjectURL(prev[id]);
      return { ...prev, [id]: objectUrl };
    });
  };

  return (
    <section id="full-videos" className="border-b border-white/10 bg-[#0E1118] py-20">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#38BDF8]">
            <MonitorPlay className="h-4 w-4" />
            <span>Full-Length Cuts (16:9)</span>
          </div>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Long-Form YouTube &amp; Brand Storytelling
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-gray-400 sm:text-base">
            Beyond short-form clips, I edit full-length episodes, promotional videos, and narrative
            cuts—handling story pacing, audio mixing, B-roll layering, and clean visual polish.
          </p>
        </div>

        {/* 16:9 Widescreen Grid */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {FULL_VIDEOS.map((video) => {
            const activeSrc = customVideos[video.id] || video.videoUrl;
            const youtubeEmbed = getYouTubeEmbedUrl(activeSrc);
            const externalLink = video.watchUrl || getYouTubeEmbedUrl(video.watchUrl);

            return (
              <div
                key={video.id}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-[#131824] shadow-xl transition duration-300 hover:border-[#38BDF8]/50"
              >
                {/* 16:9 Video Frame */}
                <div className="relative aspect-video w-full overflow-hidden bg-[#090C12]">
                  {youtubeEmbed ? (
                    <iframe
                      src={youtubeEmbed}
                      title={video.title}
                      className="h-full w-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : activeSrc ? (
                    <video
                      src={activeSrc}
                      controls
                      playsInline
                      className="h-full w-full object-cover"
                    />
                  ) : externalLink ? (
                    <a
                      href={externalLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#38BDF8]/15 via-[#131824] to-[#0B0D12] p-6 text-center transition"
                    >
                      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/15 text-[#38BDF8] shadow-lg transition group-hover:scale-110">
                        <ExternalLink className="h-7 w-7" />
                      </div>
                      <p className="mt-4 font-display text-base font-bold text-white">
                        {video.title}
                      </p>
                      <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[#38BDF8]">
                        <span>Watch on YouTube</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </p>
                    </a>
                  ) : (
                    <div
                      onClick={() => onSelectVideo({ ...video, videoUrl: activeSrc })}
                      className="flex h-full w-full cursor-pointer flex-col items-center justify-center bg-gradient-to-br from-[#38BDF8]/15 via-[#131824] to-[#0B0D12] p-6 text-center"
                    >
                      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#38BDF8]/40 bg-[#38BDF8]/15 text-[#38BDF8] shadow-lg transition group-hover:scale-110">
                        <Play className="h-7 w-7 fill-current ml-0.5" />
                      </div>
                      <p className="mt-4 font-display text-base font-bold text-white">
                        {video.title}
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        Load a local video below to preview
                      </p>
                    </div>
                  )}

                  {/* Duration Badge (shown when not a YouTube iframe) */}
                  {!youtubeEmbed && (
                    <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-black/70 px-3 py-1 font-mono text-xs font-semibold text-gray-200 backdrop-blur-sm">
                      {video.duration}
                    </span>
                  )}
                </div>

                {/* Details & Deliverable Tags */}
                <div className="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
                      {video.category}
                    </span>

                    <div className="flex items-center gap-2">
                      {activeSrc && !youtubeEmbed && (
                        <button
                          type="button"
                          onClick={() => onSelectVideo({ ...video, videoUrl: activeSrc })}
                          className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-gray-300 transition hover:border-white/25 hover:text-white"
                        >
                          <Maximize2 className="h-3 w-3" />
                          <span>Expand</span>
                        </button>
                      )}

                      {video.watchUrl && !activeSrc && (
                        <a
                          href={video.watchUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-2.5 py-1 text-xs font-medium text-[#38BDF8] transition hover:bg-[#38BDF8]/20"
                        >
                          <ExternalLink className="h-3 w-3" />
                          <span>YouTube</span>
                        </a>
                      )}

                      {youtubeEmbed && (
                        <a
                          href={activeSrc}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-gray-300 transition hover:border-white/25 hover:text-white"
                        >
                          <ExternalLink className="h-3 w-3" />
                          <span>YouTube</span>
                        </a>
                      )}

                      <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-gray-300 transition hover:border-white/25 hover:text-white">
                        <Upload className="h-3 w-3" />
                        <span>{customVideos[video.id] ? 'Change Video' : 'Load Video'}</span>
                        <input
                          type="file"
                          accept="video/mp4,video/quicktime,video/webm"
                          onChange={(e) => handleFileUpload(video.id, e)}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold text-white">{video.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-400">{video.summary}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {video.deliverables.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-gray-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
