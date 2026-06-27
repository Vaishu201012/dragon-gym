import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Schedule = () => {
  const scheduleItems = [
    {
      day: "SUNDAY, 25TH NOV",
      category: "CARDIO",
      workout: "WEIGHT TRAINING",
      image:
        "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800",
    },
    {
      day: "MONDAY, 25TH NOV",
      category: "CARDIO",
      workout: "WEIGHT TRAINING",
      image:
        "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800",
    },
    {
      day: "TUESDAY, 25TH NOV",
      category: "CARDIO",
      workout: "PLYO",
      image:
        "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800",
    },
    {
      day: "WEDNESDAY, 27TH NOV",
      category: "CARDIO",
      workout: "CROSSFIT",
      image:
        "https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=800",
    },
    {
      day: "THURSDAY, 28TH NOV",
      category: "BODY BUILDING",
      workout: "PLYO",
      image:
        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800",
    },
    {
      day: "FRIDAY, 29TH NOV",
      category: "PLYO",
      workout: "BODY BUILDING",
      image:
        "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800",
    },
    {
      day: "SATURDAY, 30TH NOV",
      category: "WEIGHT TRAINING",
      workout: "CROSSFIT",
      image:
        "https://images.unsplash.com/photo-1534367610401-9f5ed68180aa?w=800",
    },
  ];

  return (
    <section
      id="schedule"
      className="bg-white py-16 lg:py-24 px-4"
    >
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-red-600 text-4xl md:text-5xl font-extrabold uppercase">
            Schedule
          </h2>

          <p className="text-gray-400 uppercase font-semibold mt-4">
            Keep Up With The Schedule To Stay Fit
          </p>

          <p className="text-gray-500 max-w-5xl mx-auto mt-8 leading-8">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit,
            sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Red Card */}
          <div className="bg-red-600 min-h-[280px] md:min-h-[340px] flex flex-col justify-between p-8">
            <div>
              <h3 className="text-white text-4xl font-bold">
                24<sup>TH</sup> _
                30<sup>TH</sup>
              </h3>

              <p className="text-white text-2xl font-bold uppercase mt-6">
                November 2019
              </p>
            </div>

            <div className="flex gap-5">
              <ChevronLeft
                size={28}
                className="text-white cursor-pointer"
              />
              <ChevronRight
                size={28}
                className="text-white cursor-pointer"
              />
            </div>
          </div>

          {/* Image Cards */}
          {scheduleItems.map((item, index) => (
            <div
              key={index}
              className="relative min-h-[280px] md:min-h-[340px] overflow-hidden group"
            >
              <img
                src={item.image}
                alt={item.day}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-black/55 group-hover:bg-black/40 transition" />

              <div className="absolute top-6 left-6 right-6">
                <h3 className="text-white font-bold text-xl uppercase">
                  {item.day}
                </h3>
              </div>

              <div className="absolute bottom-6 left-6">
                <h4 className="text-white text-3xl font-bold uppercase">
                  {item.category}
                </h4>

                <p className="text-white text-lg uppercase mt-2">
                  {item.workout}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Schedule;