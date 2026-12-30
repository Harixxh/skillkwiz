"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";

interface VideoPlayerProps {
  src: string;
}

/** Video player displaying the video's own first frame with a centered blue play button overlay. */
export default function VideoPlayer({ src }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayClick = () => {
    const video = videoRef.current;
    if (!video) return;
    video.play();
    setIsPlaying(true);
  };

  return (
    <div className="relative rounded-xl overflow-hidden shadow-xl bg-slate-900">
      <video
        ref={videoRef}
        className="w-full h-auto block"
        controls={isPlaying}
        preload="metadata"
        playsInline
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
      >
        <source src={`${src}#t=0.5`} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {!isPlaying && (
        <button
          type="button"
          onClick={handlePlayClick}
          aria-label="Play video"
          className="absolute inset-0 flex items-center justify-center bg-slate-900/35 hover:bg-slate-900/25 transition-colors cursor-pointer group"
        >
          <span className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-[#1a8cff] group-hover:bg-[#0073e6] group-hover:scale-105 transition-all shadow-lg flex items-center justify-center">
            <Play className="w-7 h-7 md:w-8 md:h-8 text-white fill-white ml-1" />
          </span>
        </button>
      )}
    </div>
  );
}
