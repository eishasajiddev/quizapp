import React, { useState } from "react";
import LayoutRouter from "./LayoutRouter";
import ResultModal from "./ResultModal";

const questions = [
  {
    type: "Type1",
    question: "What is the capital of Sindh?",
    options: ["Karachi", "Lahore", "Islamabad", "Peshawar"],
    correctAns: "Karachi",
  },
  {
    type: "Type2",
    question: "Which language is used for React?",
    options: ["Python", "Java", "JavaScript", "C++"],
    correctAns: "JavaScript",
  },
  {
    type: "Type3",
    question: "Which company developed React?",
    options: ["Google", "Facebook", "Microsoft", "Amazon"],
    correctAns: "Facebook",
  },
];

const Quiz = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [showModal, setShowModal] = useState(false);

  const currentQuestion = questions[currentIndex];

  const handleNext = () => {
    if (selectedOption === currentQuestion.correctAns) {
      setScore((prev) => prev + 1);
    }

    if (currentIndex === questions.length - 1) {
      setShowModal(true);
    } else {
      setCurrentIndex((prev) => prev + 1);
    }

    setSelectedOption(null);
  };

  const restartQuiz = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setShowModal(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-amber-200 via-orange-200 to-yellow-100">

      <LayoutRouter
        question={currentQuestion.question}
        options={currentQuestion.options}
        type={currentQuestion.type}
        selectedOption={selectedOption}
        setSelectedOption={setSelectedOption}
        onNext={handleNext}
      />

      {showModal && (
        <ResultModal
          score={score}
          total={questions.length}
          onRestart={restartQuiz}
        />
      )}
    </div>
  );
};

export default Quiz;