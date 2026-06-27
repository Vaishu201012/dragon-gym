import React, { useState, useEffect } from 'react';
import { Quote, Star } from 'lucide-react';

const Review = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const reviews = [
    {
      text: "Lorem ipsum dolor sit amet consectetur magnis massa fringilla purus porta sed varius. Mauris egestas pharetra sed id egest. Vulputate malesuada purus amet turpis arcu venenatis cum nisl. Lorem tincidunt urna laoreet auctor. Vestibulum sit quam mi dui egestas convallis a tellus. Id urna aliquam risus mauris lectus. Lorem convallis elit.",
      author: "Neil Francis",
      rating: 4.2,
      image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=200&auto=format&fit=crop",
    },
    {
      text: "Lorem ipsum dolor sit amet consectetur magnis massa fringilla purus porta sed varius. Mauris egestas pharetra sed id egest. Vulputate malesuada purus amet turpis arcu venenatis cum nisl. Lorem tincidunt urna laoreet auctor.",
      author: "John Smith",
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=200&auto=format&fit=crop",
    },
    {
      text: "Lorem ipsum dolor sit amet consectetur magnis massa fringilla purus porta sed varius. Mauris egestas pharetra sed id egest. Vulputate malesuada purus amet turpis arcu venenatis cum nisl.",
      author: "Emily Davis",
      rating: 4.0,
      image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=200&auto=format&fit=crop",
    },
  ];

  // Auto-slide effect
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  // Render stars based on rating
  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const stars = [];
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={`full-${i}`} className="w-5 h-5 fill-yellow-400 text-yellow-400" />);
    }
    
    if (hasHalfStar) {
      stars.push(<Star key="half" className="w-5 h-5 fill-yellow-400 text-yellow-400" />);
    }
    
    const remainingStars = 5 - stars.length;
    for (let i = 0; i < remainingStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="w-5 h-5 text-gray-300" />);
    }
    
    return stars;
  };

  return (
    <section id='review' className="bg-white py-24 overflow-hidden">
  <div className="max-w-7xl mx-auto px-6">

    {/* Header */}
    <div className="text-center mb-20">
      <h2 className="text-red-600 text-5xl md:text-6xl font-black uppercase">
        Review
      </h2>
      <p className="text-gray-500 uppercase text-sm font-semibold mt-3">
        Read What People Says
      </p>
    </div>

    {/* Content */}
    <div className="grid lg:grid-cols-2 gap-20 items-center">

      {/* Left Image */}
      <div className="relative">
        <img
          src={reviews[activeIndex].image}
          alt={reviews[activeIndex].author}
          className="w-full h-[400px] object-cover"
        />

      </div>

      {/* Right Content */}
      <div>
        <p className="text-gray-400 leading-10 text-lg">
          {reviews[activeIndex].text}
        </p>

        <h3 className="text-red-900 text-4xl font-bold mt-10">
          {reviews[activeIndex].author}
        </h3>

        {/* Navigation */}
        <div className="flex gap-2 mt-8">
          <button
            onClick={() =>
              setActiveIndex(
                activeIndex === 0
                  ? reviews.length - 1
                  : activeIndex - 1
              )
            }
            className="w-10 h-10 bg-white flex items-center justify-center text-black hover:bg-red-600 hover:text-white transition"
          >
            ←
          </button>

          <button
            onClick={() =>
              setActiveIndex(
                (activeIndex + 1) % reviews.length
              )
            }
            className="w-10 h-10 bg-white flex items-center justify-center text-black hover:bg-red-600 hover:text-white transition"
          >
            →
          </button>
        </div>
      </div>

    </div>
  </div>
</section>
  );
};

export default Review;
