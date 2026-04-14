import React, { useRef, useState, useEffect } from 'react';

interface Props {
  onNavigateBack: () => void;
}

export default function InteractiveVideo({ onNavigateBack }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handlePause = () => setIsPlaying(false);
    const handlePlay = () => setIsPlaying(true);

    video.addEventListener('pause', handlePause);
    video.addEventListener('play', handlePlay);

    return () => {
      video.removeEventListener('pause', handlePause);
      video.removeEventListener('play', handlePlay);
    };
  }, []);

  return (
    <div className="relative w-full h-screen bg-black flex flex-col items-center justify-center overflow-hidden font-body selection:bg-white selection:text-black">
      {/* Top Navigation */}
      <header className="absolute top-0 left-0 w-full z-50 bg-gradient-to-b from-black/80 to-transparent flex justify-between items-center px-4 md:px-8 py-4 md:py-6">
        <div className="flex items-center gap-4 md:gap-6">
          <button onClick={onNavigateBack} className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/10 border border-white/20 backdrop-blur-md flex items-center justify-center text-white hover:scale-105 transition-transform">
            <span className="material-symbols-outlined" data-icon="arrow_back">arrow_back</span>
          </button>
          <div className="flex flex-col">
            <h1 className="text-white font-serif italic tracking-wide text-xl md:text-2xl leading-none">Project: Obsidian Cinema</h1>
            <p className="font-sans uppercase tracking-[0.2em] text-[8px] md:text-[10px] text-white/60 mt-1">Concept PV: STAGE:0</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-white hover:text-white/80 transition-opacity duration-300">
            <span className="material-symbols-outlined" data-icon="more_vert">more_vert</span>
          </button>
        </div>
      </header>

      {/* Video Container */}
      <div className="relative w-full h-full flex items-center justify-center">
        <video 
          ref={videoRef}
          className="w-full h-full object-contain cursor-pointer" 
          playsInline
          onClick={togglePlay}
          src="https://stage0.oss-cn-beijing.aliyuncs.com/%E6%A6%82%E5%BF%B5PV.mp4"
        />
        
        {/* Play Button Overlay */}
        {!isPlaying && (
          <button 
            onClick={togglePlay}
            className="absolute inset-0 z-20 flex items-center justify-center bg-black/40 backdrop-blur-sm transition-opacity duration-300 group cursor-pointer"
          >
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-white/10 border border-white/20 backdrop-blur-md flex items-center justify-center text-white group-hover:scale-110 transition-transform shadow-[0_0_30px_rgba(255,255,255,0.1)]">
              <span className="material-symbols-outlined text-5xl md:text-6xl ml-2">play_arrow</span>
            </div>
          </button>
        )}
      </div>
    </div>
  );
}
