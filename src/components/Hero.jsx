import React, { useState } from "react";
import { Play, X } from "lucide-react";
import heroDesktop from "../assets/heroimg.png";
import heroMobile from "../assets/heroimg.png";

const Hero = () => {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <>
      <section id="home" className="relative overflow-hidden">

        {/* DESKTOP HERO */}
        <div className="hidden lg:block relative h-screen">

          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(${heroDesktop})`,
            }}
          />

          <div className="absolute inset-0 bg-black/50" />

          <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex items-center">

            <div className="flex items-center gap-16">

              {/* Play Button */}
              <div className="flex flex-col items-center">

                <button
                  onClick={() => setShowVideo(true)}
                  className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-red-600 transition-all duration-300"
                >
                  <Play
                    className="text-white fill-white ml-0.5"
                    size={20}
                  />
                </button>

                <span
                  className="
                    mt-5
                    rotate-180
                    [writing-mode:vertical-rl]
                    text-white
                    uppercase
                    tracking-widest
                    text-xs
                    font-bold
                  "
                >
                  Play Video
                </span>
              </div>

              {/* Text */}
              <div>
                <p className="text-red-500 uppercase font-bold text-2xl mb-4">
                  Cardio
                </p>

                <h1
                  className="
                    text-white
                    uppercase
                    font-black
                    leading-none
                    text-6xl
                    xl:text-[110px]
                  "
                >
                  Live It
                  <br />
                  Like A Rock!
                </h1>
              </div>

            </div>
          </div>

          {/* Bottom White Strip */}
          <div className="absolute bottom-0 left-0 w-full bg-white h-24 z-20">
            <div className="max-w-7xl mx-auto h-full flex items-center px-8">
              {/* Slider Content */}
            </div>
          </div>
        </div>

        {/* MOBILE HERO */}
        <div className="lg:hidden relative h-[70vh]">

  <img
    src={heroMobile}
    alt="Hero Mobile"
    className="absolute inset-0 w-full h-full object-cover"
  />

  <div className="absolute inset-0 bg-black/55" />

  <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6">

    <button
      onClick={() => setShowVideo(true)}
      className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6"
    >
      <Play
        className="text-white fill-white ml-0.5"
        size={18}
      />
    </button>

    <p className="text-red-500 uppercase font-bold text-lg mb-3">
      Cardio
    </p>

    <h1 className="text-white uppercase font-black leading-tight text-4xl sm:text-5xl">
      Live It
      <br />
      Like A Rock!
    </h1>

  </div>
</div>
      </section>
    </>
  );
};

export default Hero;