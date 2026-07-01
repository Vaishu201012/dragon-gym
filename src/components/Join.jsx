import React, { useState } from "react";
import { ArrowRight } from "lucide-react";

const Join = () => {
  const [selectedPlan, setSelectedPlan] = useState(0);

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
    <section id="join" className="bg-white py-24">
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
        <div className="grid grid-cols-1 lg:grid-cols-3 border border-gray-300">

          {plans.map((plan, index) => (
            <div
              key={index}
              onClick={() => setSelectedPlan(index)}
              className="border-r last:border-r-0 border-gray-300 flex flex-col justify-between min-h-[500px] bg-white cursor-pointer"
            >
              <div className="p-12 text-center">
                <h3 className="text-red-600 text-4xl font-black uppercase mb-16">
                  {plan.title}
                </h3>

                <div className="space-y-4 text-gray-500 text-sm font-medium">
                  {plan.features.map((feature, idx) => (
                    <p key={idx}>{feature}</p>
                  ))}
                </div>

                <h4 className="text-red-600 text-4xl font-black mt-16">
                  {plan.price}
                </h4>
              </div>

              {/* Selected Plan மட்டும் Button */}
              {selectedPlan === index && (
                <button className="w-full bg-red-600 hover:bg-red-700 py-6 uppercase font-bold tracking-wider flex items-center justify-center gap-2 text-white transition">
                  Enroll Now
                  <ArrowRight size={20} />
                </button>
              )}
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};
export default Join;
