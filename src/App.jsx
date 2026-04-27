import './App.css';
import StartQuiz from './components/StartQuiz';
import Quiz from './components/Quiz';
import { Route, Routes } from 'react-router-dom';

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<StartQuiz />} />
        <Route path="/quiz" element={<Quiz />} />
      </Routes>
    </>
  );
}

export default App;