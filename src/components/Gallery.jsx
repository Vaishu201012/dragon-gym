import React, { useState } from "react";
import gallerhead from "../assets/galleryhead.png";
import gallery1 from "../assets/gallery1.png";

const Gallery = () => {
  const images = [
    {
      src: gallerhead,
      alt: "Athletes squatting in a workout session",
    },
    {
      src: gallery1,
      alt: "Gym facilities showcasing dumbbells",
    },
    {
      src: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=1200&auto=format&fit=crop",
      alt: "Woman squatting with medicine ball",
    },
    {
      src: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1200&auto=format&fit=crop",
      alt: "Weight lifter taking a breath",
    },
    {
      src: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=1200&auto=format&fit=crop",
      alt: "Group gym session coaching",
    },
    {
      src: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1200&auto=format&fit=crop",
      alt: "Cardio training workouts",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="gallery"
      className="hidden lg:block py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="relative overflow-hidden rounded-lg">
          {/* Main Image */}
          <img
            src={images[activeIndex].src}
            alt={images[activeIndex].alt}
            className="w-full h-[650px] object-cover"
          />

          {/* Dark Gradient Overlay */}
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/80 to-transparent" />

          {/* Thumbnails Inside Main Image */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-wrap justify-center gap-3 w-full px-4">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`overflow-hidden transition-all duration-300 ${
                  idx === activeIndex
                    ? "border-2 border-white scale-105"
                    : "opacity-80 hover:opacity-100"
                }`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-[180px] h-[105px] object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
