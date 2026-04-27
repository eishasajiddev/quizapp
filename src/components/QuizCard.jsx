import React from 'react';

const QuizCard = ({
  question,
  options,
  selectedOption,
  setSelectedOption,
  onNext
}) => {
  return (
    <div className='w-full max-w-xl bg-white p-6 rounded-2xl shadow-xl'>

      <h1 className='text-xl font-bold mb-4 text-gray-800'>
        {question}
      </h1>

      <ul className='space-y-3 mb-6'>
        {options.map((opt, i) => (
          <li
            key={i}
            className='flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-orange-100'
          >
            <input
              type="radio"
              name="option"
              checked={selectedOption === opt}
              onChange={() => setSelectedOption(opt)}
            />
            <span>{opt}</span>
          </li>
        ))}
      </ul>

      <button
        disabled={!selectedOption}
        onClick={onNext}
        className='w-full py-2 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition disabled:opacity-50'
      >
        Next
      </button>

    </div>
  );
};

export default QuizCard;