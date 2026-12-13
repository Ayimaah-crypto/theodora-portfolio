import React, { useEffect } from 'react';
import { X, Film } from 'lucide-react';

function getYouTubeEmbedUrl(url) {
  if (!url) return null;
  const regExp =
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
  const match = url.match(regExp);
  return match ? `https://www.youtube.com/embed/${match[1]}?autoplay=1&rel=0` : null;
}

export default function VideoModal({ video, onClose }) {
  useEffect(() => {
    if (!video) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [video, onClose]);

  if (!video) return null;

  const isVertical = video.platform === 'TikTok & Reels' || video.platform === 'YouTube Shorts';
  const youtubeEmbed = getYouTubeEmbedUrl(video.videoUrl);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full overflow-hidden rounded-3xl border border-white/15 bg-[#121620] shadow-2xl ${
          isVertical ? 'max-w-sm' : 'max-w-3xl'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF8F6B]">
              {video.tag || video.category}
            </p>
            <h3 className="font-display text-sm font-bold text-white sm:text-base">{video.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-gray-300 transition hover:bg-white/20 hover:text-white"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Video Body */}
        <div className={isVertical ? 'aspect-[9/16] w-full bg-black' : 'aspect-video w-full bg-black'}>
          {youtubeEmbed ? (
            <iframe
              src={youtubeEmbed}
              title={video.title}
              className="h-full w-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : video.videoUrl ? (
            <video
              src={video.videoUrl}
              controls
              autoPlay
              loop
              playsInline
              className="h-full w-full object-contain"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center p-6 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FF6B4A]/15 text-[#FF6B4A]">
                <Film className="h-7 w-7" />
              </div>
              <p className="mt-4 font-display text-base font-bold text-white">{video.title}</p>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-gray-400">
                {video.roleNote || video.summary}
              </p>
              <p className="mt-4 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-[11px] text-gray-300">
                Add a <code className="text-[#FF8F6B]">videoUrl</code> in{' '}
                <code>portfolioData.js</code> or use the <strong>Load Clip</strong> button below the
                card to play your edit here.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
