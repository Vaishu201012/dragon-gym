import React, { useState } from 'react';
import bmigirl from "../assets/bmiimage.png";

const BMICalculator = () => {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('male');
  const [bmiValue, setBmiValue] = useState(null);
  const [bmiStatus, setBmiStatus] = useState('');
  const [error, setError] = useState('');

  const calculateBMI = (e) => {
    e.preventDefault();
    if (!height || !weight || !age) {
      setError('Please fill in all fields.');
      return;
    }
    const h = parseFloat(height) / 100;
    const w = parseFloat(weight);
    if (isNaN(h) || isNaN(w) || h <= 0 || w <= 0) {
      setError('Please enter valid positive values.');
      return;
    }

    setError('');
    const bmi = w / (h * h);
    const roundedBmi = bmi.toFixed(1);
    setBmiValue(roundedBmi);

    if (bmi < 18.5) {
      setBmiStatus('Underweight');
    } else if (bmi >= 18.5 && bmi < 25) {
      setBmiStatus('Normal Weight');
    } else if (bmi >= 25 && bmi < 30) {
      setBmiStatus('Overweight');
    } else {
      setBmiStatus('Obese');
    }
  };

  const clearForm = () => {
    setHeight('');
    setWeight('');
    setAge('');
    setGender('male');
    setBmiValue(null);
    setBmiStatus('');
    setError('');
  };

  return (
    <section
      id="bmi"
      className="relative min-h-screen flex items-center bg-gray-100 md:bg-cover md:bg-center"
      style={{
        backgroundImage: `url(${bmigirl})`,
      }}
    >
      {/* Dark Overlay - Only on desktop */}
      <div className="absolute inset-0 bg-black/40 hidden md:block"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="flex justify-center md:justify-end items-center min-h-screen">
          
          {/* CALCULATOR FORM - Centered on mobile, Right side on desktop */}
          <div className="w-full max-w-xl">
            <div className="bg-white rounded-lg shadow-2xl mx-auto">
              <div className="p-6 sm:p-8 md:p-12">
                <h2 className="text-center text-red-600 text-3xl sm:text-4xl md:text-5xl font-black uppercase">
                  Calculate Your
                </h2>

                <p className="text-center text-gray-600 uppercase mt-2 sm:mt-4 text-sm sm:text-base">
                  Body Mass Index
                </p>

                {/* BMI Result Display */}
                {bmiValue && (
                  <div className="mt-6 p-4 bg-gray-50 rounded-lg text-center">
                    <p className="text-3xl font-bold text-red-600">{bmiValue}</p>
                    <p className="text-gray-700 font-semibold">{bmiStatus}</p>
                  </div>
                )}

                {error && (
                  <div className="mt-4 p-3 bg-red-100 text-red-600 rounded-lg text-sm text-center">
                    {error}
                  </div>
                )}

                <div className="mt-8 sm:mt-12 md:mt-16 space-y-6 sm:space-y-8 md:space-y-10">
                  {/* Height */}
                  <div className="flex justify-between border-b border-gray-300 pb-3 sm:pb-4">
                    <input
                      type="number"
                      placeholder="HEIGHT"
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                      className="outline-none w-full font-semibold text-gray-700 text-sm sm:text-base"
                    />
                    <span className="font-bold text-sm sm:text-base">Cm</span>
                  </div>

                  {/* Weight */}
                  <div className="flex justify-between border-b border-gray-300 pb-3 sm:pb-4">
                    <input
                      type="number"
                      placeholder="WEIGHT"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      className="outline-none w-full font-semibold text-gray-700 text-sm sm:text-base"
                    />
                    <span className="font-bold text-sm sm:text-base">Kg</span>
                  </div>

                  {/* Age */}
                  <div className="flex justify-between border-b border-gray-300 pb-3 sm:pb-4">
                    <input
                      type="number"
                      placeholder="AGE"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      className="outline-none w-full font-semibold text-gray-700 text-sm sm:text-base"
                    />
                    <span className="font-bold text-sm sm:text-base">Year</span>
                  </div>

                  {/* Gender */}
                  <div className="border-b border-gray-300 pb-3 sm:pb-4">
                    <select
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
                      className="w-full outline-none font-semibold text-gray-700 bg-transparent text-sm sm:text-base"
                    >
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* BUTTON */}
              <button
                onClick={calculateBMI}
                className="w-full bg-red-600 text-white py-5 sm:py-6 md:py-7 uppercase font-bold tracking-wider hover:bg-red-700 transition text-sm sm:text-base"
              >
                Calculate BMI →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BMICalculator;
