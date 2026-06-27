import React from "react";
import cardiozone from "../assets/cardio.png";
import exercisestudio from "../assets/studio.png";
import weighttraining from "../assets/weight.png";
import functionalzone from "../assets/zone.png";

const Facility = () => {
  const facilities = [
    {
      title: "CARDIO ZONE",
      image: cardiozone,
      },
    {
      title: "EXERCISE STUDIO",
      image: exercisestudio,
    },
    {
      title: "WEIGHT TRAINING",
      image: weighttraining,
    },
    {
      title: "FUNCTIONAL ZONE",
      image: functionalzone,
    },
  ];

  return (
    <section id="facility" className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="text-red-600 text-4xl md:text-5xl font-extrabold uppercase tracking-wide">
            Facilities
          </h2>

          <p className="text-gray-400 uppercase text-sm mt-4 font-semibold">
            How It Feels To Be With Us
          </p>

          <div className="w-20 h-[2px] bg-red-600 mx-auto mt-4"></div>

          <p className="text-gray-500 max-w-4xl mx-auto mt-10 leading-8 text-sm md:text-base">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </p>
        </div>

        {/* Facility Images */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {facilities.map((item, index) => (
            <div
              key={index}
              className="relative overflow-hidden group cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-[420px] object-cover transition duration-700 group-hover:scale-110"
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition duration-500"></div>

              {/* Title */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-white text-3xl font-extrabold uppercase tracking-wide">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Facility;
