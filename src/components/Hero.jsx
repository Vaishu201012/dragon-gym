import React, { useState } from "react";
import { Play, ChevronLeft, ChevronRight, X } from "lucide-react";

import slide1 from "../assets/heroimg.png";
import slide2 from "../assets/weighttraining.png";
import slide3 from "../assets/studio.png";
import slide4 from "../assets/cardio.png";

const slides = [
  {
    id: 1,
    img: slide1,
    category: "Cardio",
    title: "Live It",
    subtitle: "Like A Rock!",
  },
  {
    id: 2,
    img: slide2,
    category: "Strength",
    title: "Build It",
    subtitle: "Like A Beast!",
  },
  {
    id: 3,
    img: slide3,
    category: "Studio",
    title: "Train It",
    subtitle: "Every Day!",
  },
  {
    id: 4,
    img: slide4,
    category: "Endurance",
    title: "Push It",
    subtitle: "To The Limit!",
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(null);
  const [animating, setAnimating] = useState(false);
  const [showVideo, setShowVideo] = useState(false);

  const total = slides.length;

  const goTo = (index, dir) => {
    if (animating) return;
    setDirection(dir);
    setAnimating(true);
    setTimeout(() => {
      setCurrent(index);
      setAnimating(false);
    }, 550);
  };

  const next = () => goTo((current + 1) % total, "right");
  const prev = () => goTo((current - 1 + total) % total, "left");

  const slideClass = (i) => {
    const isActive = i === current;
    if (!animating) {
      return isActive ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full pointer-events-none";
    }
    if (isActive) {
      return direction === "right"
        ? "opacity-100 hero-slide-in-right"
        : "opacity-100 hero-slide-in-left";
    }
    if (i === (current - 1 + total) % total && direction === "right")
      return "opacity-0 hero-slide-out-left pointer-events-none";
    if (i === (current + 1) % total && direction === "left")
      return "opacity-0 hero-slide-out-right pointer-events-none";
    return "opacity-0 translate-x-full pointer-events-none";
  };

  return (
    <>
      <style>{`
        @keyframes heroSlideInRight {
          from { transform: translateX(100%); opacity: 0; }
          to   { transform: translateX(0);    opacity: 1; }
        }
        @keyframes heroSlideInLeft {
          from { transform: translateX(-100%); opacity: 0; }
          to   { transform: translateX(0);     opacity: 1; }
        }
        @keyframes heroSlideOutLeft {
          from { transform: translateX(0);    opacity: 1; }
          to   { transform: translateX(-100%); opacity: 0; }
        }
        @keyframes heroSlideOutRight {
          from { transform: translateX(0);   opacity: 1; }
          to   { transform: translateX(100%); opacity: 0; }
        }
        .hero-slide-in-right  { animation: heroSlideInRight  .55s cubic-bezier(.4,0,.2,1) forwards; }
        .hero-slide-in-left   { animation: heroSlideInLeft   .55s cubic-bezier(.4,0,.2,1) forwards; }
        .hero-slide-out-left  { animation: heroSlideOutLeft  .55s cubic-bezier(.4,0,.2,1) forwards; }
        .hero-slide-out-right { animation: heroSlideOutRight .55s cubic-bezier(.4,0,.2,1) forwards; }

        @keyframes heroFadeUp {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .hero-fade-up      { animation: heroFadeUp .6s .15s cubic-bezier(.4,0,.2,1) both; }
        .hero-fade-up-slow { animation: heroFadeUp .7s .3s  cubic-bezier(.4,0,.2,1) both; }
      `}</style>

      <section id="home" className="relative overflow-hidden">

        {/* ── SLIDER TRACK ── */}
        <div className="relative h-[100svh] min-h-[500px] lg:min-h-[700px]">

          {slides.map((slide, i) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-none ${slideClass(i)}`}
              style={{ zIndex: i === current ? 10 : 5 }}
            >
              {/* Background image */}
              <img
                src={slide.img}
                alt={slide.title}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />

              {/* Overlays */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              {/* Content */}
              <div className="relative z-10 h-full flex items-center">
                <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pb-24 sm:pb-28">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-12">

                    {/* Play button */}
                    <div className="flex flex-col items-center gap-3 shrink-0">
                      <button
                        onClick={() => setShowVideo(true)}
                        className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center hover:bg-red-600 hover:scale-110 transition-all duration-300 shadow-lg"
                      >
                        <Play className="text-white fill-white ml-0.5" size={18} />
                      </button>
                      <span className="hidden sm:block rotate-180 [writing-mode:vertical-rl] text-white/70 uppercase tracking-widest text-[10px] font-bold">
                        Play Video
                      </span>
                    </div>

                    {/* Text */}
                    <div>
                      <p className="text-red-500 uppercase font-bold text-base sm:text-xl lg:text-2xl mb-2 sm:mb-4 tracking-widest hero-fade-up">
                        {slide.category}
                      </p>
                      <h1 className="text-white uppercase font-black leading-none text-[clamp(2.8rem,9vw,8rem)] hero-fade-up-slow">
                        {slide.title}
                        <br />
                        {slide.subtitle}
                      </h1>
                    </div>

                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* ── ABSOLUTE BOTTOM BAR — LEFT HALF ONLY, image bleeds right ── */}
          <div className="absolute bottom-0 left-0 z-30 bg-white w-1/2">
            <div className="flex items-center h-20 sm:h-24 px-6 sm:px-10 lg:px-16">

              {/* Counter */}
              <div className="flex items-center gap-1 shrink-0">
                <span className="text-black font-black text-lg sm:text-xl">{current + 1}</span>
                <span className="text-gray-400 text-sm sm:text-base font-medium mx-1">/</span>
                <span className="text-gray-400 text-sm sm:text-base font-medium">{total}</span>
              </div>

              {/* Divider line */}
              <div className="flex-1 mx-4 sm:mx-8 h-[1.5px] bg-gray-300 rounded-full" />

              {/* Arrow buttons — right edge of white bar */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={prev}
                  disabled={animating}
                  className="flex items-center justify-center text-gray-400 hover:text-black disabled:opacity-30 transition-colors duration-200 group"
                >
                  <ChevronLeft
                    size={20}
                    className="group-hover:-translate-x-0.5 transition-transform duration-200"
                  />
                </button>
                <button
                  onClick={next}
                  disabled={animating}
                  className="flex items-center justify-center text-black hover:text-red-600 disabled:opacity-30 transition-colors duration-200 group"
                >
                  <ChevronRight
                    size={20}
                    className="group-hover:translate-x-0.5 transition-transform duration-200"
                  />
                </button>
              </div>

            </div>
          </div>

        </div>

        {/* ── VIDEO MODAL ── */}
        {showVideo && (
          <div
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setShowVideo(false)}
          >
            <div
              className="relative w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setShowVideo(false)}
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-red-600 transition-all"
              >
                <X size={16} />
              </button>
              <div className="aspect-video bg-black flex items-center justify-center">
                <p className="text-white/50 text-sm">Video player placeholder</p>
              </div>
            </div>
          </div>
        )}

      </section>
    </>
  );
};

export default Hero;