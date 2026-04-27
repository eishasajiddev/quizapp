import React from "react";

const ResultModal = ({ score, total, onRestart }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm">

      <div className="bg-green-700 text-white p-8 rounded-2xl shadow-2xl w-96 text-center border border-green-500">

        <h2 className="text-3xl font-bold mb-3">
          🎉 Quiz Completed
        </h2>

        <p className="text-lg mb-6 text-green-100">
          You scored
        </p>

        <div className="text-4xl font-extrabold mb-6">
          {score} / {total}
        </div>

        <button
          className="w-full px-5 py-3 bg-white text-green-700 font-semibold rounded-lg hover:bg-gray-100 transition"
          onClick={onRestart}
        >
          Restart Quiz
        </button>

      </div>
    </div>
  );
};

export default ResultModal;