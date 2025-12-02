import React, { useRef, useEffect, useState } from "react";

export default function Rounds() {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    // Center first card on mount
    setTimeout(() => {
      const firstCard = track.querySelector("[data-card]");
      if (firstCard) {
        const cardRect = firstCard.getBoundingClientRect();
        const trackRect = track.getBoundingClientRect();
        const scrollOffset =
          firstCard.offsetLeft - (trackRect.width - cardRect.width) / 2;
        track.scrollTo({ left: scrollOffset, behavior: "smooth" });
      }
    }, 120);

    // Track active card on scroll
    const handleScroll = () => {
      const cards = track.querySelectorAll("[data-card]");
      const trackCenter = track.scrollLeft + track.offsetWidth / 2;
      
      cards.forEach((card, index) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        if (Math.abs(trackCenter - cardCenter) < card.offsetWidth / 2) {
          setActiveIndex(index);
        }
      });
    };

    track.addEventListener("scroll", handleScroll);
    return () => track.removeEventListener("scroll", handleScroll);
  }, []);

  const cards = [
    {
      step: "01",
      title: "Get Registered",
      subtitle: "Fill the form.",
      description: "Apply now by filling the form. If your work speaks, we'll reach out — only the best make it in.",
      gradient: "from-emerald-400 to-teal-500",
      accentColor: "#10b981"
    },
    {
      step: "02",
      title: "Screening Round 1",
      subtitle: "Portfolio Review",
      description: "We'll review your proof of work — if it truly wows us, you'll get an email and move to Round 2.",
      gradient: "from-blue-400 to-cyan-500",
      accentColor: "#3b82f6"
    },
    {
      step: "03",
      title: "Screening Round 2",
      subtitle: "Skills Challenge",
      description: "You'll be invited for an offline screening — a 3-hour challenge to prove your skills through real tasks.",
      gradient: "from-purple-400 to-pink-500",
      accentColor: "#a855f7",
      featured: true
    },
    {
      step: "04",
      title: "Welcome to the Club",
      subtitle: "You're In!",
      description: "Clear all the rounds, and you're in. Together, we'll build epic stuff, win hackathons, and break limits.",
      gradient: "from-amber-400 to-orange-500",
      accentColor: "#f59e0b"
    }
  ];

  return (
    <section
      className="w-full py-24 min-h-screen flex flex-col items-center justify-center relative overflow-hidden"
      style={{
        background: "white",
        position: "relative",
        zIndex: 120,
        isolation: "isolate"
      }}
    >
      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-black/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />
      </div>

      {/* Header */}
      <div className="text-center mb-16 px-6 relative z-10">
        <div className="inline-block mb-4">
          <span className="px-4 py-2 bg-black text-[#ffff] text-sm font-semibold rounded-full">
            JOIN THE JOURNEY
          </span>
        </div>
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-black mb-4">
          Your Path to <span className="italic">Greatness</span>
        </h2>
        <p className="text-lg text-black/70 max-w-2xl mx-auto">
          Follow these steps to become part of an elite community
        </p>
      </div>

      <div className="max-w-screen-2xl w-full mx-auto px-6 relative z-10">
        <div className="relative">
          {/* TRACK */}
          <div
            ref={trackRef}
            className="flex gap-8 items-center overflow-x-auto py-12 px-4 scrollbar-hide"
            style={{
              scrollSnapType: "x mandatory",
              position: "relative",
              zIndex: 130
            }}
          >
            {cards.map((card, index) => (
              <article
                key={index}
                data-card
                className={`card group relative bg-white rounded-[2rem] border-4 border-black p-8 flex flex-col justify-between transition-all duration-500 ${
                  card.featured 
                    ? "w-[340px] md:w-[420px] lg:w-[500px] shadow-[0_40px_100px_rgba(0,0,0,0.4)]" 
                    : "w-[300px] md:w-[380px] lg:w-[460px] shadow-[0_30px_70px_rgba(0,0,0,0.35)]"
                }`}
                style={{
                  scrollSnapAlign: "center",
                  transformOrigin: "center center",
                  zIndex: activeIndex === index ? 150 : 140
                }}
              >
                {/* Step number badge */}
                <div className="absolute -top-4 -left-4 w-16 h-16 bg-black text-[#ffff] rounded-2xl flex items-center justify-center text-2xl font-bold shadow-xl transform group-hover:scale-110 transition-transform">
                  {card.step}
                </div>

                {/* Gradient blob background */}
                <div
                  aria-hidden
                  className={`absolute -z-10 opacity-20 blur-3xl bg-gradient-to-br ${card.gradient} transition-all duration-500 group-hover:opacity-30 group-hover:scale-110`}
                  style={{
                    top: "-10%",
                    right: "-10%",
                    width: "60%",
                    height: "60%",
                    borderRadius: "50%"
                  }}
                />

                {/* Content */}
                <div className="relative z-10">
                  <p className="text-xs uppercase tracking-widest text-gray-500 font-semibold mb-2">
                    {card.subtitle}
                  </p>
                  <h3 className="text-3xl md:text-4xl font-bold leading-tight mb-4 text-black">
                    {card.title}
                  </h3>
                  <p className="text-base text-gray-600 leading-relaxed">
                    {card.description}
                  </p>
                </div>

                {/* Bottom section */}
                <div className="mt-8 flex items-center justify-between relative z-10">
                  <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${card.gradient} shadow-lg transform group-hover:scale-105 transition-transform`}>
                    <div className="w-full h-full flex items-center justify-center text-white text-3xl font-bold">
                      {card.step}
                    </div>
                  </div>
                  <button
                    className="px-6 py-3 bg-black text-white rounded-full font-semibold text-sm hover:bg-gray-900 transition-all transform hover:scale-105 active:scale-95 shadow-lg"
                    style={{ backgroundColor: card.accentColor }}
                  >
                    Learn More →
                  </button>
                </div>

                {/* Hover glow effect */}
                <div 
                  className="absolute inset-0 rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `linear-gradient(135deg, ${card.accentColor}15, transparent)`,
                    zIndex: -1
                  }}
                />
              </article>
            ))}
          </div>

          {/* Progress indicators */}
          <div className="flex justify-center gap-3 mt-8">
            {cards.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  const track = trackRef.current;
                  const card = track.querySelectorAll("[data-card]")[index];
                  if (card) {
                    const cardRect = card.getBoundingClientRect();
                    const trackRect = track.getBoundingClientRect();
                    const scrollOffset =
                      card.offsetLeft - (trackRect.width - cardRect.width) / 2;
                    track.scrollTo({ left: scrollOffset, behavior: "smooth" });
                  }
                }}
                className={`transition-all duration-300 rounded-full ${
                  activeIndex === index
                    ? "w-12 h-3 bg-black"
                    : "w-3 h-3 bg-black/30 hover:bg-black/50"
                }`}
                aria-label={`Go to step ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-8 left-8 text-black/20 text-9xl font-bold pointer-events-none select-none">
        04
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }

        @keyframes floatGentle {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          25% { transform: translateY(-8px) rotate(0.5deg); }
          50% { transform: translateY(-4px) rotate(0deg); }
          75% { transform: translateY(-12px) rotate(-0.5deg); }
        }

        .card { 
          animation: floatGentle 6s ease-in-out infinite;
          transition: all 400ms cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        
        .card:nth-child(1) { animation-delay: 0s; }
        .card:nth-child(2) { animation-delay: 0.5s; }
        .card:nth-child(3) { animation-delay: 1s; }
        .card:nth-child(4) { animation-delay: 1.5s; }

        .card:hover { 
          transform: scale(1.05) translateY(-12px) !important;
          z-index: 999 !important;
        }

        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.05); }
        }
      `}</style>
    </section>
  );
}