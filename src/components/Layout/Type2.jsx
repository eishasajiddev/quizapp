import React from "react";
import heat from "../../assets/heat.png";

const Type2 = ({
  question,
  options,
  selectedOption,
  setSelectedOption,
  onNext,
}) => {
  return (
    <div className="bg-green-700 w-screen h-screen flex items-center justify-between px-12 py-10">

      {/* LEFT SIDE - QUESTION CARD */}
      <div className="w-1/2 flex flex-col items-center justify-center">

        <div className="bg-white rounded-2xl shadow-2xl p-8 w-[90%] text-center">

          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
            {question}
          </h1>

          <img
            src={heat}
            alt="heat"
            className="w-40 md:w-52 mx-auto object-contain"
          />

        </div>

      </div>

      {/* RIGHT SIDE - OPTIONS */}
      <div className="w-1/2 flex flex-col justify-center">

        <div className="space-y-4">

          {options.map((opt, i) => (
            <button
              key={i}
              onClick={() => setSelectedOption(opt)}
              className={`w-full p-4 rounded-xl text-left font-medium shadow-sm transition-all duration-200 ${
                selectedOption === opt
                  ? "bg-yellow-300 scale-[1.02] shadow-md"
                  : "bg-white hover:bg-gray-100"
              }`}
            >
              {opt}
            </button>
          ))}

        </div>

        <button
          onClick={onNext}
          disabled={!selectedOption}
          className={`mt-8 w-full py-3 rounded-xl font-semibold transition ${
            selectedOption
              ? "bg-black text-white hover:bg-gray-900"
              : "bg-gray-500 text-white opacity-60 cursor-not-allowed"
          }`}
        >
          Next
        </button>

      </div>

    </div>
  );
};

export default Type2;