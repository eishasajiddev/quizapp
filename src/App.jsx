import { useState } from 'react'

import './App.css'
import Quiz from './components/Quiz'
// import StartQuiz from './components/StartQuiz'
import StartQuiz from './components/StartQuiz'
import { Route, Routes } from 'react-router-dom'
import Q1 from './components/q1'

function App() {
  const [count, setCount] = useState(0)

  return (
   <>
   <Routes>
    <Route path="/" element={<StartQuiz />} />
      <Route path="/Quiz" element={<Quiz />} />
      <Route path="/Q1" element={<Q1/>}/>
   </Routes>
   </>
  )
}

export default App
