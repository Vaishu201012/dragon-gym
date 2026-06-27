import React, { useState } from 'react';

const Gallery = () => {
  const images = [
    {
      src: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop',
      alt: 'Athletes squatting in a workout session',
    },
    {
      src: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop',
      alt: 'Gym facilities showcasing dumbbells',
    },
    {
      src: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=1200&auto=format&fit=crop',
      alt: 'Woman squatting with medicine ball',
    },
    {
      src: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1200&auto=format&fit=crop',
      alt: 'Weight lifter taking a breath',
    },
    {
      src: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=1200&auto=format&fit=crop',
      alt: 'Group gym session coaching',
    },
    {
      src: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1200&auto=format&fit=crop',
      alt: 'Cardio training workouts',
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  return (
   <section id='gallery' className="py-24 bg-white text-white">
  <div className="max-w-7xl mx-auto px-4">


    {/* Main Image */}
    <div className="w-full">
      <div className="relative overflow-hidden rounded-lg">
        <img
          src={images[activeIndex].src}
          alt={images[activeIndex].alt}
          className="w-full h-[650px] object-cover"
        />

        {/* Optional Overlay */}
        <div className="absolute inset-0 bg-black/10"></div>
      </div>

      {/* Thumbnail Row */}
      <div className="flex justify-center gap-4 mt-4 flex-wrap">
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
