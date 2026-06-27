import React from "react";
import { ArrowRight } from "lucide-react";

const Join = () => {
  const plans = [
    {
      title: "BASIC",
      price: "$ 9.99 / MONTH",
      features: [
        "PERSONAL TRAINER",
        "SERVICE LOCKER ROOMS",
        "FITNESS ASSESSMENT",
        "MORNING SLOT",
      ],
    },
    {
      title: "PREMIUM",
      price: "$ 24.99 / MONTH",
      features: [
        "PERSONAL TRAINER",
        "SERVICE LOCKER ROOMS",
        "FITNESS ASSESSMENT / CONSULTATION",
        "MORNING & EVENING SLOT",
      ],
    },
    {
      title: "ADVANCED",
      price: "$ 14.99 / MONTH",
      features: [
        "PERSONAL TRAINER",
        "SERVICE LOCKER ROOMS",
        "FITNESS ASSESSMENT",
        "MORNING SLOT",
      ],
    },
  ];

  return (
    <section id="join" className="bg-white py-24 text-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-red-600 text-5xl font-black uppercase">
            Join Now
          </h2>
          <p className="text-gray-500 uppercase tracking-wider mt-3">
            Join & Be One Of Us
          </p>
        </div>

        {/* Plans */}
       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-0 border border-gray-800">

          {plans.map((plan, index) => (
            <div
              key={index}
              className="border-r border-gray-800 last:border-r-0 flex flex-col justify-between min-h-[300px] hover:bg-zinc-900 transition-all duration-300"
            >
              <div className="p-12 text-center">
                <h3 className="text-red-600 text-4xl font-black uppercase mb-20">
                  {plan.title}
                </h3>

                <div className="space-y-4 text-gray-400 text-sm font-medium">
                  {plan.features.map((feature, idx) => (
                    <p key={idx}>{feature}</p>
                  ))}
                </div>

                <h4 className="text-red-600 text-4xl font-black mt-16">
                  {plan.price}
                </h4>
              </div>
               <button className="bg-red-600 hover:bg-red-700 py-6 uppercase font-bold tracking-wider md:min-w-[411px] flex items-center justify-center  transition">
                Enroll Now
                <ArrowRight size={20} />
              </button>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default Join;
