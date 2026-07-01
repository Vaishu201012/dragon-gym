import React from "react";
import aboutimage from "../assets/aboutimage.svg";

const About = () => {
  return (
    <section
      id="about"
      className="bg-white py-16 md:py-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-red-600 uppercase font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
              About Us
            </h1>

            <h3 className="mt-4 md:mt-6 text-sm sm:text-base md:text-lg uppercase text-gray-500 w-550 raleway">
              Know More To Be More With Us
            </h3>

           <p className="mt-6 md:mt-10 text-[#606060] text-sm sm:text-base md:text-lg leading-7 md:leading-9 max-w-xl mx-auto lg:mx-0">
  Lorem ipsum dolor sit amet consectetur. Non faucibus ut turpis magnis
  suscipit. Lorem etiam sem condimentum ultrices mauris lacus. Vel sed eget
  nulla sit sit. Vitae aliquet fames accumsan magna tempor et adipiscing
  aliquet arcu. Mauris nisi mauris dignissim morbi. Donec aliquam nisl eu
  pretium tortor enim nunc risus rhoncus. Urna a eu in nibh mi malesuada.
  Eget curabitur bibendum semper non eget. Nibh faucibus eget fermentum nibh
  mauris. Turpis eget in morbi nec. Sit at luctus ultricies tristique magna
  pulvinar. Semper scelerisque fringilla ut ornare cum nibh scelerisque.
  Vitae pharetra vitae in proin. Odio id arcu egestas eget imperdiet enim
  amet massa nulla.
</p>
          </div>

          {/* Right Image */}
          <div className="relative flex justify-center mt-10 lg:mt-0">

            {/* Red Diagonal Shape */}
            <div
              className="
                absolute
                w-[140px]
                sm:w-[180px]
                md:w-[250px]
                lg:w-[350px]
                h-[350px]
                sm:h-[450px]
                md:h-[650px]
                lg:h-[900px]
                bg-red-600
                rotate-[32deg]
                right-[20%]
                top-[-30px]
                lg:top-[-180px]
              "
            />

            {/* Image */}
            <img
              src={aboutimage}
              alt="Fitness Woman"
              className="
                relative
                z-10
                w-[220px]
                sm:w-[280px]
                md:w-[380px]
                lg:w-[450px]
                h-auto
              "
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
