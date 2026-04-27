import { useNavigate } from "react-router-dom";
import ben10 from "../assets/ben10.png";

const StartQuiz = () => {
  const navigate = useNavigate();

  return (
    <div className="h-screen w-screen flex relative overflow-hidden bg-green-700">

      {/* LEFT BACKGROUND SHAPE */}
      <div className="w-1/3 bg-amber-50 rounded-r-[140px] flex items-center justify-center shadow-2xl" />

      {/* RIGHT CONTENT */}
      <div className="w-2/3 flex flex-col items-center justify-center text-center px-10">

        <h2 className="text-white text-5xl md:text-7xl font-extrabold leading-tight drop-shadow-lg">
          If you know, <br />
          You Win!
        </h2>

        <p className="text-green-100 mt-4 text-lg max-w-md">
          Test your knowledge and challenge yourself with fun questions.
        </p>

        <button
          onClick={() => navigate("/quiz")}
          className="mt-8 px-8 py-3 bg-black text-white rounded-xl font-semibold hover:bg-gray-900 transition shadow-lg"
        >
          Start Quiz
        </button>

      </div>

      {/* FLOATING CHARACTER IMAGE */}
      <img
        src={ben10}
        alt="ben10"
        className="absolute left-[30%] top-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] md:w-[500px] h-auto drop-shadow-2xl"
      />

      {/* SOFT GLOW EFFECT */}
      <div className="absolute inset-0 bg-black/10 pointer-events-none" />

    </div>
  );
};

export default StartQuiz;