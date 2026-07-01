import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import weighttraining from "../assets/weighttraining.png"; 
import weighttraining2 from "../assets/weighttraining2.png";
import plyo from "../assets/plyo.png";
import crossfit from "../assets/crossfit.png";
import vaishu from "../assets/vaishu.png";
import bobybuilding from "../assets/bobybuilding.png";
import vaishu2 from "../assets/vaishu2.png";



const Schedule = () => {
  const scheduleItems = [
    {
      day: "SUNDAY, 25TH NOV",
      category: "CARDIO",
      workout: "WEIGHT TRAINING",
      image:weighttraining
        ,
    },
    {
      day: "MONDAY, 25TH NOV",
      category: "CARDIO",
      workout: "WEIGHT TRAINING",
      image:weighttraining2
        ,
    },
    {
      day: "TUESDAY, 25TH NOV",
      category: "CARDIO",
      workout: "PLYO",
      image:plyo
        ,
    },
    {
      day: "WEDNESDAY, 27TH NOV",
      category: "CARDIO",
      workout: "CROSSFIT",
      image:crossfit
        ,
    },
    {
      day: "THURSDAY, 28TH NOV",
      category: "BODY BUILDING",
      workout: "PLYO",
      image:vaishu
        ,
    },
    {
      day: "FRIDAY, 29TH NOV",
      category: "PLYO",
      workout: "BODY BUILDING",
      image:bobybuilding
        ,
    },
    {
      day: "SATURDAY, 30TH NOV",
      category: "WEIGHT TRAINING",
      workout: "CROSSFIT",
      image:vaishu2
        ,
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
              <h3 className="text-white  text-3xl text-right font-bold">
                24<sup>TH</sup> _
                30<sup>TH</sup>
              </h3>

              <p className="text-white text-2xl text-right font-bold uppercase mt-5">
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
                <h3 className="text-white font-bold  text-right text-xl uppercase">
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