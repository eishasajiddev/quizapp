import { useNavigate } from "react-router-dom";
import ben10 from '../assets/ben10.png'
const StartQuiz = () => {
  const navigate = useNavigate();

  return (
    <div className="h-screen flex">

      {/* Left - 1/3 */}
     <div className="bg-amber-50 w-1/3 flex items-center justify-center rounded-r-[120px] overflow-hidden">
  <h1 className="text-black text-2xl font-bold">
  </h1>
</div>

      {/* Right - 2/3 */}
      <div className="bg-emerald-500 w-2/3 flex flex-col  items-center justify-center gap-4">

        <h2 className="text-black text-7xl text-bol font-bold">
          If you know, <br />
          You Win!
        </h2>

        <button
          className="px-6 py-2 m-4 bg-emerald-800 text-white rounded shadow hover:bg-emerald-950 transition"
          onClick={() => navigate("/Q1")}
        >
          Start Quiz
        </button>

      </div>
       <img
    src={ben10} alt="ben10"
    
    className="absolute left-1/4 top-1/2 -translate-x-1/2 -translate-y-1/2 w-170 h-140 z-10"
  />

    </div>
  );
};

export default StartQuiz;