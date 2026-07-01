import React, { useState } from "react";
import bmigirl from "../assets/bmiimage.png";

const BMICalculator = () => {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [bmiValue, setBmiValue] = useState(null);
  const [bmiStatus, setBmiStatus] = useState("");
  const [error, setError] = useState("");

  const calculateBMI = () => {
    if (!height || !weight || !age || !gender) {
      setError("Please fill all fields");
      return;
    }

    const h = Number(height) / 100;
    const w = Number(weight);

    if (h <= 0 || w <= 0) {
      setError("Please enter valid values");
      return;
    }

    const bmi = w / (h * h);
    const result = bmi.toFixed(1);

    setBmiValue(result);
    setError("");

    if (bmi < 18.5) {
      setBmiStatus("Underweight");
    } else if (bmi < 25) {
      setBmiStatus("Normal Weight");
    } else if (bmi < 30) {
      setBmiStatus("Overweight");
    } else {
      setBmiStatus("Obese");
    }
  };

  return (
    <section
      id="bmi"
      className="relative min-h-screen bg-cover bg-center flex items-center justify-center lg:justify-end"
      style={{
        backgroundImage: `url(${bmigirl})`,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/25"></div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center lg:justify-end">
          <div className="w-full max-w-[520px] bg-[#F5F5F5] shadow-2xl">
            {/* Content */}
            <div className="px-[42px] pt-[50px] pb-[45px]">
              {/* Heading */}
              <h2
                className="
                  text-center
                  text-[#FF2A1F]
                  font-['Oswald']
                  font-bold
                  uppercase
                  text-[34px]
                  md:text-[52px]
                  leading-none
                "
              >
                CALCULATE YOUR
              </h2>

              <p
                className="
                  text-center
                  mt-5
                  text-[#666666]
                  font-['Oswald']
                  font-normal
                  uppercase
                  text-[14px]
                  md:text-[18px]
                "
              >
                BODY MASS INDEX
              </p>

              {/* Result */}
              {bmiValue && (
                <div className="mt-8 text-center">
                  <h3 className="text-5xl font-bold text-[#FF2A1F] font-['Oswald']">
                    {bmiValue}
                  </h3>
                  <p className="mt-2 text-gray-700 font-['Oswald'] text-lg">
                    {bmiStatus}
                  </p>
                </div>
              )}

              {/* Error */}
              {error && (
                <div className="mt-6 text-center text-red-500 font-['Oswald']">
                  {error}
                </div>
              )}

              {/* Form */}
              <div className="mt-14 space-y-8">
                {/* Height */}
                <div className="flex items-center justify-between border-b border-[#BDBDBD] pb-4">
                  <input
                    type="number"
                    placeholder="HEIGHT"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    className="
                      w-full
                      bg-transparent
                      outline-none
                      font-['Oswald']
                      font-medium
                      text-[15px]
                      text-[#0b0101]
                      placeholder:text-[#A0A0A0]
                      uppercase
                    "
                  />
                  <span
                    className="
                      font-['Oswald']
                      font-medium
                      text-[15px]
                      text-black
                      min-w-[45px]
                      text-right
                    "
                  >
                    Cm
                  </span>
                </div>

                {/* Weight */}
                <div className="flex items-center justify-between border-b border-[#BDBDBD] pb-4">
                  <input
                    type="number"
                    placeholder="WEIGHT"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="
                      w-full
                      bg-transparent
                      outline-none
                      font-['Oswald']
                      font-medium
                      text-[15px]
                      text-[#0b0101]
                      placeholder:text-[#A0A0A0]
                      uppercase
                    "
                  />
                  <span
                    className="
                      font-['Oswald']
                      font-medium
                      text-[15px]
                      text-black
                      min-w-[45px]
                      text-right
                    "
                  >
                    Kg
                  </span>
                </div>

                {/* Age */}
                <div className="flex items-center justify-between border-b border-[#BDBDBD] pb-4">
                  <input
                    type="number"
                    placeholder="AGE"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="
                      w-full
                      bg-transparent
                      outline-none
                      font-['Oswald']
                      font-medium
                      text-[15px]
                      text-[#0b0101]
                      placeholder:text-[#A0A0A0]
                      uppercase
                    "
                  />
                  <span
                    className="
                      font-['Oswald']
                      font-medium
                      text-[15px]
                      text-black
                      min-w-[45px]
                      text-right
                    "
                  >
                    Year
                  </span>
                </div>

                {/* Gender */}
                <div className="relative  border-b border-[#BDBDBD] pb-4">
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="
                      w-full
                      appearance-none
                      bg-transparent
                      outline-none
                      font-['Oswald']
                      font-medium
                      text-[15px]
                      text-[#0b0101]
                      uppercase
                      cursor-pointer
                    "
                  >
                    <option value="">GENDER</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>

                  <svg
                    className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text pointer-events-none"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Bottom Button */}
            <button
              onClick={calculateBMI}
              className="
                w-full
                h-[68px]
                bg-[#FF2A1F]
                hover:bg-[#e6251b]
                text-white
                font-['Oswald']
                font-medium
                text-[18px]
                uppercase
                flex
                items-center
                justify-center
                gap-4
                transition-all
                duration-300
              "
            >
              CALCULATE BMI
              <span className="text-xl">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BMICalculator;