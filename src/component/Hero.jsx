import React, { useState, useRef, useEffect } from 'react';
import { Play, X } from 'lucide-react';

import video1 from "../assets/v1.mp4";
import video2 from "../assets/Video-761.mp4";
import logo from "../assets/BeastDrive-Logo.png";

export default function HeroSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [activeVideo, setActiveVideo] = useState(video1);

  const videoRef = useRef(null);
  const heroRef = useRef(null);

  // detect touch devices
  useEffect(() => {
    const mq = window.matchMedia("(hover: none) and (pointer: coarse)");
    const update = () => setIsTouchDevice(mq.matches);
    update();

    mq.addEventListener?.("change", update);
    return () => mq.removeEventListener?.("change", update);
  }, []);

  // autoplay when opened
  useEffect(() => {
    if (isPlaying && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
    }
  }, [isPlaying]);

  const handlePlayClick = (src = video1) => {
    setActiveVideo(src);
    setIsPlaying(true);
  };

  const handleCloseClick = () => {
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black z-[99999]">


      {/* Background Video */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        src={video1}
      />

      {/* Particles */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-gray-300 rounded"
            style={{
              width: Math.random() * 20 + 10 + 'px',
              height: Math.random() * 20 + 10 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              animation: `float ${Math.random() * 3 + 2}s ease-in-out infinite`,
              animationDelay: Math.random() * 2 + 's',
              opacity: 0.6
            }}
          ></div>
        ))}
      </div>

      {/* HERO CONTENT */}
      {!isPlaying && (
        <div
          ref={heroRef}
          onClick={() => handlePlayClick(video2)}
          className="relative z-10 flex flex-col items-center justify-center h-full px-4 cursor-pointer"
        >

          {/* Logo */}
          <div className="absolute top-8 left-8 pointer-events-auto cursor-pointer">
            <div className="w-44 sm:w-32 md:w-40 lg:w-48 flex items-center justify-center">
              <img src={logo} alt="logo" className="w-full h-full object-contain" />
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-center mb-12 leading-none tracking-tight pointer-events-none">
            <span className="text-lime-400"
              style={{ textShadow: '4px 4px 0px #000, -2px -2px 0px rgba(255,255,255,0.3)' }}>MAKE</span>{' '}
            <span className="text-yellow-300"
              style={{ textShadow: '4px 4px 0px #000, -2px -2px 0px rgba(255,255,255,0.3)' }}>IT</span>{' '}
            <span className="text-yellow-200"
              style={{ textShadow: '4px 4px 0px #000, -2px -2px 0px rgba(255,255,255,0.3)' }}>WHERE</span>{' '}
            <span className="text-yellow-300"
              style={{ textShadow: '4px 4px 0px #000, -2px -2px 0px rgba(255,255,255,0.3)' }}>IT</span>
            <br />
            <span className="text-lime-300"
              style={{ textShadow: '4px 4px 0px #000, -2px -2px 0px rgba(255,255,255,0.3)' }}>MATTERS</span>
          </h1>


          {/* Desktop – Static Click to Play Badge */}
         {!isTouchDevice && (
  <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-[9999] pointer-events-none">
    <div className="flex items-center gap-3 bg-white text-[#56164a] font-semibold px-7 py-4 rounded-full shadow-2xl">
      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-[#56164a]">
        <Play className="w-5 h-5 fill-[#56164a] text-[#56164a] ml-0.5" />
      </div>
      <span className="text-lg whitespace-nowrap">Click to Play</span>
    </div>
  </div>
)}


          {/* Mobile: Tap to Play */}
          {isTouchDevice && (
            <button
              onClick={(e) => { e.stopPropagation(); handlePlayClick(video2); }}
              className="absolute z-40 bottom-20 left-1/2 transform -translate-x-1/2 bg-white text-black px-8 py-4 rounded-full font-semibold pointer-events-auto shadow-lg"
            >
              Tap to Play
            </button>
          )}
        </div>
      )}

      {/* FULLSCREEN PLAYER */}
      {isPlaying && (
        <div className="fixed inset-0 w-full h-full z-50 bg-black">
          <video
            ref={videoRef}
            className="w-full h-full object-cover pointer-events-none"
            autoPlay
            playsInline
            src={activeVideo}
          />

          {/* Close Button */}
          <button
            onClick={handleCloseClick}
            className="absolute top-8 right-8 bg-white/90 hover:bg-white text-black p-3 rounded-full transition shadow-lg z-9999 pointer-events-auto"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
      )}

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(10deg); }
        }
      `}</style>
    </div>
  );
}
