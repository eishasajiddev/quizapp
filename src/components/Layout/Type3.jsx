import React from "react";
import three from "../../assets/three.png";

const Type3 = ({
  question,
  options,
  selectedOption,
  setSelectedOption,
  onNext,
}) => {
  return (
    <div className="bg-green-700 w-screen h-screen flex items-center justify-between px-12 py-10">

      {/* LEFT SIDE - QUESTION + OPTIONS */}
      <div className="w-1/2 flex flex-col">

        <h1 className="text-2xl md:text-3xl font-bold text-white mb-6">
          {question}
        </h1>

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

      {/* RIGHT SIDE - IMAGE */}
      <div className="w-1/2 flex items-end justify-end">

        <img
          src={three}
          alt="side"
          className="max-h-[85%] w-auto object-contain drop-shadow-xl"
        />

      </div>

    </div>
  );
};

export default Type3;