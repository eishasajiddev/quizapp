import React from 'react'
import { useState } from 'react'

const questions = [
    {
        question: "What is the capital of Sindh?",
        options: ["Karachi", "Lahore", "Islamabad", "Peshawar"],
        correctAns: "Karachi"
    },
    {
        question: "Which language is used for React?",
        options: ["Python", "Java", "JavaScript", "C++"],
        correctAns: "JavaScript"
    },
    {
        question: "Which company developed React?",
        options: ["Google", "Facebook", "Microsoft", "Amazon"],
        correctAns: "Facebook"
    },
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks and Text Markup Language",
            "Home Tool Markup Language"
        ],
        correctAns: "Hyper Text Markup Language"
    },
    {
        question: "Which hook is used for state in React?",
        options: ["useEffect", "useState", "useRef", "useContext"],
        correctAns: "useState"
    }
]

const Quiz = () => {

    const [currentIndex, setCurrentIndex] = useState(0)
    const [showModal, setShowModal] = useState(false);
    const [score, setScore] = useState(0)
    const [selectedOption, setSelectedOption] = useState(null);

   


    const handleNext = () => {
        const currentQuestion = questions[currentIndex];

        // score update 
        setScore(prev =>
            prev + (selectedOption === currentQuestion.correctAns ? 1 : 0)
        );


        // move to next question or end quiz
        if (currentIndex === questions.length - 1) {
            setShowModal(true);
        } else {
            setCurrentIndex(prev => prev + 1);
        }

        // reset selection
        setSelectedOption(null);
    };

    //jsx inside event handler wont render UI 
    const startQ = () => {
        // ❌ removed because StartPage handles navigation now

        //   {  questions.map((quest, index) => {
        //                     return (
        //                         <div key={index}>
        //                             <h1 className='border p-2'>{quest.question}</h1>
        //                             <ul>
        //                                 {quest.options.map((opt, i) => (
        //                                     <li key={i}>{opt}</li>
        //                                 ))}
        //                             </ul>
        //                         </div>
        //                     )
        //                 })
        //                 }
    }


    return (
        <>
            <div className='min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-amber-200 via-orange-200 to-yellow-100 p-6'>

                <div className='w-full max-w-xl bg-white p-6 rounded-2xl shadow-xl'>

                    <h1 className='text-xl font-bold mb-4 text-gray-800  pb-2'>
                        {questions[currentIndex].question}
                    </h1>

                    <ul key={currentIndex} className='space-y-3 mb-6'>
                        {questions[currentIndex].options.map((opt, i) => (
                            <li key={i} className='flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-orange-100'>
                                <input
                                    type="radio"
                                    name="option"
                                    onChange={() => setSelectedOption(opt)}
                                    checked={selectedOption === opt}
                                />
                                <span>{opt}</span>
                            </li>
                        ))}
                    </ul>

                    <button
                        disabled={!selectedOption}
                        className='w-full py-2 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition'
                        onClick={handleNext}
                    >
                        Next
                    </button>

                </div>

                {showModal && (
                    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">

                        <div className="bg-white p-6 rounded-xl shadow-lg w-80 text-center">

                            <h2 className="text-2xl font-bold mb-4">
                                🎉 Quiz Completed
                            </h2>

                            <p className="text-lg mb-4">
                                Your Score: {score} / {questions.length}
                            </p>

                            <button
                                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                                onClick={() => {
                                    setShowModal(false);
                                    setCurrentIndex(0);
                                    setScore(0);
                                    setSelectedOption(null);
                                }}
                            >
                                Restart Quiz
                            </button>
                        </div>
                    </div>
                )}

            </div>
        </>
    )
}

export default Quiz